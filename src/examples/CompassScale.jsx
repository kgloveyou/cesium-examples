import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const CompassScale = () => {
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

    // Note: This example requires the viewerCesiumNavigationMixin plugin
    // which needs to be loaded separately. The plugin provides compass,
    // zoom controls, and distance legend functionality.
    
    if (typeof Cesium.viewerCesiumNavigationMixin !== 'undefined') {
      viewer.extend(Cesium.viewerCesiumNavigationMixin, {
        defaultResetView: Cesium.Cartographic.fromDegrees(110, 30, 2000000),
        enableCompass: true,
        enableZoomControls: true,
        enableDistanceLegend: true,
        enableCompassOuterRing: true,
      });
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

export default CompassScale;
