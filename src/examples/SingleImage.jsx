import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function SingleImage() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    const initViewer = async () => {
      const worldTerrain = await Cesium.createWorldTerrainAsync({
        requestWaterMask: true, //水遮罩
        requestVertexNormals: true //顶点法线
      })
      
      viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
        terrainProvider: worldTerrain,
        baseLayerPicker: false, //图层选择控件
        animation: false, //是否显示动画工具
        timeline: false,  //是否显示时间轴工具
        fullscreenButton: false,  //是否显示全屏按钮工具
      })
      
      //左下角坐标,右上角坐标 这个矩形将用于定义图片在地图上的显示范围
      const rectangle = Cesium.Rectangle.fromDegrees(114.38004, 30.51667, 114.40471, 30.53045) //设置图片范围 矩形框
      viewerRef.current.imageryLayers.addImageryProvider(new Cesium.SingleTileImageryProvider({
        url: "./RasterImage/图片/single.jpg",
        rectangle: rectangle, //设置图片范围
        tileWidth: 256,
        tileHeight: 256
      }))
      viewerRef.current.camera.setView({
        destination: Cesium.Rectangle.fromDegrees(114.38004, 30.51667, 114.40471, 30.53045) // 指定为经度和纬度坐标的二维区域
      })
    }
    
    initViewer()

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default SingleImage
