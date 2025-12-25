import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const EntityManagement = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const addLineRef = useRef(null);
  const addPolygonRef = useRef(null);
  const addModelRef = useRef(null);
  const [degree, setDegree] = useState(60);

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
      destination: Cesium.Cartesian3.fromDegrees(118, 30, 7000000),
      orientation: {
        heading: 0.010152402293521767,
        pitch: -1.5705337480193866,
        roll: 0.00003681052934645379
      },
    });

    // 线
    addLineRef.current = viewer.entities.add({
      id: 'line',
      name: '线',
      show: true,
      polyline: {
        positions: Cesium.Cartesian3.fromDegreesArray([111, 40, 116, 45]),
        width: 6,
        followSurface: false,
        material: Cesium.Color.RED,
      },
    });

    // 面
    addPolygonRef.current = viewer.entities.add({
      id: 'polygon',
      name: '面',
      polygon: {
        hierarchy: Cesium.Cartesian3.fromDegreesArray([108, 30, 108, 36, 100, 36, 100, 30]),
        height: 0,
        outline: false,
        material: Cesium.Color.RED.withAlpha(0.6),
      }
    });

    // 模型
    const heading = Cesium.Math.toRadians(60);
    const pitch = 0;
    const roll = 0;
    const hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
    addModelRef.current = viewer.entities.add({
      id: 'model',
      name: '模型',
      show: true,
      position: Cesium.Cartesian3.fromDegrees(115, 33, 5000),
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
    });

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
    const addLine = addLineRef.current;
    const addPolygon = addPolygonRef.current;
    const addModel = addModelRef.current;

    switch (e.target.value) {
      case 'edit1': // 虚线
        addLine.polyline.material = new Cesium.PolylineDashMaterialProperty({
          color: Cesium.Color.BLUE,
        });
        break;
      case 'edit2': // 箭头线
        addLine.polyline.material = new Cesium.PolylineArrowMaterialProperty(Cesium.Color.CYAN);
        break;
      case 'edit3': // 修改颜色
        addPolygon.polygon.material = Cesium.Color.BLUE.withAlpha(0.6);
        break;
      case 'edit4': // 添加条纹
        const stripeMaterial = new Cesium.StripeMaterialProperty({
          orientation: Cesium.StripeOrientation.VERTICAL,
          evenColor: Cesium.Color.WHITE,
          oddColor: Cesium.Color.BLACK,
          repeat: 16,
        });
        addPolygon.polygon.material = stripeMaterial;
        break;
      case 'edit5': // 添加边框
        addPolygon.polygon.outline = true;
        addPolygon.polygon.outlineColor = Cesium.Color.YELLOW;
        addPolygon.polygon.outlineWidth = 30;
        break;
      case 'edit6': // 添加拉伸
        addPolygon.polygon.extrudedHeight = 100000;
        break;
      case 'edit7': // 添加贴图
        addPolygon.polygon.material = "./RasterImage/图片/single.jpg";
        break;
      case 'edit8': // 修改角度
        setDegree(prevDegree => {
          const newDegree = prevDegree + 15;
          addModel.orientation = Cesium.Transforms.headingPitchRollQuaternion(
            Cesium.Cartesian3.fromDegrees(118, 30, 5000),
            new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(newDegree), 0, 0)
          );
          return newDegree;
        });
        break;
      case 'edit9': // 显示与隐藏
        addPolygon.show = !addPolygon.show;
        break;
      case 'edit10': // 移除单个实体
        viewer.entities.remove(addPolygon);
        break;
      case 'edit11': // 移除全部实体
        viewer.entities.removeAll();
        break;
      default:
        break;
    }
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar">
        <select defaultValue="edit0" onChange={handleEdit}>
          <option value="edit0">null</option>
          <option value="edit1">虚线</option>
          <option value="edit2">箭头线</option>
          <option value="edit3">修改颜色</option>
          <option value="edit4">添加条纹</option>
          <option value="edit5">添加边框</option>
          <option value="edit6">添加拉伸</option>
          <option value="edit7">添加贴图</option>
          <option value="edit8">修改角度</option>
          <option value="edit9">显示与隐藏</option>
          <option value="edit10">移除单个实体</option>
          <option value="edit11">移除全部实体</option>
        </select>
      </div>
    </div>
  );
};

export default EntityManagement;
