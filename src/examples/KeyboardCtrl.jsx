import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function KeyboardCtrl() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      geocoder: true,  //是否显示地名查找工具
      homeButton: true,    //是否显示首页位置工具
      sceneModePicker: true,   //是否显示视角模式切换工具
      baseLayerPicker: true,   //是否显示默认图层选择工具
      navigationHelpButton: true,  //是否显示导航帮助工具
      animation: true, //是否显示动画工具
      timeline: true,  //是否显示时间轴工具
      fullscreenButton: true,  //是否显示全屏按钮工具
    })

    const handler = new Cesium.ScreenSpaceEventHandler(viewerRef.current.scene.canvas)
    handler.setInputAction(function (event) {
      console.log('ctrl+鼠标左键点击：', event.position)
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK, Cesium.KeyboardEventModifier.CTRL)
    // 移除屏幕空间事件
    //handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK, Cesium.KeyboardEventModifier.CTRL);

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

export default KeyboardCtrl
