import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function WMSService() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      baseLayerPicker: false, //图层选择控件
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
    })
    
    //加载WMS
    const wmsImageryProvider = new Cesium.WebMapServiceImageryProvider({
      url: 'http://localhost:8080/geoserver/Cesium/wms', // 服务地址
      layers: 'Cesium:dida', // 图层名称
      parameters: {
        transparent: true, // 是否透明
        format: 'image/png', // 返回格式   
        srs: 'EPSG:4326',  // 坐标系
      }
    })
    viewerRef.current.imageryLayers.addImageryProvider(wmsImageryProvider)
    
    // 跨域问题，看不到图片
    viewerRef.current.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(114.394, 30.5, 1000000),
      duration: 3 //飞行所用时间
    })

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default WMSService
