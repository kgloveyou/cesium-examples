import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function WMTSService() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN
    
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      baseLayerPicker: false, //图层选择控件
      animation: false, //是否显示动画工具
      timeline: false,  //是否显示时间轴工具
      fullscreenButton: false,  //是否显示全屏按钮工具
    })
    
    //加载WMTS
    const wmtsImageryProvider = new Cesium.WebMapTileServiceImageryProvider({
      url: 'http://localhost:8088/geoserver/gwc/service/wmts/rest/Cesium:dida/{style}/{TileMatrixSet}/{TileMatrixSet}:{TileMatrix}/{TileRow}/{TileCol}?format=image/png',
      layer: 'Cesium:dida',
      style: '',
      format: 'image/png',  //不能用jpeg格式，因为jpeg格式不能设置透明背景，设置透明背景会变成白色
      tileMatrixSetID: 'EPSG:900913',      //一般使用EPSG:3857坐标系
    })
    viewerRef.current.imageryLayers.addImageryProvider(wmtsImageryProvider)

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default WMTSService
