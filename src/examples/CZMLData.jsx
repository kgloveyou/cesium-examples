import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function CZMLData() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      shouldAnimate: true, //开启场景动画 开启后，会自动播放场景动画
      timeline: false,
      animation: false,
      vrButton: false,
      sceneModePicker: false,
      infoBox: true,
      scene3DOnly: false,
    })

    const czml = [
      {
        id: "document",
        name: "CZML Model",
        version: "1.0",
      },
      {
        id: "aircraft model",
        name: "Cesium Air",
        position: {
          cartographicDegrees: [114.39278, 30.52357, 10.0],   //数据加载位置
        },
        model: {
          gltf: "./3D格式数据/glb/Cesium_Air.glb",   //模型路径URL
          scale: 2.0,  //缩放比例
        },
      },
    ]
    
    let entity
    const dataSourcePromise = viewerRef.current.dataSources.add(
      Cesium.CzmlDataSource.load(czml)
    )
    dataSourcePromise.then(function (dataSource) {
      console.log('dataSource:', dataSource)
      entity = dataSource.entities.getById("aircraft model")
      //定位过去
      viewerRef.current.zoomTo(entity)
    })

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default CZMLData
