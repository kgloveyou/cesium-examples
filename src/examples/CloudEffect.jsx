import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const CloudEffect = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const cloudRef = useRef(null);
  const [scaleX, setScaleX] = useState(25);
  const [scaleY, setScaleY] = useState(12);
  const [brightness, setBrightness] = useState(1);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    const clouds = viewer.scene.primitives.add(
      new Cesium.CloudCollection({
        noiseDetail: 16.0,
      })
    );

    const cloud = clouds.add({
      position: Cesium.Cartesian3.fromDegrees(114.39264, 30.52252, 100),
      scale: new Cesium.Cartesian2(25, 12),
      slice: 0.36,
      brightness: 1,
    });

    cloudRef.current = cloud;

    viewer.camera.lookAt(
      Cesium.Cartesian3.fromDegrees(114.39264, 30.52252, 100),
      new Cesium.Cartesian3(30, 30, -10)
    );

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleScaleChange = (x, y) => {
    if (cloudRef.current) {
      cloudRef.current.scale = new Cesium.Cartesian2(x, y);
    }
  };

  const handleBrightnessChange = (value) => {
    setBrightness(value);
    if (cloudRef.current) {
      cloudRef.current.brightness = value;
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar" style={{ color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
        <label>X轴尺寸</label> <br />
        <input
          type="range"
          min="5"
          max="50"
          step="1"
          value={scaleX}
          onChange={(e) => {
            const val = Number(e.target.value);
            setScaleX(val);
            handleScaleChange(val, scaleY);
          }}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={scaleX}
          onChange={(e) => {
            const val = Number(e.target.value);
            setScaleX(val);
            handleScaleChange(val, scaleY);
          }}
        /> <br />
        <label>Y轴尺寸</label> <br />
        <input
          type="range"
          min="5"
          max="50"
          step="1"
          value={scaleY}
          onChange={(e) => {
            const val = Number(e.target.value);
            setScaleY(val);
            handleScaleChange(scaleX, val);
          }}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={scaleY}
          onChange={(e) => {
            const val = Number(e.target.value);
            setScaleY(val);
            handleScaleChange(scaleX, val);
          }}
        /> <br />
        <label>亮度</label> <br />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={brightness}
          onChange={(e) => handleBrightnessChange(Number(e.target.value))}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={brightness}
          onChange={(e) => handleBrightnessChange(Number(e.target.value))}
        /> <br />
      </div>
    </div>
  );
};

export default CloudEffect;
