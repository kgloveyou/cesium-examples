import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const ResolutionScale = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const [resolution, setResolution] = useState(1);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    Cesium.Cesium3DTileset.fromUrl('./倾斜摄影/大雁塔3DTiles/tileset.json')
      .then((tileset) => {
        viewer.scene.primitives.add(tileset);
        viewer.zoomTo(tileset);
      })
      .catch((error) => {
        console.error('Error loading tileset:', error);
      });

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleResolutionChange = (value) => {
    let resolutionScale = Number(value);
    resolutionScale = Cesium.Math.clamp(resolutionScale, 0.1, 2.0);
    setResolution(resolutionScale);

    if (viewerRef.current) {
      viewerRef.current.resolutionScale = resolutionScale;
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
        <label style={{ color: 'white' }}>分辨率尺度</label> <br />
        <input
          type="range"
          max="2"
          step="0.1"
          value={resolution}
          onChange={(e) => handleResolutionChange(e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={resolution}
          onChange={(e) => handleResolutionChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default ResolutionScale;
