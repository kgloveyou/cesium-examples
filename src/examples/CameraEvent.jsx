import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function CameraEvent() {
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

    // 修改了相机的控制方式，允许用户通过右键拖动、按住Ctrl键的左键或右键拖动（这三种方式都可以）来倾斜相机
    //修改鼠标右键为相机旋转 倾斜视角
    viewerRef.current.scene.screenSpaceCameraController.tiltEventTypes = [
      Cesium.CameraEventType.RIGHT_DRAG,
      Cesium.CameraEventType.PINCH,
      {
        eventType: Cesium.CameraEventType.LEFT_DRAG,
        modifier: Cesium.KeyboardEventModifier.CTRL,
      },
      {
        eventType: Cesium.CameraEventType.RIGHT_DRAG,
        modifier: Cesium.KeyboardEventModifier.CTRL,
      },
    ]
    //修改鼠标中键为相机缩放  ，通过鼠标中键拖动、滚轮滚动或捏合来缩放相机
    viewerRef.current.scene.screenSpaceCameraController.zoomEventTypes = [
      Cesium.CameraEventType.MIDDLE_DRAG,
      Cesium.CameraEventType.WHEEL,
      Cesium.CameraEventType.PINCH,
    ]

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default CameraEvent
