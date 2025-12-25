import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function LASPointCloud() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      terrainProvider: Cesium.Terrain.fromWorldTerrain(),
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
    })

    const tileset = viewerRef.current.scene.primitives.add( // 用于在Cesium的3D场景中添加各种三维模型
      // var tileset = viewer.primitives.add(  // 用于在Cesium的2D平面上添加各种二维图形 好像这种就是不对的，必须有scene
      new Cesium.Cesium3DTileset({
        url: './RasterImage/点云切片数据/tileset.json',//文件的路径
      })
    )

    viewerRef.current.zoomTo(tileset)//定位过去

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default LASPointCloud
