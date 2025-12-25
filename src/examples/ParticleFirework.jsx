import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const ParticleFirework = () => {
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

    const modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(
      Cesium.Cartesian3.fromDegrees(114.39664, 30.52052)
    );
    const emitterInitialLocation = new Cesium.Cartesian3(0.0, 0.0, 100.0);

    let particleCanvas;
    function getImage() {
      if (!Cesium.defined(particleCanvas)) {
        particleCanvas = document.createElement("canvas");
        particleCanvas.width = 20;
        particleCanvas.height = 20;
        const context2D = particleCanvas.getContext("2d");
        context2D.beginPath();
        context2D.arc(10, 10, 8, 0, Cesium.Math.TWO_PI, true);
        context2D.closePath();
        context2D.fillStyle = "rgba(255, 255, 255, 1)";
        context2D.fill();
      }
      return particleCanvas;
    }

    const particlePixelSize = new Cesium.Cartesian2(7.0, 7.0);
    const burstNum = 400.0;
    const lifetime = 10.0;
    const numberOfFireworks = 20.0;

    function createFirework(offset, color, bursts) {
      const position = Cesium.Cartesian3.add(
        emitterInitialLocation,
        offset,
        new Cesium.Cartesian3()
      );
      const emitterModelMatrix = Cesium.Matrix4.fromTranslation(position);

      viewer.scene.primitives.add(
        new Cesium.ParticleSystem({
          image: getImage(),
          startColor: color,
          endColor: color.withAlpha(0.0),
          particleLife: 1,
          speed: 100.0,
          imageSize: particlePixelSize,
          emissionRate: 0,
          emitter: new Cesium.SphereEmitter(0.1),
          bursts: bursts,
          lifetime: lifetime,
          modelMatrix: modelMatrix,
          emitterModelMatrix: emitterModelMatrix,
          loop: true
        })
      );
    }

    const xMin = -100.0;
    const xMax = 100.0;
    const yMin = -80.0;
    const yMax = 100.0;
    const zMin = -50.0;
    const zMax = 50.0;

    const colorOptions = [
      { minimumRed: 0.75, green: 0.0, minimumBlue: 0.8, alpha: 1.0 },
      { red: 0.0, minimumGreen: 0.75, minimumBlue: 0.8, alpha: 1.0 },
      { red: 0.0, green: 0.0, minimumBlue: 0.8, alpha: 1.0 },
      { minimumRed: 0.75, minimumGreen: 0.75, blue: 0.0, alpha: 1.0 },
    ];

    for (let i = 0; i < numberOfFireworks; ++i) {
      const x = Cesium.Math.randomBetween(xMin, xMax);
      const y = Cesium.Math.randomBetween(yMin, yMax);
      const z = Cesium.Math.randomBetween(zMin, zMax);
      const offset = new Cesium.Cartesian3(x, y, z);
      const color = Cesium.Color.fromRandom(colorOptions[i % colorOptions.length]);
      const bursts = [];
      for (let j = 0; j < 3; ++j) {
        bursts.push(
          new Cesium.ParticleBurst({
            time: Cesium.Math.nextRandomNumber() * lifetime,
            minimum: burstNum,
            maximum: burstNum,
          })
        );
      }
      createFirework(offset, color, bursts);
    }

    viewer.scene.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(114.39664, 30.52052, 2000)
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

export default ParticleFirework;
