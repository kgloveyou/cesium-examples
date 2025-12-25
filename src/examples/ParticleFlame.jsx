import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const ParticleFlame = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
      shouldAnimate: true,
    });

    const viewer = viewerRef.current;

    const entity = viewer.entities.add({
      model: {
        uri: './3D格式数据/glb/Cesium_Air.glb',
        minimumPixelSize: 64
      },
      position: Cesium.Cartesian3.fromDegrees(114.39264, 30.52252, 100)
    });

    viewer.trackedEntity = entity;

    const modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(
      Cesium.Cartesian3.fromDegrees(114.39264, 30.52252, 100)
    );

    function computeEmitterModelMatrix() {
      const hpr = Cesium.HeadingPitchRoll.fromDegrees(0.0, 0.0, 0.0, new Cesium.HeadingPitchRoll());
      const trs = new Cesium.TranslationRotationScale();
      trs.translation = Cesium.Cartesian3.fromElements(2.5, 4.0, 1.0, new Cesium.Cartesian3());
      trs.rotation = Cesium.Quaternion.fromHeadingPitchRoll(hpr, new Cesium.Quaternion());
      return Cesium.Matrix4.fromTranslationRotationScale(trs, new Cesium.Matrix4());
    }

    const particleSystem = new Cesium.ParticleSystem({
      image: './RasterImage/图片/fire.png',
      startScale: 1.0,
      endScale: 4.0,
      particleLife: 1.0,
      speed: 5.0,
      imageSize: new Cesium.Cartesian2(20, 20),
      emissionRate: 5.0,
      lifetime: 16.0,
      modelMatrix: modelMatrix,
      emitterModelMatrix: computeEmitterModelMatrix()
    });

    viewer.scene.primitives.add(particleSystem);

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

export default ParticleFlame;
