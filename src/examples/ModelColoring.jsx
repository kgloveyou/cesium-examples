import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const ModelColoring = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);
  const entityRef = useRef(null);
  
  const [mode, setMode] = useState('Highlight');
  const [color, setColor] = useState('White');
  const [alpha, setAlpha] = useState(1);
  const [mix, setMix] = useState(0.5);
  const [sColor, setSColor] = useState('Red');
  const [sAlpha, setSAlpha] = useState(1);
  const [size, setSize] = useState(2);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      infoBox: false,
      selectionIndicator: false,
      shadows: true,
      shouldAnimate: true,
      animation: false,
      timeline: false,
    });

    const viewer = viewerRef.current;

    const entity = viewer.entities.add({
      name: '飞机',
      position: Cesium.Cartesian3.fromDegrees(104, 40, 5),
      model: {
        uri: './3D格式数据/glb/Cesium_Air.glb',
        minimumPixelSize: 2,
        maximumScale: 200,
        color: getColor('White', 1),
        colorBlendMode: getColorBlendMode('Highlight'),
        colorBlendAmount: 0.5,
        silhouetteColor: getColor('Red', 1),
        silhouetteSize: 2,
      },
    });

    entityRef.current = entity;
    viewer.zoomTo(entity);

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  const getColorBlendMode = (colorBlendMode) => {
    return Cesium.ColorBlendMode[colorBlendMode.toUpperCase()];
  };

  const getColor = (colorName, alphaValue) => {
    const colorObj = Cesium.Color[colorName.toUpperCase()];
    return Cesium.Color.fromAlpha(colorObj, parseFloat(alphaValue));
  };

  useEffect(() => {
    if (entityRef.current) {
      entityRef.current.model.colorBlendMode = getColorBlendMode(mode);
    }
  }, [mode]);

  useEffect(() => {
    if (entityRef.current) {
      entityRef.current.model.color = getColor(color, alpha);
    }
  }, [color, alpha]);

  useEffect(() => {
    if (entityRef.current) {
      entityRef.current.model.colorBlendAmount = parseFloat(mix);
    }
  }, [mix]);

  useEffect(() => {
    if (entityRef.current) {
      entityRef.current.model.silhouetteColor = getColor(sColor, sAlpha);
    }
  }, [sColor, sAlpha]);

  useEffect(() => {
    if (entityRef.current) {
      entityRef.current.model.silhouetteSize = parseFloat(size);
    }
  }, [size]);

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
      <div style={{
        background: 'rgba(245, 240, 240, 0.8)',
        top: '4px',
        borderRadius: '4px',
        position: 'absolute',
        padding: '10px'
      }}>
        <table>
          <tbody>
            <tr>
              <td colSpan="2"><strong>Model Color</strong></td>
            </tr>
            <tr>
              <td>Mode</td>
              <td>
                <select value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option value="Highlight">Highlight</option>
                  <option value="Replace">Replace</option>
                  <option value="Mix">Mix</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Color</td>
              <td>
                <select value={color} onChange={(e) => setColor(e.target.value)}>
                  <option value="White">White</option>
                  <option value="Red">Red</option>
                  <option value="Green">Green</option>
                  <option value="Blue">Blue</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Gray">Gray</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Alpha</td>
              <td>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.01"
                  value={alpha}
                  onChange={(e) => setAlpha(Number(e.target.value))}
                />
                <input
                  type="text"
                  size="5"
                  value={alpha}
                  onChange={(e) => setAlpha(Number(e.target.value))}
                />
              </td>
            </tr>
            <tr>
              <td>Mix</td>
              <td>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.01"
                  value={mix}
                  onChange={(e) => setMix(Number(e.target.value))}
                />
                <input
                  type="text"
                  size="5"
                  value={mix}
                  onChange={(e) => setMix(Number(e.target.value))}
                />
              </td>
            </tr>
            <tr>
              <td colSpan="2"><strong>Model Silhouette</strong></td>
            </tr>
            <tr>
              <td>Color</td>
              <td>
                <select value={sColor} onChange={(e) => setSColor(e.target.value)}>
                  <option value="Red">Red</option>
                  <option value="Green">Green</option>
                  <option value="Blue">Blue</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Gray">Gray</option>
                </select>
              </td>
            </tr>
            <tr>
              <td>Alpha</td>
              <td>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.01"
                  value={sAlpha}
                  onChange={(e) => setSAlpha(Number(e.target.value))}
                />
                <input
                  type="text"
                  size="5"
                  value={sAlpha}
                  onChange={(e) => setSAlpha(Number(e.target.value))}
                />
              </td>
            </tr>
            <tr>
              <td>Size</td>
              <td>
                <input
                  type="range"
                  min="0.0"
                  max="10.0"
                  step="0.01"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                />
                <input
                  type="text"
                  size="5"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModelColoring;
