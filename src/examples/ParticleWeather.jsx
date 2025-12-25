import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const ParticleWeather = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const [weather, setWeather] = useState('snow');

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
      shouldAnimate: true,
      terrainProvider: Cesium.Terrain.fromWorldTerrain(),
    });

    const viewer = viewerRef.current;

    const position = new Cesium.Cartesian3.fromDegrees(114.39664, 30.52052, 2000);
    const modelMatrix = new Cesium.Matrix4.fromTranslation(position);

    const snowRadius = 100000.0;
    const minimumSnowImageSize = new Cesium.Cartesian2(10, 10);
    const maximumSnowImageSize = new Cesium.Cartesian2(20, 20);

    const snowGravityScratch = new Cesium.Cartesian3();

    function snowUpdate(particle) {
      Cesium.Cartesian3.normalize(particle.position, snowGravityScratch);
      Cesium.Cartesian3.multiplyByScalar(
        snowGravityScratch,
        Cesium.Math.randomBetween(-30.0, -300.0),
        snowGravityScratch
      );
      Cesium.Cartesian3.add(particle.position, snowGravityScratch, particle.position);
    }

    const rainRadius = 100000.0;
    const rainImageSize = new Cesium.Cartesian2(20, 35);
    const rainGravityScratch = new Cesium.Cartesian3();

    function rainUpdate(particle) {
      Cesium.Cartesian3.normalize(particle.position, rainGravityScratch);
      Cesium.Cartesian3.multiplyByScalar(rainGravityScratch, -1000.0, rainGravityScratch);
      Cesium.Cartesian3.add(particle.position, rainGravityScratch, particle.position);
    }

    const snowOption = {
      modelMatrix: modelMatrix,
      lifetime: 15.0,
      emitter: new Cesium.SphereEmitter(snowRadius),
      startScale: 0.5,
      endScale: 1.0,
      image: "./RasterImage/图片/snowflake_particle.png",
      emissionRate: 7000.0,
      startColor: Cesium.Color.WHITE.withAlpha(0.0),
      endColor: Cesium.Color.WHITE.withAlpha(1.0),
      minimumImageSize: minimumSnowImageSize,
      maximumImageSize: maximumSnowImageSize,
      updateCallback: snowUpdate,
    };

    const rainOption = {
      modelMatrix: modelMatrix,
      lifetime: 15.0,
      emitter: new Cesium.SphereEmitter(rainRadius),
      startScale: 1.0,
      endScale: 0.0,
      image: "./RasterImage/图片/circular_particle.png",
      emissionRate: 9000.0,
      startColor: new Cesium.Color(1, 1, 1, 0.0),
      endColor: new Cesium.Color(1.0, 1.0, 1.0, 0.98),
      imageSize: rainImageSize,
      updateCallback: rainUpdate,
    };

    viewer.scene.primitives.add(new Cesium.ParticleSystem(snowOption));

    viewer.scene.camera.setView({
      destination: new Cesium.Cartesian3(-2318006.190591779, 5016113.738321363, 3239729.8052793955),
      orientation: {
        heading: 5.0433812878480655,
        pitch: -0.25943108890985744,
        roll: 0.000002292722656171975
      },
      duration: 0.0
    });

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleWeatherChange = (value) => {
    setWeather(value);
    const viewer = viewerRef.current;
    if (!viewer) return;

    const position = new Cesium.Cartesian3.fromDegrees(114.39664, 30.52052, 2000);
    const modelMatrix = new Cesium.Matrix4.fromTranslation(position);

    const snowRadius = 100000.0;
    const minimumSnowImageSize = new Cesium.Cartesian2(10, 10);
    const maximumSnowImageSize = new Cesium.Cartesian2(20, 20);
    const snowGravityScratch = new Cesium.Cartesian3();

    function snowUpdate(particle) {
      Cesium.Cartesian3.normalize(particle.position, snowGravityScratch);
      Cesium.Cartesian3.multiplyByScalar(
        snowGravityScratch,
        Cesium.Math.randomBetween(-30.0, -300.0),
        snowGravityScratch
      );
      Cesium.Cartesian3.add(particle.position, snowGravityScratch, particle.position);
    }

    const rainRadius = 100000.0;
    const rainImageSize = new Cesium.Cartesian2(20, 35);
    const rainGravityScratch = new Cesium.Cartesian3();

    function rainUpdate(particle) {
      Cesium.Cartesian3.normalize(particle.position, rainGravityScratch);
      Cesium.Cartesian3.multiplyByScalar(rainGravityScratch, -1000.0, rainGravityScratch);
      Cesium.Cartesian3.add(particle.position, rainGravityScratch, particle.position);
    }

    const snowOption = {
      modelMatrix: modelMatrix,
      lifetime: 15.0,
      emitter: new Cesium.SphereEmitter(snowRadius),
      startScale: 0.5,
      endScale: 1.0,
      image: "./RasterImage/图片/snowflake_particle.png",
      emissionRate: 7000.0,
      startColor: Cesium.Color.WHITE.withAlpha(0.0),
      endColor: Cesium.Color.WHITE.withAlpha(1.0),
      minimumImageSize: minimumSnowImageSize,
      maximumImageSize: maximumSnowImageSize,
      updateCallback: snowUpdate,
    };

    const rainOption = {
      modelMatrix: modelMatrix,
      lifetime: 15.0,
      emitter: new Cesium.SphereEmitter(rainRadius),
      startScale: 1.0,
      endScale: 0.0,
      image: "./RasterImage/图片/circular_particle.png",
      emissionRate: 9000.0,
      startColor: new Cesium.Color(1, 1, 1, 0.0),
      endColor: new Cesium.Color(1.0, 1.0, 1.0, 0.98),
      imageSize: rainImageSize,
      updateCallback: rainUpdate,
    };

    switch (value) {
      case 'snow':
        viewer.scene.primitives.removeAll();
        viewer.scene.primitives.add(new Cesium.ParticleSystem(snowOption));
        break;
      case 'rain':
        viewer.scene.primitives.removeAll();
        viewer.scene.primitives.add(new Cesium.ParticleSystem(rainOption));
        break;
      case 'null':
        viewer.scene.primitives.removeAll();
        break;
      default:
        break;
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <select value={weather} onChange={(e) => handleWeatherChange(e.target.value)}>
          <option value="snow">雪</option>
          <option value="rain">雨</option>
          <option value="null">null</option>
        </select>
      </div>
    </div>
  );
};

export default ParticleWeather;
