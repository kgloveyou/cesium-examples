import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const SwipeComparison = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const sliderRef = useRef(null);
  const [moveActive, setMoveActive] = useState(false);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    const rightImageryVec = viewer.imageryLayers.addImageryProvider(
      new Cesium.WebMapTileServiceImageryProvider({
        url: `http://t{s}.tianditu.com/vec_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=vec&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=${import.meta.env.VITE_TIANDITU_TOKEN}`,
        subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
        format: "image/jpeg",
        tileMatrixSetID: "GoogleMapsCompatible",
      })
    );

    const rightImageryCva = viewer.imageryLayers.addImageryProvider(
      new Cesium.WebMapTileServiceImageryProvider({
        url: `http://t{s}.tianditu.com/cva_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=cva&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default.jpg&tk=${import.meta.env.VITE_TIANDITU_TOKEN}`,
        subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
        format: "image/jpeg",
        tileMatrixSetID: "GoogleMapsCompatible",
      })
    );

    rightImageryVec.splitDirection = Cesium.ImagerySplitDirection.RIGHT;
    rightImageryCva.splitDirection = Cesium.ImagerySplitDirection.RIGHT;
    viewer.scene.imagerySplitPosition = 0.5;

    const slider = sliderRef.current;
    const handler = new Cesium.ScreenSpaceEventHandler(slider);

    handler.setInputAction(() => {
      setMoveActive(true);
    }, Cesium.ScreenSpaceEventType.LEFT_DOWN);

    handler.setInputAction(() => {
      setMoveActive(false);
    }, Cesium.ScreenSpaceEventType.LEFT_UP);

    handler.setInputAction((movement) => {
      if (!moveActive) return;
      
      const relativeOffset = movement.endPosition.x;
      const splitPosition = (slider.offsetLeft + relativeOffset) / slider.parentElement.offsetWidth;
      slider.style.left = `${100.0 * splitPosition}%`;
      viewer.scene.imagerySplitPosition = splitPosition;
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    return () => {
      if (handler) {
        handler.destroy();
      }
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [moveActive]);

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div
        ref={sliderRef}
        style={{
          position: 'absolute',
          left: '50%',
          top: '0px',
          backgroundColor: '#590fbf',
          width: '5px',
          height: '100%',
          zIndex: 9999,
          cursor: 'ew-resize'
        }}
      />
    </div>
  );
};

export default SwipeComparison;
