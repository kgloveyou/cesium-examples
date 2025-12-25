import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const EntityClampToGround = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    // 初始化Viewer
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    const terrainModels = Cesium.Terrain.fromWorldTerrain();
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      terrainProvider: terrainModels,
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(118, 32, 6000000),
      orientation: {
        heading: 0.010152402293521767,
        pitch: -1.5705337480193866,
        roll: 0.00003681052934645379
      },
    });

    // 清理函数
    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  // 点
  const addPoint = {
    id: 'point',
    name: '点',
    show: true,
    position: Cesium.Cartesian3.fromDegrees(118, 32),
    point: {
      color: Cesium.Color.BLUE,
      pixelSize: 50,
      disableDepthTestDistance: Number.POSITIVE_INFINITY,
      heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
    }
  };

  // 线
  const addLine = {
    id: 'line',
    name: '线',
    show: true,
    polyline: {
      positions: Cesium.Cartesian3.fromDegreesArray([118, 30, 119, 32, 116, 35]),
      width: 2,
      material: Cesium.Color.RED,
      clampToGround: true
    }
  };

  // 面
  const addPolygon = {
    id: 'polygon',
    name: '面',
    show: true,
    polygon: {
      hierarchy: Cesium.Cartesian3.fromDegreesArray([118, 30, 119, 32, 116, 32, 116, 30]),
      material: Cesium.Color.RED.withAlpha(0.4),
      classificationType: Cesium.ClassificationType.BOTH,
    }
  };

  // 矩形
  const addRectangle = {
    id: 'rectangle',
    name: '矩形',
    show: true,
    rectangle: {
      coordinates: Cesium.Rectangle.fromDegrees(80.0, 30.0, 100.0, 35.0),
      material: Cesium.Color.BLUE.withAlpha(0.5),
      classificationType: Cesium.ClassificationType.BOTH,
    }
  };

  // 椭圆
  const addEllipse = {
    id: 'ellipse',
    name: '椭圆',
    show: true,
    position: Cesium.Cartesian3.fromDegrees(103.0, 40.0),
    ellipse: {
      semiMinorAxis: 250000.0,
      semiMajorAxis: 400000.0,
      material: Cesium.Color.CYAN.withAlpha(0.5),
      classificationType: Cesium.ClassificationType.BOTH,
    }
  };

  // 走廊
  const addCorridor = {
    id: 'corridor',
    name: '走廊',
    show: true,
    corridor: {
      positions: Cesium.Cartesian3.fromDegreesArray([
        100.0, 40.0,
        105.0, 40.0,
        105.0, 35.0
      ]),
      width: 200000.0,
      material: Cesium.Color.YELLOW.withAlpha(0.5),
      classificationType: Cesium.ClassificationType.BOTH,
    }
  };

  // 模型
  const heading = Cesium.Math.toRadians(60);
  const pitch = 0;
  const roll = 0;
  const hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
  const addModel = {
    id: 'model',
    name: '小车模型',
    show: true,
    position: Cesium.Cartesian3.fromDegrees(118, 32),
    orientation: Cesium.Transforms.headingPitchRollQuaternion(
      Cesium.Cartesian3.fromDegrees(118, 30),
      hpr
    ),
    model: {
      uri: './3D格式数据/glTF/CesiumMilkTruck.gltf',
      minimumPixelSize: 30,
      maximumScale: 50000,
      scale: 20000,
      heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
    }
  };

  const handleAddEntity = (e) => {
    if (!viewerRef.current) return;
    
    const viewer = viewerRef.current;
    switch (e.target.value) {
      case 'addPoint':
        viewer.entities.add(addPoint);
        break;
      case 'addLines':
        viewer.entities.add(addLine);
        break;
      case 'addPolygon':
        viewer.entities.add(addPolygon);
        break;
      case 'addRectangle':
        viewer.entities.add(addRectangle);
        break;
      case 'addEllipse':
        viewer.entities.add(addEllipse);
        break;
      case 'addCorridor':
        viewer.entities.add(addCorridor);
        break;
      case 'addModel':
        viewer.entities.add(addModel);
        break;
      default:
        break;
    }
  };

  const handleRemoveEntity = (e) => {
    if (!viewerRef.current) return;
    
    const viewer = viewerRef.current;
    switch (e.target.value) {
      case 'removePoint':
        viewer.entities.removeById('point');
        break;
      case 'removeLines':
        viewer.entities.removeById('line');
        break;
      case 'removePolygon':
        viewer.entities.removeById('polygon');
        break;
      case 'removeRectangle':
        viewer.entities.removeById('rectangle');
        break;
      case 'removeEllipse':
        viewer.entities.removeById('ellipse');
        break;
      case 'removeCorridor':
        viewer.entities.removeById('corridor');
        break;
      case 'removeModel':
        viewer.entities.removeById('model');
        break;
      default:
        break;
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <select defaultValue="null" onChange={handleAddEntity}>
          <option value="null">null</option>
          <option value="addPoint">添加点</option>
          <option value="addLines">添加线</option>
          <option value="addPolygon">添加面</option>
          <option value="addRectangle">添加矩形</option>
          <option value="addEllipse">添加椭圆</option>
          <option value="addCorridor">添加走廊</option>
          <option value="addModel">添加模型</option>
        </select>

        <select defaultValue="null" onChange={handleRemoveEntity}>
          <option value="null">null</option>
          <option value="removePoint">删除点</option>
          <option value="removeLines">删除线</option>
          <option value="removePolygon">删除面</option>
          <option value="removeRectangle">删除矩形</option>
          <option value="removeEllipse">删除椭圆</option>
          <option value="removeCorridor">删除走廊</option>
          <option value="removeModel">删除模型</option>
        </select>
      </div>
    </div>
  );
};

export default EntityClampToGround;
