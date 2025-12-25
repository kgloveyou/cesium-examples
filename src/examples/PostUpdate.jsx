import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function PostUpdate() {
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
    function callbackFunc(event) {
      console.log("执行了pre回调函数")
    }
    function callbackFun(event) {
      console.log("执行了post回调函数")
    }

    viewerRef.current.scene.preUpdate.addEventListener(callbackFunc) // 先执行
    // viewer.scene.preUpdate.removeEventListener (callbackFunc);

    // 注册更新之后执行回调函数
    viewerRef.current.scene.postUpdate.addEventListener(callbackFun) // 后执行
    // 注销之前所注册的回调函数
    // viewer.scene.postUpdate.removeEventListener (callbackFun);

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default PostUpdate
