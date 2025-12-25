import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function MouseLeftDown() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
    })

    const handler = new Cesium.ScreenSpaceEventHandler(viewerRef.current.scene.canvas)
    handler.setInputAction(function (event) {
      console.log('左键按下：', event.position)
    }, Cesium.ScreenSpaceEventType.LEFT_DOWN)
    // 移除屏幕空间事件
    //handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOWN);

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

export default MouseLeftDown
