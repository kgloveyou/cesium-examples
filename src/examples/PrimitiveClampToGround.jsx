import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const PrimitiveClampToGround = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const primitiveCollectionRef = useRef(null);

  useEffect(() => {
    // 初始化Viewer
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
      terrainProvider: Cesium.Terrain.fromWorldTerrain()
    });

    const viewer = viewerRef.current;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(108, 42, 6000000),
    });

    // 创建 Primitive Collection
    primitiveCollectionRef.current = new Cesium.PrimitiveCollection();
    primitiveCollectionRef.current.destroyPrimitives = false;
    viewer.scene.primitives.add(primitiveCollectionRef.current);

    // 清理函数
    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  // 创建贴地线
  const createGroundPolyline = () => {
    const polyline = new Cesium.GeometryInstance({
      geometry: new Cesium.GroundPolylineGeometry({
        positions: Cesium.Cartesian3.fromDegreesArray([
          108.0, 31.0,
          100.0, 36.0,
          105.0, 39.0
        ]),
        width: 5.0
      })
    });
    const polylineAppearance = new Cesium.PolylineMaterialAppearance({
      material: Cesium.Material.fromType('Color')
    });
    return new Cesium.GroundPolylinePrimitive({
      geometryInstances: polyline,
      appearance: polylineAppearance
    });
  };

  // 创建贴地面
  const createGroundPolygon = () => {
    const polygon = new Cesium.GeometryInstance({
      geometry: new Cesium.PolygonGeometry({
        polygonHierarchy: new Cesium.PolygonHierarchy(
          Cesium.Cartesian3.fromDegreesArray([
            110.0, 30.0,
            114.0, 38.0,
            106.0, 35.0,
            108.0, 30.0,
          ])
        )
      })
    });
    const polygonAppearance = new Cesium.MaterialAppearance({
      material: Cesium.Material.fromType('Color', {
        color: new Cesium.Color(0.5, 0.8, 0.0, 0.6)
      }),
      faceForward: true
    });
    return new Cesium.GroundPrimitive({
      geometryInstances: polygon,
      appearance: polygonAppearance
    });
  };

  // 创建贴地椭圆
  const createGroundEllipse = () => {
    const ellipse = new Cesium.GeometryInstance({
      geometry: new Cesium.EllipseGeometry({
        center: Cesium.Cartesian3.fromDegrees(105, 40.0),
        semiMajorAxis: 500000.0,
        semiMinorAxis: 300000.0,
        rotation: Cesium.Math.toRadians(60.0)
      })
    });
    const ellipseAppearance = new Cesium.EllipsoidSurfaceAppearance({
      material: Cesium.Material.fromType('Stripe')
    });
    return new Cesium.GroundPrimitive({
      geometryInstances: ellipse,
      appearance: ellipseAppearance
    });
  };

  // 创建贴地圆
  const createGroundCircle = () => {
    const circle = new Cesium.GeometryInstance({
      geometry: new Cesium.CircleGeometry({
        center: Cesium.Cartesian3.fromDegrees(100, 45.0),
        radius: 300000.0,
      })
    });
    const circleAppearance = new Cesium.EllipsoidSurfaceAppearance({
      material: Cesium.Material.fromType('Grid')
    });
    return new Cesium.GroundPrimitive({
      geometryInstances: circle,
      appearance: circleAppearance
    });
  };

  // 创建贴地矩形
  const createGroundRectangle = () => {
    const rectangle = new Cesium.GeometryInstance({
      geometry: new Cesium.RectangleGeometry({
        rectangle: Cesium.Rectangle.fromDegrees(95.0, 39.0, 100.0, 42.0),
      })
    });
    const rectangleAppearance = new Cesium.EllipsoidSurfaceAppearance({
      material: Cesium.Material.fromType('Water')
    });
    return new Cesium.GroundPrimitive({
      geometryInstances: rectangle,
      appearance: rectangleAppearance
    });
  };

  // 创建贴地走廊
  const createGroundCorridor = () => {
    const corridor = new Cesium.GeometryInstance({
      geometry: new Cesium.CorridorGeometry({
        vertexFormat: Cesium.VertexFormat.POSITION_ONLY,
        positions: Cesium.Cartesian3.fromDegreesArray([100.0, 40.0, 105.0, 35.0, 102.0, 33.0]),
        width: 100000
      }),
      attributes: {
        color: Cesium.ColorGeometryInstanceAttribute.fromColor(new Cesium.Color(0.2, 0.5, 0.2, 0.7))
      }
    });
    const corridorAppearance = new Cesium.PerInstanceColorAppearance({
      flat: true,
      translucent: true
    });
    return new Cesium.GroundPrimitive({
      geometryInstances: corridor,
      appearance: corridorAppearance
    });
  };

  const handleAddPrimitive = (e) => {
    if (!primitiveCollectionRef.current) return;

    const primitiveCollection = primitiveCollectionRef.current;
    let primitive = null;

    switch (e.target.value) {
      case 'addPolylineGeometry':
        primitive = createGroundPolyline();
        break;
      case 'addPolygonGeometry':
        primitive = createGroundPolygon();
        break;
      case 'addEllipseGeometry':
        primitive = createGroundEllipse();
        break;
      case 'addCircleGeometry':
        primitive = createGroundCircle();
        break;
      case 'addCorridorGeometry':
        primitive = createGroundCorridor();
        break;
      case 'addRectangleGeometry':
        primitive = createGroundRectangle();
        break;
      default:
        break;
    }

    if (primitive && !primitiveCollection.contains(primitive)) {
      primitiveCollection.add(primitive);
    }
  };

  const handleRemovePrimitive = (e) => {
    if (!primitiveCollectionRef.current) return;

    const primitiveCollection = primitiveCollectionRef.current;
    
    if (primitiveCollection.length > 0) {
      switch (e.target.value) {
        case 'removePolylineGeometry':
        case 'removePolygonGeometry':
        case 'removeEllipseGeometry':
        case 'removeCircleGeometry':
        case 'removeCorridorGeometry':
        case 'removeRectangleGeometry':
          primitiveCollection.remove(primitiveCollection.get(primitiveCollection.length - 1));
          break;
        default:
          break;
      }
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <select defaultValue="null" onChange={handleAddPrimitive}>
          <option value="null">null</option>
          <option value="addPolylineGeometry">添加线</option>
          <option value="addPolygonGeometry">添加面</option>
          <option value="addEllipseGeometry">添加椭圆</option>
          <option value="addCircleGeometry">添加圆</option>
          <option value="addCorridorGeometry">添加走廊</option>
          <option value="addRectangleGeometry">添加矩形</option>
        </select>

        <select defaultValue="null" onChange={handleRemovePrimitive}>
          <option value="null">null</option>
          <option value="removePolylineGeometry">删除线</option>
          <option value="removePolygonGeometry">删除面</option>
          <option value="removeEllipseGeometry">删除椭圆</option>
          <option value="removeCircleGeometry">删除圆</option>
          <option value="removeCorridorGeometry">删除走廊</option>
          <option value="removeRectangleGeometry">删除矩形</option>
        </select>
      </div>
    </div>
  );
};

export default PrimitiveClampToGround;
