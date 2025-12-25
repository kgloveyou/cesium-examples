import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const DynamicWater = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    const initViewer = async () => {
      const terrainProvider = await Cesium.createWorldTerrainAsync({
        requestWaterMask: true,
        requestVertexNormals: true
      });
      
      viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
        animation: false,
        timeline: false,
        fullscreenButton: false,
        terrainProvider: terrainProvider
      });

      const viewer = viewerRef.current;
      viewer.scene.globe.depthTestAgainstTerrain = true;

      const rectangle = new Cesium.GeometryInstance({
        geometry: new Cesium.RectangleGeometry({
          rectangle: Cesium.Rectangle.fromDegrees(95.0, 39.0, 100.0, 42.0),
          height: 3500.0
        })
      });

      const rectangleAppearance = new Cesium.EllipsoidSurfaceAppearance({
        material: new Cesium.Material({
          fabric: {
            type: 'Water',
            uniforms: {
              baseWaterColor: new Cesium.Color.fromBytes(24, 173, 247, 100),
              normalMap: './RasterImage/图片/动态水面.jpg',
              frequency: 100.0,
              animationSpeed: 0.01,
              amplitude: 10.0
            },
          }
        }),
      });

      const addRectangleGeometry = new Cesium.Primitive({
        geometryInstances: rectangle,
        appearance: rectangleAppearance
      });

      viewer.scene.primitives.add(addRectangleGeometry);

      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(108, 42, 6000000),
      });
    };

    initViewer();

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

export default DynamicWater;
