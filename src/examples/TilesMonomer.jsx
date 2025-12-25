import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const TilesMonomer = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      geocoder: true,
      homeButton: true,
      sceneModePicker: true,
      baseLayerPicker: false,
      navigationHelpButton: true,
      animation: false,
      timeline: false,
      fullscreenButton: true,
      terrainProvider: Cesium.Terrain.fromWorldTerrain()
    });

    const viewer = viewerRef.current;
    viewer.scene.globe.depthTestAgainstTerrain = true;

    const tileset = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: './倾斜摄影/大雁塔3DTiles/tileset.json'
      })
    );

    viewer.zoomTo(tileset);

    const classifytileset = new Cesium.Cesium3DTileset({
      url: './RasterImage/单体化切片/tileset.json',
      classificationType: Cesium.ClassificationType.CESIUM_3D_TILE
    });

    classifytileset.style = new Cesium.Cesium3DTileStyle({
      color: 'rgba(255, 255, 255,0.01)'
    });

    viewer.scene.primitives.add(classifytileset);

    const highlighted = {
      feature: undefined,
      originalColor: new Cesium.Color(),
    };

    const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction(function onMouseMove(movement) {
      if (Cesium.defined(highlighted.feature)) {
        highlighted.feature.color = highlighted.originalColor;
        highlighted.feature = undefined;
      }

      const pickedFeature = viewer.scene.pick(movement.endPosition);

      if (!Cesium.defined(pickedFeature)) {
        return;
      }

      highlighted.feature = pickedFeature;
      Cesium.Color.clone(pickedFeature.color, highlighted.originalColor);
      pickedFeature.color = Cesium.Color.LIME.withAlpha(0.5);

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
    </div>
  );
};

export default TilesMonomer;
