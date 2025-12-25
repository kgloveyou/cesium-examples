import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function CoordinateTransform() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
    })

    // 深度测试是一个图形渲染技术，用于确定哪些物体在其他物体前面或后面。
    viewerRef.current.scene.globe.depthTestAgainstTerrain = true //开启地形深度测试，开启后，会根据TerrainHeight来判断绘制的顺序，这样就可以实现3D效果了
    // viewer.scene.globe.show = true; // 用来显示地球的。如果show属性被设置为false，那么地球将不会在场景中显示。

    const handler = new Cesium.ScreenSpaceEventHandler(viewerRef.current.scene.canvas)
    handler.setInputAction(function (movement) {
      //屏幕坐标
      console.log('屏幕坐标：', movement.position)

      //屏幕坐标 转 世界坐标（场景坐标，包括地形、倾斜摄影模型等的坐标）
      let cartesian3 = viewerRef.current.scene.pickPosition(movement.position)    //注意此处的屏幕坐标一定要在球上，否则结果为undefined
      console.log('屏幕坐标转世界坐标（场景）：', cartesian3)

      //屏幕坐标 转 世界坐标（地表坐标，包括地形但不包括模型、倾斜摄影等）
      const ray = viewerRef.current.camera.getPickRay(movement.position)  // ray 是用于测试相交的射线
      cartesian3 = viewerRef.current.scene.globe.pick(ray, viewerRef.current.scene)  // 注意：与viewer.scene.pick 不同
      console.log('屏幕坐标转世界坐标（地表）：', cartesian3)

      //屏幕坐标 转 世界坐标（椭球面坐标，不包括地形、模型、倾斜摄影等）
      cartesian3 = viewerRef.current.scene.camera.pickEllipsoid(movement.position)
      console.log('屏幕坐标转世界坐标（椭球面）：', cartesian3)

      //世界坐标 转 屏幕坐标
      const cartesian2 = Cesium.SceneTransforms.wgs84ToWindowCoordinates(viewerRef.current.scene, cartesian3)
      console.log('世界坐标转屏幕坐标：', cartesian2)

      //世界坐标 转 WGS84坐标，结果为弧度形式
      const cartographic = Cesium.Cartographic.fromCartesian(cartesian3)
      console.log('世界坐标转WGS84弧度坐标：', cartographic)
      
      //WGS84弧度坐标 转 经纬度坐标
      const longitude = Cesium.Math.toDegrees(cartographic.longitude)
      const latitude = Cesium.Math.toDegrees(cartographic.latitude)
      const height = cartographic.height
      console.log('WGS84弧度坐标转WGS84经纬度坐标：' + longitude + ',' + latitude + ',' + height)

      //WGS84经纬度坐标 转 弧度坐标
      const radians = Cesium.Cartographic.fromDegrees(longitude, latitude, height)
      console.log('WGS84经纬度转WGS84弧度坐标', radians)

      //WGS84经纬度坐标 转 世界坐标
      const position = Cesium.Cartesian3.fromDegrees(longitude, latitude, height)
      console.log('WGS84经纬度转世界坐标', position)

      //WGS84弧度坐标 转 世界坐标
      const position2 = Cesium.Cartesian3.fromRadians(cartographic.longitude, cartographic.latitude, cartographic.height)
      console.log('WGS84弧度转世界坐标', position2)
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK)

    return () => {
      if (handler) {
        handler.destroy()
      }
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default CoordinateTransform
