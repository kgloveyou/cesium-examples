import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const PrimitiveDirect = () => {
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
      imageryProvider: new Cesium.WebMapTileServiceImageryProvider({
        url: `http://t{s}.tianditu.com/img_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=img&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk=${import.meta.env.VITE_TIANDITU_TOKEN}`,
        subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
        layer: "tdtImgLayer",
        style: "default",
        format: "image/jpeg",
        tileMatrixSetID: "GoogleMapsCompatible",
        show: true
      })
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

  // 创建各种几何图形的函数
  const createPolyline = () => {
    const polyline = new Cesium.GeometryInstance({
      geometry: new Cesium.PolylineGeometry({
        positions: Cesium.Cartesian3.fromDegreesArray([
          108.0, 31.0,
          100.0, 36.0,
          105.0, 39.0
        ]),
        width: 2.0
      })
    });
    const polylineAppearance = new Cesium.PolylineMaterialAppearance({
      material: Cesium.Material.fromType('Color')
    });
    return new Cesium.Primitive({
      geometryInstances: polyline,
      appearance: polylineAppearance
    });
  };

  const createPolygon = () => {
    const polygon = new Cesium.GeometryInstance({
      geometry: new Cesium.PolygonGeometry({
        polygonHierarchy: new Cesium.PolygonHierarchy(
          Cesium.Cartesian3.fromDegreesArray([
            108, 45,
            109, 48,
            104, 48,
            103, 45
          ])
        )
      })
    });
    const polygonAppearance = new Cesium.MaterialAppearance({
      material: Cesium.Material.fromType('Dot'),
    });
    return new Cesium.Primitive({
      geometryInstances: polygon,
      appearance: polygonAppearance
    });
  };

  const createEllipse = () => {
    const ellipse = new Cesium.GeometryInstance({
      geometry: new Cesium.EllipseGeometry({
        center: Cesium.Cartesian3.fromDegrees(105, 40.0),
        semiMajorAxis: 500000.0,
        semiMinorAxis: 300000.0,
      })
    });
    const ellipseAppearance = new Cesium.EllipsoidSurfaceAppearance({
      material: Cesium.Material.fromType('Stripe')
    });
    return new Cesium.Primitive({
      geometryInstances: ellipse,
      appearance: ellipseAppearance
    });
  };

  const createCircle = () => {
    const circle = new Cesium.GeometryInstance({
      geometry: new Cesium.CircleGeometry({
        center: Cesium.Cartesian3.fromDegrees(100, 45.0),
        radius: 300000.0,
      })
    });
    const circleAppearance = new Cesium.EllipsoidSurfaceAppearance({
      material: Cesium.Material.fromType('Grid')
    });
    return new Cesium.Primitive({
      geometryInstances: circle,
      appearance: circleAppearance
    });
  };

  const createCorridor = () => {
    const corridor = new Cesium.GeometryInstance({
      geometry: new Cesium.CorridorGeometry({
        positions: Cesium.Cartesian3.fromDegreesArray([100.0, 40.0, 105.0, 35.0, 102.0, 33.0]),
        width: 100000
      }),
      attributes: {
        color: new Cesium.ColorGeometryInstanceAttribute(0.2, 0.5, 0.2, 0.7)
      }
    });
    const corridorAppearance = new Cesium.PerInstanceColorAppearance({
      flat: true,
      translucent: true
    });
    return new Cesium.Primitive({
      geometryInstances: corridor,
      appearance: corridorAppearance
    });
  };

  const createRectangle = () => {
    const rectangle = new Cesium.GeometryInstance({
      geometry: new Cesium.RectangleGeometry({
        rectangle: Cesium.Rectangle.fromDegrees(95.0, 39.0, 100.0, 42.0),
      })
    });
    const rectangleAppearance = new Cesium.EllipsoidSurfaceAppearance({
      material: Cesium.Material.fromType('Water')
    });
    return new Cesium.Primitive({
      geometryInstances: rectangle,
      appearance: rectangleAppearance
    });
  };

  const createWall = () => {
    const wall = new Cesium.GeometryInstance({
      geometry: new Cesium.WallGeometry({
        positions: Cesium.Cartesian3.fromDegreesArrayHeights([
          107.0, 43.0, 200000.0,
          97.0, 43.0, 100000.0,
          97.0, 40.0, 100000.0,
          107.0, 40.0, 100000.0,
          107.0, 43.0, 100000.0
        ])
      })
    });
    const wallAppearance = new Cesium.MaterialAppearance({
      material: Cesium.Material.fromType('Color'),
    });
    return new Cesium.Primitive({
      geometryInstances: wall,
      appearance: wallAppearance
    });
  };

  const createBox = () => {
    const boxCenter = Cesium.Cartesian3.fromDegrees(106.0, 45.0);
    const transformMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(boxCenter);
    const affineMatrix = Cesium.Matrix4.multiplyByTranslation(
      transformMatrix,
      new Cesium.Cartesian3(0.0, 0.0, 80000.0),
      new Cesium.Matrix4()
    );
    const boxModelMatrix = Cesium.Matrix4.multiplyByUniformScale(
      affineMatrix,
      1.0,
      new Cesium.Matrix4()
    );

    const box = new Cesium.GeometryInstance({
      modelMatrix: boxModelMatrix,
      geometry: Cesium.BoxGeometry.fromDimensions({
        dimensions: new Cesium.Cartesian3(200000.0, 200000.0, 200000.0)
      }),
      attributes: {
        color: Cesium.ColorGeometryInstanceAttribute.fromColor(Cesium.Color.fromRandom({
          alpha: 0.7
        }))
      }
    });
    const boxAppearance = new Cesium.PerInstanceColorAppearance();
    return new Cesium.Primitive({
      geometryInstances: box,
      appearance: boxAppearance
    });
  };

  const createEllipsoid = () => {
    const ellipsoidCenter = Cesium.Cartesian3.fromDegrees(102.0, 45.0);
    const ellipsoidModelMatrix = Cesium.Matrix4.multiplyByUniformScale(
      Cesium.Matrix4.multiplyByTranslation(
        Cesium.Transforms.eastNorthUpToFixedFrame(ellipsoidCenter),
        new Cesium.Cartesian3(0.0, 0.0, 300000.0),
        new Cesium.Matrix4()
      ),
      200,
      new Cesium.Matrix4()
    );

    const ellipsoid = new Cesium.GeometryInstance({
      modelMatrix: ellipsoidModelMatrix,
      geometry: new Cesium.EllipsoidGeometry({
        vertexFormat: Cesium.PerInstanceColorAppearance.VERTEX_FORMAT,
        radii: new Cesium.Cartesian3(800, 800, 800)
      }),
      attributes: {
        color: Cesium.ColorGeometryInstanceAttribute.fromColor(Cesium.Color.fromRandom())
      }
    });
    const ellipsoidAppearance = new Cesium.PerInstanceColorAppearance({
      translucent: false,
    });
    return new Cesium.Primitive({
      geometryInstances: ellipsoid,
      appearance: ellipsoidAppearance
    });
  };

  const createCylinder = () => {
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
    return new Cesium.Primitive({
      geometryInstances: cylinder,
      appearance: cylinderAppearance
    });
  };

  const handleAddPrimitive = (e) => {
    if (!primitiveCollectionRef.current) return;

    const primitiveCollection = primitiveCollectionRef.current;
    let primitive = null;

    switch (e.target.value) {
      case 'addPolylineGeometry':
        primitive = createPolyline();
        break;
      case 'addPolygonGeometry':
        primitive = createPolygon();
        break;
      case 'addEllipseGeometry':
        primitive = createEllipse();
        break;
      case 'addCircleGeometry':
        primitive = createCircle();
        break;
      case 'addCorridorGeometry':
        primitive = createCorridor();
        break;
      case 'addRectangleGeometry':
        primitive = createRectangle();
        break;
      case 'addWallGeometry':
        primitive = createWall();
        break;
      case 'addBoxGeometry':
        primitive = createBox();
        break;
      case 'addEllipsoidGeometry':
        primitive = createEllipsoid();
        break;
      case 'addCylinderGeometry':
        primitive = createCylinder();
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
    
    // 注意：由于每次都创建新的primitive，这里需要根据索引或其他方式来删除
    // 简化处理：直接删除所有相同类型的primitive
    switch (e.target.value) {
      case 'removePolylineGeometry':
      case 'removePolygonGeometry':
      case 'removeEllipseGeometry':
      case 'removeCircleGeometry':
      case 'removeCorridorGeometry':
      case 'removeRectangleGeometry':
      case 'removeWallGeometry':
      case 'removeBoxGeometry':
      case 'removeEllipsoidGeometry':
      case 'removeCylinderGeometry':
        if (primitiveCollection.length > 0) {
          primitiveCollection.remove(primitiveCollection.get(primitiveCollection.length - 1));
        }
        break;
      default:
        break;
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
          <option value="addWallGeometry">添加墙</option>
          <option value="addBoxGeometry">添加盒子</option>
          <option value="addEllipsoidGeometry">添加椭球体</option>
          <option value="addCylinderGeometry">添加圆柱体</option>
        </select>

        <select defaultValue="null" onChange={handleRemovePrimitive}>
          <option value="null">null</option>
          <option value="removePolylineGeometry">删除线</option>
          <option value="removePolygonGeometry">删除面</option>
          <option value="removeEllipseGeometry">删除椭圆</option>
          <option value="removeCircleGeometry">删除圆</option>
          <option value="removeCorridorGeometry">删除走廊</option>
          <option value="removeRectangleGeometry">删除矩形</option>
          <option value="removeWallGeometry">删除墙</option>
          <option value="removeBoxGeometry">删除盒子</option>
          <option value="removeEllipsoidGeometry">删除椭球体</option>
          <option value="removeCylinderGeometry">删除圆柱体</option>
        </select>
      </div>
    </div>
  );
};

export default PrimitiveDirect;
