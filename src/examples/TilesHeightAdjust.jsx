import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const TilesHeightAdjust = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const tilesetRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    // 初始化Viewer
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      geocoder: true,
      homeButton: true,
      sceneModePicker: true,
      baseLayerPicker: false,
      navigationHelpButton: true,
      animation: false,
      timeline: false,
      fullscreenButton: true,
      terrainProvider: Cesium.Terrain.fromWorldTerrain()
    });

    const viewer = viewerRef.current;
    viewer.scene.globe.depthTestAgainstTerrain = true;

    tilesetRef.current = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: './倾斜摄影/大雁塔3DTiles/tileset.json'
      })
    );

    viewer.zoomTo(tilesetRef.current);

    // 清理函数
    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleHeightChange = (value) => {
    const heightValue = Number(value);
    setHeight(heightValue);

    if (isNaN(heightValue) || !tilesetRef.current) {
      return;
    }

    const tileset = tilesetRef.current;

    // 将3D Tiles外包围球中心点从笛卡尔空间直角坐标转换为弧度表示
    const cartographic = Cesium.Cartographic.fromCartesian(
      tileset.boundingSphere.center
    );

    // 3D Tiles外包围球中心点原始坐标
    const surface = Cesium.Cartesian3.fromRadians(
      cartographic.longitude,
      cartographic.latitude,
    );

    // 3D Tiles外包围球中心点坐标偏移
    const offset = Cesium.Cartesian3.fromRadians(
      cartographic.longitude,
      cartographic.latitude,
      heightValue
    );

    // 计算两个笛卡尔分量的差异
    const translation = Cesium.Cartesian3.subtract(
      offset,
      surface,
      new Cesium.Cartesian3()
    );

    // 创建一个表示转换的Matrix4
    tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
        <label style={{ color: 'white' }}>高度</label> <br />
        <input
          type="range"
          min="-100"
          max="100"
          step="1"
          value={height}
          onChange={(e) => handleHeightChange(e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={height}
          onChange={(e) => handleHeightChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default TilesHeightAdjust;
