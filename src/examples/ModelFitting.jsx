import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const ModelFitting = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      infoBox: false,
      selectionIndicator: false,
      shadows: true,
      animation: false,
      shouldAnimate: true,
    });

    const viewer = viewerRef.current;
    viewer.scene.globe.depthTestAgainstTerrain = true;

    const longitude = 114.40074;
    const latitude = 30.51978;
    const range = 0.0001;
    const duration = 8.0;
    const cartographic = new Cesium.Cartographic();

    const entity = viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(longitude, latitude),
      model: {
        uri: "./3D格式数据/glb/GroundVehicle.glb",
      },
    });

    viewer.zoomTo(entity);

    const point = viewer.entities.add({
      position: new Cesium.CallbackProperty(updatePosition, false),
      point: {
        pixelSize: 10,
        color: Cesium.Color.YELLOW,
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
      },
      label: {
        showBackground: true,
        font: "18px monospace",
        horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        pixelOffset: new Cesium.Cartesian2(50, -50),
      },
    });

    function updatePosition(time) {
      const offset = (time.secondsOfDay % duration) / duration;
      cartographic.longitude = Cesium.Math.toRadians((longitude - range + offset * range * 2.0));
      cartographic.latitude = Cesium.Math.toRadians(latitude);

      let height;
      if (viewer.scene.sampleHeightSupported) {
        height = viewer.scene.sampleHeight(cartographic);
      }

      if (Cesium.defined(height)) {
        cartographic.height = height;
        point.label.text = `${Math.abs(height).toFixed(2).toString()} m`;
        point.label.show = true;
      } else {
        cartographic.height = 0.0;
        point.label.show = false;
      }
      return Cesium.Cartesian3.fromRadians(cartographic.longitude, cartographic.latitude, cartographic.height);
    }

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

export default ModelFitting;
