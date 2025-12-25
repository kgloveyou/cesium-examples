import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function PreRender() {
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

    // 需要回调的函数 
    function callbackFun(event) {
      console.log("执行了回调函数")
    }
    // 注册渲染之前执行回调函数
    viewerRef.current.scene.preRender.addEventListener(callbackFun)
    // 注销之前所注册的回调函数
    viewerRef.current.scene.preRender.removeEventListener(callbackFun)

    // 注意：更新Update操作是先于渲染Render操作的

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default PreRender
