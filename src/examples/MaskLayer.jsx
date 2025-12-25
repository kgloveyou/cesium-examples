import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const MaskLayer = () => {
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

    const pointArr1 = [114.3944, 30.5237, 114.3943, 30.5192, 114.4029, 30.5192, 114.4029, 30.5237, 114.3944, 30.5237];
    const positions = Cesium.Cartesian3.fromDegreesArray(pointArr1);
    
    const pointArr2 = [114.3972, 30.5224, 114.3972, 30.5218, 114.3988, 30.5218, 114.3988, 30.5224, 114.3972, 30.5224];
    const hole = Cesium.Cartesian3.fromDegreesArray(pointArr2);

    function drawMask(positions, hole) {
      viewer.entities.add({
        polygon: {
          hierarchy: {
            positions: positions,
            holes: [{ positions: hole }],
          },
          material: Cesium.Color.BLACK.withAlpha(0.7),
          fill: true,
        },
      });

      viewer.entities.add({
        polyline: {
          positions: hole,
          width: 3,
          material: Cesium.Color.AQUA.withAlpha(1),
          clampToGround: true,
        },
      });
    }

    drawMask(positions, hole);

    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(114.3981, 30.5221, 300)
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

export default MaskLayer;
