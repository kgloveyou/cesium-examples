import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const TilesScale = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const tilesetRef = useRef(null);
  const mRef = useRef(null);
  const mStarRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      geocoder: true,
      homeButton: true,
      sceneModePicker: true,
      baseLayerPicker: true,
      animation: false,
      timeline: false,
      fullscreenButton: true,
    });

    const viewer = viewerRef.current;

    tilesetRef.current = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: './倾斜摄影/大雁塔3DTiles/tileset.json'
      })
    );

    viewer.zoomTo(tilesetRef.current);

    tilesetRef.current.readyPromise.then(function (tileset) {
      const cartographic = Cesium.Cartographic.fromCartesian(tileset.boundingSphere.center);
      const surface = Cesium.Cartesian3.fromRadians(cartographic.longitude, cartographic.latitude, cartographic.height);
      mRef.current = Cesium.Transforms.eastNorthUpToFixedFrame(surface);
      mStarRef.current = tileset._root.transform;
    });

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleScaleChange = (value) => {
    const scaleValue = Number(value);
    setScale(scaleValue);

    if (isNaN(scaleValue) || !tilesetRef.current || !mRef.current || !mStarRef.current) {
      return;
    }

    const _scale = Cesium.Matrix4.fromUniformScale(scaleValue);
    Cesium.Matrix4.multiply(mStarRef.current, _scale, mRef.current);
    tilesetRef.current._root.transform = mRef.current;
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
        <label style={{ color: 'white' }}>缩放倍数</label> <br />
        <input
          type="range"
          min="0.01"
          max="10"
          step="0.01"
          value={scale}
          onChange={(e) => handleScaleChange(e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={scale}
          onChange={(e) => handleScaleChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default TilesScale;
