import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const Heatmap = () => {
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

    const bounds = {
      west: 114,
      east: 115,
      south: 30,
      north: 31
    };

    const valueMin = 0;
    const valueMax = 100;

    const params = {
      radius: 150,
      maxOpacity: 0.5,
      minOpacity: 0,
      blur: 0.75
    };

    // Note: This example requires the CesiumHeatmap plugin
    // which needs to be loaded separately.
    if (typeof CesiumHeatmap !== 'undefined') {
      const heatMap = CesiumHeatmap.create(viewer, bounds, params);

      fetch("矢量文件/json/heatmap.json")
        .then(response => response.json())
        .then(data => {
          heatMap.setWGS84Data(valueMin, valueMax, data);
        })
        .catch(error => console.error('Error loading heatmap data:', error));
    }

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(114.1977, 30.6533, 200000),
    });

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
    </div>
  );
};

export default Heatmap;
