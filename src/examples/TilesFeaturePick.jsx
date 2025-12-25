import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const TilesFeaturePick = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const infoDivRef = useRef(null);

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

    const tileSet = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: "./3D格式数据/Tileset/tileset.json"
      })
    );

    viewer.zoomTo(tileSet);

    const newDiv = infoDivRef.current;
    newDiv.style.display = "none";

    const highlighted = {
      feature: undefined,
      originalColor: new Cesium.Color(),
    };

    const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction(function (event) {
      const pickedFeature = viewer.scene.pick(event.endPosition);

      if (!Cesium.defined(pickedFeature)) {
        newDiv.style.display = "none";
        return;
      } else {
        if (Cesium.defined(highlighted.feature)) {
          highlighted.feature.color = highlighted.originalColor;
          highlighted.feature = undefined;
        }

        highlighted.feature = pickedFeature;
        Cesium.Color.clone(pickedFeature.color, highlighted.originalColor);
        pickedFeature.color = Cesium.Color.LIME.withAlpha(0.5);

        newDiv.style.display = "block";
        newDiv.style.bottom = `${viewer.canvas.clientHeight - event.endPosition.y + 5}px`;
        newDiv.style.left = `${event.endPosition.x}px`;
        
        const name = "Height:" + pickedFeature.getProperty("Height").toFixed(2) + "m";
        newDiv.textContent = name;
      }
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
  }, []);

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div
        ref={infoDivRef}
        style={{
          display: 'none',
          position: 'absolute',
          bottom: 0,
          left: 0,
          padding: '4px',
          backgroundColor: 'white',
        }}
      />
    </div>
  );
};

export default TilesFeaturePick;
