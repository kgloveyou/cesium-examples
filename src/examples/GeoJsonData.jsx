import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function GeoJsonData() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      //terrainProvider: Cesium.Terrain.fromWorldTerrain(),
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
      infoBox: false
    })

    viewerRef.current.scene.globe.depthTestAgainstTerrain = false //不使用地形

    const GeoJsonData = viewerRef.current.dataSources.add(
      Cesium.GeoJsonDataSource.load("./矢量文件/json/line.json", {
        // fill: Cesium.Color.PINK,    //填充色  不生效
        stroke: Cesium.Color.BLUE,   //轮廓颜色
        strokeWidth: 5,     //轮廓宽度
      })
    )

    // console.log('GeoJsonData:',GeoJsonData) // load时才是promise数据
    GeoJsonData.then(viewerRef.current.zoomTo(GeoJsonData)) // 等同于viewer.zoomTo(GeoJsonData)，但是处理异步数据（例如从服务器获取的数据），使用 .then() 方法会更合适

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default GeoJsonData
