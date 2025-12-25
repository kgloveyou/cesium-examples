import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const UndergroundMode = () => {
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

    const modelEntity = viewer.entities.add({
      name: "教室",
      position: new Cesium.Cartesian3.fromDegrees(120.14046454, 30.27415039, 0),
      model: {
        uri: './3D格式数据/glTF/别墅1.gltf',
        scale: 1
      },
    });

    viewer.zoomTo(modelEntity);

    viewer.scene.screenSpaceCameraController.enableCollisionDetection = false;
    viewer.scene.globe.translucency.enabled = true;
    viewer.scene.globe.translucency.frontFaceAlphaByDistance = new Cesium.NearFarScalar(400.0, 0.5, 8000, 0.9);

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

export default UndergroundMode;
