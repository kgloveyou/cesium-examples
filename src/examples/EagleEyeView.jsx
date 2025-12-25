import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const EagleEyeView = () => {
  const viewerRef = useRef(null);
  const viewerEyeRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const eagleEyeRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
      terrainProvider: Cesium.Terrain.fromWorldTerrain()
    });

    viewerEyeRef.current = new Cesium.Viewer(eagleEyeRef.current, {
      geocoder: false,
      homeButton: false,
      sceneModePicker: false,
      baseLayerPicker: false,
      navigationHelpButton: false,
      animation: false,
      timeline: false,
      fullscreenButton: false,
      terrainProvider: Cesium.Terrain.fromWorldTerrain(),
      imageryProvider: new Cesium.WebMapTileServiceImageryProvider({
        url: `http://t{s}.tianditu.com/vec_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=vec&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=${import.meta.env.VITE_TIANDITU_TOKEN}`,
        subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
        layer: "tdtImgLayer",
        style: "default",
        format: "image/jpeg",
        tileMatrixSetID: "GoogleMapsCompatible",
        show: true
      })
    });

    const viewer = viewerRef.current;
    const viewerEye = viewerEyeRef.current;

    viewerEye.imageryLayers.addImageryProvider(
      new Cesium.WebMapTileServiceImageryProvider({
        url: `http://t{s}.tianditu.com/cva_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=cva&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default.jpg&tk=${import.meta.env.VITE_TIANDITU_TOKEN}`,
        subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
        layer: "tdtCiaLayer",
        style: "default",
        format: "image/jpeg",
        tileMatrixSetID: "GoogleMapsCompatible",
        show: true
      })
    );

    viewerEye._cesiumWidget._creditContainer.style.display = 'none';

    viewerEye.scene.screenSpaceCameraController.enableRotate = false;
    viewerEye.scene.screenSpaceCameraController.enableTranslate = false;
    viewerEye.scene.screenSpaceCameraController.enableZoom = false;
    viewerEye.scene.screenSpaceCameraController.enableTilt = false;
    viewerEye.scene.screenSpaceCameraController.enableLook = false;

    function reViewer() {
      viewerEye.camera.flyTo({
        destination: viewer.camera.position,
        orientation: {
          heading: viewer.camera.heading,
          pitch: viewer.camera.pitch,
          roll: viewer.camera.roll
        },
        duration: 0.0
      });
    }

    viewer.camera.percentageChanged = 0.01;
    viewer.camera.changed.addEventListener(reViewer);

    return () => {
      viewer.camera.changed.removeEventListener(reViewer);
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
      if (viewerEyeRef.current) {
        viewerEyeRef.current.destroy();
        viewerEyeRef.current = null;
      }
    };
  }, []);

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div
        ref={eagleEyeRef}
        style={{
          position: 'absolute',
          width: '25%',
          height: '30%',
          bottom: 0,
          right: 0,
          zIndex: 999
        }}
      />
    </div>
  );
};

export default EagleEyeView;
