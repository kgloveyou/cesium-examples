import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const PrimitiveManagement = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const primitivesCollectionRef = useRef(null);
  const mergeInstancesRef = useRef(null);
  const addCylinderGeometryRef = useRef(null);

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
      destination: Cesium.Cartesian3.fromDegrees(108, 42, 6000000),
    });

    // 合并多个矩形
    const instances = [];
    for (let lon = -180.0; lon < 180.0; lon += 5.0) {
      for (let lat = -85.0; lat < 85.0; lat += 5.0) {
        instances.push(new Cesium.GeometryInstance({
          geometry: new Cesium.RectangleGeometry({
            rectangle: Cesium.Rectangle.fromDegrees(lon, lat, lon + 5.0, lat + 5.0),
            vertexFormat: Cesium.PerInstanceColorAppearance.VERTEX_FORMAT
          }),
          id: lon + "-" + lat,
          attributes: {
            color: Cesium.ColorGeometryInstanceAttribute.fromColor(
              Cesium.Color.fromRandom({
                alpha: 0.6
              })
            )
          }
        }));
      }
    }

    // 创建合并的Primitive
    mergeInstancesRef.current = new Cesium.Primitive({
      geometryInstances: instances,
      appearance: new Cesium.PerInstanceColorAppearance()
    });

    // 绘制柱体
    const cylinderModelMatrix = Cesium.Matrix4.multiplyByTranslation(
      Cesium.Transforms.eastNorthUpToFixedFrame(
        Cesium.Cartesian3.fromDegrees(100.0, 40.0)
      ),
      new Cesium.Cartesian3(0.0, 0.0, 200000.0),
      new Cesium.Matrix4()
    );

    const cylinder = new Cesium.GeometryInstance({
      geometry: new Cesium.CylinderGeometry({
        length: 400000.0,
        topRadius: 200000.0,
        bottomRadius: 200000.0,
        vertexFormat: Cesium.PerInstanceColorAppearance.VERTEX_FORMAT
      }),
      modelMatrix: cylinderModelMatrix,
      attributes: {
        color: Cesium.ColorGeometryInstanceAttribute.fromColor(Cesium.Color.fromRandom())
      }
    });

    const cylinderAppearance = new Cesium.PerInstanceColorAppearance({
      translucent: false,
    });

    addCylinderGeometryRef.current = new Cesium.Primitive({
      geometryInstances: cylinder,
      appearance: cylinderAppearance
    });

    viewer.scene.primitives.add(addCylinderGeometryRef.current);

    // 创建 Primitives Collection
    primitivesCollectionRef.current = new Cesium.PrimitiveCollection();
    primitivesCollectionRef.current.destroyPrimitives = false;
    viewer.scene.primitives.add(primitivesCollectionRef.current);

    // 清理函数
    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const handleEdit = (e) => {
    if (!viewerRef.current) return;

    const viewer = viewerRef.current;
    const primitivesCollection = primitivesCollectionRef.current;
    const mergeInstances = mergeInstancesRef.current;
    const addCylinderGeometry = addCylinderGeometryRef.current;

    switch (e.target.value) {
      case 'edit1': // 合并添加几何
        primitivesCollection.add(mergeInstances);
        break;
      case 'edit2': // 拾取几何图形
        const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
        handler.setInputAction(function (movement) {
          const pick = viewer.scene.pick(movement.position);
          if (pick && pick.id) {
            alert('点击实例id为：' + pick.id);
          }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
        break;
      case 'edit3': // 更改实例属性
        if (mergeInstances) {
          const attributes = mergeInstances.getGeometryInstanceAttributes('105-40');
          if (attributes) {
            attributes.color = Cesium.ColorGeometryInstanceAttribute.toValue(Cesium.Color.fromRandom({
              alpha: 1.0
            }));
          }
        }
        break;
      case 'edit4': // 移除单个实体
        viewer.scene.primitives.remove(addCylinderGeometry);
        break;
      case 'edit5': // 移除全部实体
        primitivesCollection.removeAll();
        break;
      default:
        break;
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <select defaultValue="null" onChange={handleEdit}>
          <option value="null">null</option>
          <option value="edit1">合并添加几何</option>
          <option value="edit2">拾取几何图形</option>
          <option value="edit3">更改实例属性</option>
          <option value="edit4">移除单个实体</option>
          <option value="edit5">移除全部实体</option>
        </select>
      </div>
    </div>
  );
};

export default PrimitiveManagement;
