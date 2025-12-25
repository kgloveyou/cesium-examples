import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function GaodeMap() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      baseLayerPicker: false, //图层选择控件
      imageryProvider: false, // 禁用默认影像
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
      // //加载高德地图，UrlTemplateImageryProvider接口是加载谷歌地图或者其他互联网地图的接口
      // imageryProvider: new Cesium.UrlTemplateImageryProvider({
      //   url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}",
      // })
    })

    //写在这里才可以，在上述构造函数中添加会无效
    //加载高德地图，UrlTemplateImageryProvider接口是加载谷歌地图或者其他互联网地图的接口
    viewerRef.current.imageryLayers.addImageryProvider(new Cesium.UrlTemplateImageryProvider({
      url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}",
    }))
    //添加高德地图注记
    viewerRef.current.imageryLayers.addImageryProvider(new Cesium.UrlTemplateImageryProvider({
      url: "http://webst02.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scale=1&style=8",
    }))

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default GaodeMap
