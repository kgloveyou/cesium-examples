import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function OSMMap() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      baseLayerPicker: false, //图层选择控件
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
      //加载OSM影像
      imageryProvider: new Cesium.OpenStreetMapImageryProvider({
        url: 'https://a.tile.openstreetmap.org/'
      })
      //XYZ形式
      // imageryProvider : new Cesium.UrlTemplateImageryProvider({
      //     url : 'http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      //     subdomains: ['a', 'b', 'c']
      // }) 
    })

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default OSMMap
