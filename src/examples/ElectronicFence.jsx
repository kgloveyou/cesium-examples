import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const ElectronicFence = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: false,
      timeline: false,
      fullscreenButton: false,
    });

    const viewer = viewerRef.current;

    function DynamicWallMaterialProperty(color, duration) {
      this._definitionChanged = new Cesium.Event();
      this._color = undefined;
      this._colorSubscription = undefined;
      this.color = color;
      this.duration = duration;
      this._time = (new Date()).getTime();
    }

    Object.defineProperties(DynamicWallMaterialProperty.prototype, {
      isConstant: {
        get: function () {
          return false;
        }
      },
      definitionChanged: {
        get: function () {
          return this._definitionChanged;
        }
      },
      color: Cesium.createPropertyDescriptor('color')
    });

    DynamicWallMaterialProperty.prototype.getType = function (time) {
      return 'DynamicWall';
    };

    DynamicWallMaterialProperty.prototype.getValue = function (time, result) {
      if (!Cesium.defined(result)) {
        result = {};
      }
      result.color = Cesium.Property.getValueOrClonedDefault(this._color, time, Cesium.Color.WHITE, result.color);
      result.image = Cesium.Material.DynamicWallImage;
      result.time = (((new Date()).getTime() - this._time) % this.duration) / this.duration;
      return result;
    };

    DynamicWallMaterialProperty.prototype.equals = function (other) {
      return this === other || (other instanceof DynamicWallMaterialProperty && Cesium.Property.equals(this._color, other._color));
    };

    Cesium.Material.DynamicWallType = 'DynamicWall';
    Cesium.Material.DynamicWallImage = "./RasterImage/图片/color.png";
    Cesium.Material.DynamicWallSource =
      `czm_material czm_getMaterial(czm_materialInput materialInput)
            {
                float time = czm_frameNumber/100.0;
                czm_material material = czm_getDefaultMaterial(materialInput);
                vec2 st = materialInput.st;
                vec4 colorImage = texture(image, vec2(fract(1.0*st.t - time), st.t));
                material.alpha = colorImage.a * color.a;
                material.diffuse = (colorImage.rgb+color.rgb)/2.0;
                return material;
            }`;

    Cesium.Material._materialCache.addMaterial(Cesium.Material.DynamicWallType, {
      fabric: {
        type: Cesium.Material.DynamicWallType,
        uniforms: {
          color: new Cesium.Color(0.0, 0.0, 0.0, 1),
          image: Cesium.Material.DynamicWallImage,
          time: 0
        },
        source: Cesium.Material.DynamicWallSource
      },
      translucent: function (material) {
        return true;
      }
    });

    const dynamicWall = viewer.entities.add({
      wall: {
        positions: Cesium.Cartesian3.fromDegreesArrayHeights([
          118.286419, 31.864436, 20000.0,
          119.386419, 31.864436, 20000.0,
          119.386419, 32.864436, 20000.0,
          118.286419, 32.864436, 20000.0,
          118.286419, 31.864436, 20000.0,
        ]),
        material: new DynamicWallMaterialProperty(Cesium.Color.fromBytes(255, 200, 10).withAlpha(0.8), 3000),
      }
    });

    viewer.flyTo(dynamicWall);

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="cesium-example-container">
      <div ref={cesiumContainerRef} className="cesium-container" />
    </div>
  );
};

export default ElectronicFence;