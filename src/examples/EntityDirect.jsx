import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const EntityDirect = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    // 初始化Viewer
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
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
    position: Cesium.Cartesian3.fromDegrees(118, 32, 0.0),
    point: {
      color: Cesium.Color.BLUE,
      pixelSize: 5,
    }
  };

  // 线
  const addLine = {
    id: 'line',
    name: '线',
    show: true,
    polyline: {
      positions: Cesium.Cartesian3.fromDegreesArray([118, 30, 119, 32, 116, 35]),
      width: 1,
      material: Cesium.Color.RED,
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
      material: Cesium.Color.RED.withAlpha(0.5),
    }
  };

  // 圆柱体
  const addCylinder = {
    id: 'cylinder',
    name: '圆柱体',
    show: true,
    position: Cesium.Cartesian3.fromDegrees(100.0, 40.0, 200000.0),
    cylinder: {
      length: 400000.0,
      topRadius: 200000.0,
      bottomRadius: 200000.0,
      material: Cesium.Color.GREEN.withAlpha(0.6),
      outline: false,
      outlineColor: Cesium.Color.DARK_GREEN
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
      width: 100000.0,
      material: Cesium.Color.YELLOW.withAlpha(0.5),
    }
  };

  // 墙
  const addWall = {
    id: 'wall',
    name: '墙',
    show: true,
    wall: {
      positions: Cesium.Cartesian3.fromDegreesArrayHeights([
        107.0, 43.0, 200000.0,
        97.0, 43.0, 100000.0,
        97.0, 40.0, 100000.0,
        107.0, 40.0, 100000.0,
        107.0, 43.0, 100000.0
      ]),
      material: Cesium.Color.GREEN
    }
  };

  // 方盒
  const addBox = {
    id: 'box',
    name: '方盒',
    show: true,
    position: Cesium.Cartesian3.fromDegrees(110, 35, 200000.0),
    box: {
      dimensions: new Cesium.Cartesian3(400000.0, 300000.0, 400000.0),
      material: Cesium.Color.BLUE
    }
  };

  // 球体
  const addEllipsoid = {
    id: 'ellipsoid',
    name: '椭球体',
    show: true,
    position: Cesium.Cartesian3.fromDegrees(107.0, 40.0, 300000.0),
    ellipsoid: {
      radii: new Cesium.Cartesian3(200000.0, 200000.0, 300000.0),
      material: Cesium.Color.BLUE.withAlpha(0.5),
      outline: true,
      outlineColor: Cesium.Color.WHITE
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
    position: Cesium.Cartesian3.fromDegrees(118, 30, 5000),
    orientation: Cesium.Transforms.headingPitchRollQuaternion(
      Cesium.Cartesian3.fromDegrees(118, 30, 5000),
      hpr
    ),
    model: {
      uri: './3D格式数据/glTF/CesiumMilkTruck.gltf',
      minimumPixelSize: 300,
      maximumScale: 50000,
      scale: 30000,
    }
  };

  // 广告牌
  const addBillboard = {
    id: 'billboard',
    name: '广告牌',
    show: true,
    position: Cesium.Cartesian3.fromDegrees(108, 30, 50),
    billboard: {
      image: './RasterImage/图片/single.jpg',
      scale: 0.1,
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
      case 'addCylinder':
        viewer.entities.add(addCylinder);
        break;
      case 'addCorridor':
        viewer.entities.add(addCorridor);
        break;
      case 'addWall':
        viewer.entities.add(addWall);
        break;
      case 'addBox':
        viewer.entities.add(addBox);
        break;
      case 'addEllipsoid':
        viewer.entities.add(addEllipsoid);
        break;
      case 'addModel':
        viewer.entities.add(addModel);
        break;
      case 'addBillboard':
        viewer.entities.add(addBillboard);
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
      case 'removeCylinder':
        viewer.entities.removeById('cylinder');
        break;
      case 'removeCorridor':
        viewer.entities.removeById('corridor');
        break;
      case 'removeWall':
        viewer.entities.removeById('wall');
        break;
      case 'removeBox':
        viewer.entities.removeById('box');
        break;
      case 'removeEllipsoid':
        viewer.entities.removeById('ellipsoid');
        break;
      case 'removeModel':
        viewer.entities.removeById('model');
        break;
      case 'removeBillboard':
        viewer.entities.removeById('billboard');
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
          <option value="addCylinder">添加圆柱体</option>
          <option value="addCorridor">添加走廊</option>
          <option value="addWall">添加墙</option>
          <option value="addBox">添加方盒</option>
          <option value="addEllipsoid">添加球体</option>
          <option value="addModel">添加模型</option>
          <option value="addBillboard">添加广告牌</option>
        </select>

        <select defaultValue="null" onChange={handleRemoveEntity}>
          <option value="null">null</option>
          <option value="removePoint">删除点</option>
          <option value="removeLines">删除线</option>
          <option value="removePolygon">删除面</option>
          <option value="removeRectangle">删除矩形</option>
          <option value="removeEllipse">删除椭圆</option>
          <option value="removeCylinder">删除圆柱体</option>
          <option value="removeCorridor">删除走廊</option>
          <option value="removeWall">删除墙</option>
          <option value="removeBox">删除方盒</option>
          <option value="removeEllipsoid">删除球体</option>
          <option value="removeModel">删除模型</option>
          <option value="removeBillboard">删除广告牌</option>
        </select>
      </div>
    </div>
  );
};

export default EntityDirect;
