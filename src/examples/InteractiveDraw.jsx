import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const InteractiveDraw = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const activeShapePointsRef = useRef([]);
  const activeShapeRef = useRef(null);
  const floatingPointRef = useRef(null);
  const [drawingMode, setDrawingMode] = useState('null');
  const handlerRef = useRef(null);

  useEffect(() => {
    // 初始化Viewer
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      terrainProvider: Cesium.Terrain.fromWorldTerrain(),
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    // 开启地形检测
    viewer.scene.globe.depthTestAgainstTerrain = true;

    // 加载三维模型
    const tileset = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: './倾斜摄影/大雁塔3DTiles/tileset.json'
      })
    );
    
    // 定位过去
    viewer.zoomTo(tileset);

    // 设置事件处理器
    handlerRef.current = new Cesium.ScreenSpaceEventHandler(viewer.canvas);

    // 鼠标左键点击事件
    handlerRef.current.setInputAction(function (event) {
      const earthPosition = viewer.scene.pickPosition(event.position);

      if (drawingMode === "point") {
        drawPoint(earthPosition);
      } else if (drawingMode === "model") {
        addModel(earthPosition);
      } else if (drawingMode === "line" || drawingMode === "polygon" || drawingMode === "circle" || drawingMode === "rectangle") {
        if (Cesium.defined(earthPosition)) {
          if (activeShapePointsRef.current.length === 0) {
            floatingPointRef.current = drawPoint(earthPosition);
            activeShapePointsRef.current.push(earthPosition);
            
            const dynamicPositions = new Cesium.CallbackProperty(function () {
              if (drawingMode === 'polygon') {
                return new Cesium.PolygonHierarchy(activeShapePointsRef.current);
              }
              return activeShapePointsRef.current;
            }, false);
            
            activeShapeRef.current = drawShape(dynamicPositions);
          }
          activeShapePointsRef.current.push(earthPosition);
          drawPoint(earthPosition);
        }
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    // 鼠标移动事件
    handlerRef.current.setInputAction(function (event) {
      if (Cesium.defined(floatingPointRef.current)) {
        const newPosition = viewer.scene.pickPosition(event.endPosition);
        if (Cesium.defined(newPosition)) {
          activeShapePointsRef.current.pop();
          activeShapePointsRef.current.push(newPosition);
        }
      }
    }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

    // 鼠标右键点击事件
    handlerRef.current.setInputAction(function (event) {
      activeShapePointsRef.current.pop();
      if (activeShapePointsRef.current.length) {
        drawShape(activeShapePointsRef.current);
      }
      viewer.entities.remove(floatingPointRef.current);
      viewer.entities.remove(activeShapeRef.current);
      floatingPointRef.current = undefined;
      activeShapeRef.current = undefined;
      activeShapePointsRef.current = [];
    }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);

    // 清理函数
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

  // 绘制点
  const drawPoint = (position) => {
    if (!viewerRef.current) return null;
    
    const pointGeometry = viewerRef.current.entities.add({
      name: "点几何对象",
      position: position,
      point: {
        color: Cesium.Color.SKYBLUE,
        pixelSize: 6,
        outlineColor: Cesium.Color.YELLOW,
        outlineWidth: 2,
      }
    });
    return pointGeometry;
  };

  // 添加模型
  const addModel = (position) => {
    if (!viewerRef.current) return;
    
    viewerRef.current.entities.add({
      name: '小车模型',
      position: position,
      model: {
        uri: './3D格式数据/glTF/CesiumMilkTruck.gltf',
        scale: 2
      }
    });
  };

  // 绘制图形
  const drawShape = (positionData) => {
    if (!viewerRef.current) return null;
    
    let shape;
    
    if (drawingMode === 'line') {
      shape = viewerRef.current.entities.add({
        polyline: {
          positions: positionData,
          width: 5.0,
          material: new Cesium.PolylineGlowMaterialProperty({
            color: Cesium.Color.GOLD,
          }),
          clampToGround: true
        }
      });
    } else if (drawingMode === 'polygon') {
      shape = viewerRef.current.entities.add({
        polygon: {
          hierarchy: positionData,
          material: new Cesium.ColorMaterialProperty(Cesium.Color.SKYBLUE.withAlpha(0.7))
        }
      });
    } else if (drawingMode === 'circle') {
      const value = typeof positionData.getValue === 'function' ? positionData.getValue(0) : positionData;
      shape = viewerRef.current.entities.add({
        position: activeShapePointsRef.current[0],
        ellipse: {
          semiMinorAxis: new Cesium.CallbackProperty(function () {
            const r = Math.sqrt(Math.pow(value[0].x - value[value.length - 1].x, 2) + 
              Math.pow(value[0].y - value[value.length - 1].y, 2));
            return r ? r : r + 1;
          }, false),
          semiMajorAxis: new Cesium.CallbackProperty(function () {
            const r = Math.sqrt(Math.pow(value[0].x - value[value.length - 1].x, 2) + 
              Math.pow(value[0].y - value[value.length - 1].y, 2));
            return r ? r : r + 1;
          }, false),
          material: Cesium.Color.BLUE.withAlpha(0.5),
          outline: true
        }
      });
    } else if (drawingMode === 'rectangle') {
      const arr = typeof positionData.getValue === 'function' ? positionData.getValue(0) : positionData;
      shape = viewerRef.current.entities.add({
        rectangle: {
          coordinates: new Cesium.CallbackProperty(function () {
            const obj = Cesium.Rectangle.fromCartesianArray(arr);
            return obj;
          }, false),
          material: Cesium.Color.RED.withAlpha(0.5)
        }
      });
    }
    
    return shape;
  };

  const handleDraw = (e) => {
    const value = e.target.value;
    setDrawingMode(value);

    if (value === 'clear') {
      if (viewerRef.current) {
        viewerRef.current.entities.removeAll();
      }
      setDrawingMode('null');
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <select value={drawingMode} onChange={handleDraw}>
          <option value="null">null</option>
          <option value="point">绘制点</option>
          <option value="line">绘制线</option>
          <option value="polygon">绘制面</option>
          <option value="circle">绘制圆</option>
          <option value="rectangle">绘制矩形</option>
          <option value="model">添加模型</option>
          <option value="clear">清除</option>
        </select>
      </div>
    </div>
  );
};

export default InteractiveDraw;
