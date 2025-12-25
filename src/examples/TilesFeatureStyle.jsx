import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const TilesFeatureStyle = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const osmBuildingsTilesetRef = useRef(null);
  const handlerRef = useRef(null);
  const [mode, setMode] = useState('0');

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      timeline: false,
      animation: false,
      vrButton: true,
      sceneModePicker: false,
      infoBox: true,
      scene3DOnly: false,
    });

    const viewer = viewerRef.current;

    const osmBuildingsTileset = Cesium.createOsmBuildings();
    osmBuildingsTilesetRef.current = osmBuildingsTileset;
    viewer.scene.primitives.add(osmBuildingsTileset);

    viewer.scene.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(114.39564, 30.52214, 2000),
    });

    handlerRef.current = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);

    return () => {
      if (handlerRef.current) {
        handlerRef.current.destroy();
      }
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const colorByBuildingType = () => {
    const osmBuildingsStyle = new Cesium.Cesium3DTileStyle({
      color: {
        conditions: [
          ["${building} === 'university'", "color('skyblue', 0.8)"],
          ["${building} === 'dormitory'", "color('cyan', 0.9)"],
          ["${building} === 'yes'", "color('purple', 0.7)"],
        ],
      },
    });
    osmBuildingsTilesetRef.current.style = osmBuildingsStyle;
  };

  const showByBuildingType = (buildingType) => {
    osmBuildingsTilesetRef.current.style = new Cesium.Cesium3DTileStyle({
      show: `\${building} === '${buildingType}'`,
    });
  };

  const colorByDistanceToCoordinate = (pickedLongitude, pickedLatitude) => {
    const osmBuildingsStyle = new Cesium.Cesium3DTileStyle({
      defines: {
        distance: "distance(vec2(${feature['cesium#longitude']}, ${feature['cesium#latitude']}), vec2(" + pickedLongitude + "," + pickedLatitude + "))",
      },
      color: {
        conditions: [
          ["${distance} > 0.014", "color('blue')"],
          ["${distance} > 0.010", "color('green')"],
          ["${distance} > 0.006", "color('yellow')"],
          ["${distance} > 0.0001", "color('red')"],
          ["true", "color('white')"],
        ],
      },
    });
    osmBuildingsTilesetRef.current.style = osmBuildingsStyle;
  };

  const getCoordinate = () => {
    handlerRef.current.setInputAction(function (click) {
      const pickedFeature = viewerRef.current.scene.pick(click.position);
      if (pickedFeature) {
        const pickedLongitude = parseFloat(pickedFeature.getProperty("cesium#longitude"));
        const pickedLatitude = parseFloat(pickedFeature.getProperty("cesium#latitude"));
        colorByDistanceToCoordinate(pickedLongitude, pickedLatitude);
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  };

  const interactiveRendering = (feature) => {
    const selected = feature.getProperty('elementId');
    const condition = "${elementId} === " + selected;
    osmBuildingsTilesetRef.current.style = new Cesium.Cesium3DTileStyle({
      color: {
        conditions: [
          [condition, "color('cyan', 0.9)"],
        ]
      }
    });
  };

  const getFeature = () => {
    handlerRef.current.setInputAction(function (evt) {
      const pickedFeature = viewerRef.current.scene.pick(evt.position);
      if (pickedFeature) {
        interactiveRendering(pickedFeature);
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
  };

  const handleModeChange = (value) => {
    setMode(value);
    
    handlerRef.current.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
    
    switch (value) {
      case '0':
        osmBuildingsTilesetRef.current.style = new Cesium.Cesium3DTileStyle({});
        break;
      case '1':
        colorByBuildingType();
        break;
      case '2':
        getCoordinate();
        break;
      case '3':
        getFeature();
        break;
      case '4':
        showByBuildingType('dormitory');
        break;
      case '5':
        showByBuildingType('apartments');
        break;
      default:
        break;
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <select value={mode} onChange={(e) => handleModeChange(e.target.value)}>
          <option value="0">null</option>
          <option value="1">按建筑类型设置颜色</option>
          <option value="2">按到指定位置的距离选择颜色</option>
          <option value="3">交互渲染</option>
          <option value="4">building属性为dormitory</option>
          <option value="5">building属性为apartments</option>
        </select>
      </div>
    </div>
  );
};

export default TilesFeatureStyle;
