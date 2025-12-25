import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function KMLData() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
    })

    const kmlData = viewerRef.current.dataSources.add(Cesium.KmlDataSource.load(
      './矢量文件/kml/成都市剧院大学.kml',
      {
        camera: viewerRef.current.scene.camera, // 默认使用场景相机 指定加载KML文件时使用的相机视图。这里使用的是当前Cesium Viewer实例中的相机视图。
        canvas: viewerRef.current.scene.canvas, // 指定了加载KML文件时使用的画布视图。这里使用的是当前Cesium Viewer实例中的画布视图。
      })
    )
    console.log(viewerRef.current)
    kmlData.then(viewerRef.current.zoomTo(kmlData))

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default KMLData
