import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function GLTFData() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
    })

    const origin = Cesium.Cartesian3.fromDegrees(117.158585, 36.652127, 0.0) //模型加载位置
    // 模型矩阵通常用于将一个物体相对于一个坐标系的位置、方向和大小变换到另一个坐标系中
    const modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(origin) // 模型矩阵 将一个以东、北、上为轴的坐标系转换到一个固定的参考框架中
    
    // 使用 Model.fromGltfAsync 加载模型(新版 Cesium API)
    Cesium.Model.fromGltfAsync({
      url: './3D格式数据/glTF/CesiumMilkTruck.gltf',
      modelMatrix: modelMatrix,  //Gltf数据加载位置
      scale: 5     //放大倍数
    }).then(model => {
      viewerRef.current.scene.primitives.add(model)
    })
    
    //移动相机
    viewerRef.current.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(117.158585, 36.652127, 60.0)     //相机飞入点
    })

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default GLTFData
