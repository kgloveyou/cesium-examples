import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const VideoMaterial = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const videoRef = useRef(null);
  const sphereRef = useRef(null);
  const [mode, setMode] = useState('edit1');

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      timeline: false,
      animation: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    const videoElement = videoRef.current;
    videoElement.play();

    const synchronizer = new Cesium.VideoSynchronizer({
      clock: viewer.clock,
      element: videoElement
    });
    viewer.clock.shouldAnimate = true;

    let isRepeat = false;

    const sphere = viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(104, 39, 2200),
      ellipsoid: {
        radii: new Cesium.Cartesian3(1000, 1000, 1000),
        material: videoElement,
      },
    });

    sphereRef.current = sphere;
    viewer.trackedEntity = sphere;

    sphere.ellipsoid.material.repeat = new Cesium.CallbackProperty(
      function (result) {
        if (isRepeat) {
          result.x = 8;
          result.y = 8;
        } else {
          result.x = 1;
          result.y = 1;
        }
        return result;
      },
      false
    );

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleModeChange = (value) => {
    setMode(value);
    if (sphereRef.current) {
      const isRepeat = value === 'edit2';
      sphereRef.current.ellipsoid.material.repeat = new Cesium.CallbackProperty(
        function (result) {
          if (isRepeat) {
            result.x = 8;
            result.y = 8;
          } else {
            result.x = 1;
            result.y = 1;
          }
          return result;
        },
        false
      );
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <video ref={videoRef} muted autoPlay loop crossOrigin="anonymous" style={{ display: 'none' }}>
        <source src="https://cesium.com/public/SandcastleSampleData/big-buck-bunny_trailer.mp4" type="video/mp4" />
      </video>
      <div className="toolbar">
        <select value={mode} onChange={(e) => handleModeChange(e.target.value)}>
          <option value="edit1">视频材质</option>
          <option value="edit2">视频重复</option>
        </select>
      </div>
    </div>
  );
};

export default VideoMaterial;
