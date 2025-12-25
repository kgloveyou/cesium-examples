import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const Screenshot = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    const tileset = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: './倾斜摄影/大雁塔3DTiles/tileset.json'
      })
    );
    viewer.zoomTo(tileset);

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const printScreenScene = () => {
    if (!viewerRef.current) return;

    const viewer = viewerRef.current;
    viewer.render();
    const image = viewer.scene.canvas.toDataURL("image/png");
    
    const saveLink = document.createElement('a');
    saveLink.href = image;
    saveLink.download = '当前场景.png';
    document.body.appendChild(saveLink);
    saveLink.click();
    document.body.removeChild(saveLink);
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar" style={{ top: '20px', left: '40px', position: 'absolute' }}>
        <button onClick={printScreenScene}>打印场景</button>
      </div>
    </div>
  );
};

export default Screenshot;
