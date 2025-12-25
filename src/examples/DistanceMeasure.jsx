import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const DistanceMeasure = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
      terrainProvider: Cesium.Terrain.fromWorldTerrain()
    });

    const viewer = viewerRef.current;
    viewer.scene.globe.depthTestAgainstTerrain = true;

    // TODO: Implement distance measurement logic with polyline drawing

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <button>开始测量</button>
        <button>清除</button>
      </div>
    </div>
  );
};

export default DistanceMeasure;
