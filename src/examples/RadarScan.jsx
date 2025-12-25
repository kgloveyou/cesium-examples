import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const RadarScan = () => {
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

    let rotation = 0;
    const amount = 4;

    const rader = {
      position: Cesium.Cartesian3.fromDegrees(114.40372, 30.52252),
      ellipse: {
        semiMajorAxis: 300.0,
        semiMinorAxis: 300.0,
        material: new Cesium.ImageMaterialProperty({
          image: './RasterImage/图片/color.png',
          color: new Cesium.Color(1.0, 0.0, 0.0, 0.7),
        }),
        height: 0.0,
        outline: true,
        outlineWidth: 2,
        outlineColor: new Cesium.Color(1.0, 1.0, 0.0, 1.0),
        stRotation: new Cesium.CallbackProperty(function () {
          rotation += amount;
          if (rotation >= 360 || rotation <= -360) {
            rotation = 0;
          }
          return Cesium.Math.toRadians(rotation);
        }, false)
      }
    };

    viewer.entities.add(rader);

    viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(114.40372, 30.52252),
      point: {
        pixelSize: 10,
        color: Cesium.Color.RED,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
      }
    });

    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(114.40372, 30.52252, 2000)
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

export default RadarScan;
