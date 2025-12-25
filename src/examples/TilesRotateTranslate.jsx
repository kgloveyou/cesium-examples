import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const TilesRotateTranslate = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const tilesetRef = useRef(null);
  const cartographicRef = useRef(null);
  const paramsRef = useRef({
    tx: 0,
    ty: 0,
    tz: 0,
    rx: 0,
    ry: 0,
    rz: 0,
  });

  const [rx, setRx] = useState(0);
  const [ry, setRy] = useState(0);
  const [rz, setRz] = useState(0);
  const [tlon, setTlon] = useState(0);
  const [tlat, setTlat] = useState(0);

  useEffect(() => {
    // 初始化Viewer
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      geocoder: true,
      homeButton: true,
      sceneModePicker: true,
      baseLayerPicker: true,
      navigationHelpButton: true,
      animation: false,
      timeline: false,
      fullscreenButton: true,
    });

    const viewer = viewerRef.current;

    tilesetRef.current = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: './倾斜摄影/大雁塔3DTiles/tileset.json'
      })
    );

    viewer.zoomTo(tilesetRef.current);

    tilesetRef.current.readyPromise.then(function () {
      cartographicRef.current = Cesium.Cartographic.fromCartesian(
        tilesetRef.current.boundingSphere.center
      );

      paramsRef.current = {
        tx: Cesium.Math.toDegrees(cartographicRef.current.longitude),
        ty: Cesium.Math.toDegrees(cartographicRef.current.latitude),
        tz: 0,
        rx: 0,
        ry: 0,
        rz: 0,
      };
    });

    // 清理函数
    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  // 平移旋转函数
  const update3dtilesMaxtrix = (params) => {
    // 旋转矩阵
    let mx = Cesium.Matrix3.fromRotationX(Cesium.Math.toRadians(params.rx));
    let my = Cesium.Matrix3.fromRotationY(Cesium.Math.toRadians(params.ry));
    let mz = Cesium.Matrix3.fromRotationZ(Cesium.Math.toRadians(params.rz));
    let rotationX = Cesium.Matrix4.fromRotationTranslation(mx);
    let rotationY = Cesium.Matrix4.fromRotationTranslation(my);
    let rotationZ = Cesium.Matrix4.fromRotationTranslation(mz);

    // 平移矩阵
    let position = Cesium.Cartesian3.fromDegrees(params.tx, params.ty, params.tz);
    let m = Cesium.Transforms.eastNorthUpToFixedFrame(position);

    // 旋转、平移矩阵相乘
    Cesium.Matrix4.multiply(m, rotationX, m);
    Cesium.Matrix4.multiply(m, rotationY, m);
    Cesium.Matrix4.multiply(m, rotationZ, m);

    return m;
  };

  const handleRotation = (axis, value) => {
    const rotValue = Number(value);
    if (isNaN(rotValue) || !tilesetRef.current) return;

    if (axis === 'x') {
      setRx(rotValue);
      paramsRef.current.rx = rotValue;
    } else if (axis === 'y') {
      setRy(rotValue);
      paramsRef.current.ry = rotValue;
    } else if (axis === 'z') {
      setRz(rotValue);
      paramsRef.current.rz = rotValue;
    }

    tilesetRef.current._root.transform = update3dtilesMaxtrix(paramsRef.current);
  };

  const handleTranslation = (axis, value) => {
    const transValue = Number(value);
    if (isNaN(transValue) || !tilesetRef.current || !cartographicRef.current) return;

    if (axis === 'lon') {
      setTlon(transValue);
      paramsRef.current.tx = Cesium.Math.toDegrees(cartographicRef.current.longitude) + transValue / 500;
    } else if (axis === 'lat') {
      setTlat(transValue);
      paramsRef.current.ty = Cesium.Math.toDegrees(cartographicRef.current.latitude) + transValue / 500;
    }

    tilesetRef.current._root.transform = update3dtilesMaxtrix(paramsRef.current);
  };

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div className="toolbar" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
        <label style={{ color: 'white' }}>X轴旋转</label> <br />
        <input
          type="range"
          min="-100"
          max="100"
          step="1"
          value={rx}
          onChange={(e) => handleRotation('x', e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={rx}
          onChange={(e) => handleRotation('x', e.target.value)}
        /> <br />

        <label style={{ color: 'white' }}>Y轴旋转</label> <br />
        <input
          type="range"
          min="-100"
          max="100"
          step="1"
          value={ry}
          onChange={(e) => handleRotation('y', e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={ry}
          onChange={(e) => handleRotation('y', e.target.value)}
        /> <br />

        <label style={{ color: 'white' }}>Z轴旋转</label> <br />
        <input
          type="range"
          min="-100"
          max="100"
          step="1"
          value={rz}
          onChange={(e) => handleRotation('z', e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={rz}
          onChange={(e) => handleRotation('z', e.target.value)}
        /> <br />

        <label style={{ color: 'white' }}>经度平移</label> <br />
        <input
          type="range"
          min="-100"
          max="100"
          step="1"
          value={tlon}
          onChange={(e) => handleTranslation('lon', e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={tlon}
          onChange={(e) => handleTranslation('lon', e.target.value)}
        /> <br />

        <label style={{ color: 'white' }}>纬度平移</label> <br />
        <input
          type="range"
          min="-100"
          max="100"
          step="1"
          value={tlat}
          onChange={(e) => handleTranslation('lat', e.target.value)}
        />
        <input
          type="text"
          style={{ width: '70px' }}
          value={tlat}
          onChange={(e) => handleTranslation('lat', e.target.value)}
        />
      </div>
    </div>
  );
};

export default TilesRotateTranslate;
