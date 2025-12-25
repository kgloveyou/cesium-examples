import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const IndoorScene = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      geocoder: true,
      homeButton: true,
      sceneModePicker: true,
      baseLayerPicker: true,
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    const modelEntity = viewer.entities.add({
      name: "glb模型",
      position: new Cesium.Cartesian3.fromDegrees(120.14046454, 30.27415039),
      model: {
        uri: './3D格式数据/教室/scene.gltf',
      },
    });

    viewer.zoomTo(modelEntity);

    let lastWhellCameraPosition = undefined;
    let lastWhellCameraPositionTimes = 0;
    let ellipsoid = viewer.scene.globe.ellipsoid;

    viewer.screenSpaceEventHandler.setInputAction(function onMouseWheel(e) {
      let currentCameraPosition = viewer.camera.position;
      
      if (e > 0 && lastWhellCameraPosition
        && Math.abs(currentCameraPosition.x - lastWhellCameraPosition.x) < 0.001
        && Math.abs(currentCameraPosition.y - lastWhellCameraPosition.y) < 0.001
        && Math.abs(currentCameraPosition.z - lastWhellCameraPosition.z) < 0.001) {
        if (lastWhellCameraPositionTimes > 1) {
          let cameraHeight = ellipsoid.cartesianToCartographic(currentCameraPosition).height;
          viewer.camera.moveForward(cameraHeight / 50.0);
        } else {
          lastWhellCameraPositionTimes++;
        }
      } else {
        lastWhellCameraPositionTimes = 0;
      }
      lastWhellCameraPosition = currentCameraPosition.clone();
    }, Cesium.ScreenSpaceEventType.WHEEL);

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

export default IndoorScene;
