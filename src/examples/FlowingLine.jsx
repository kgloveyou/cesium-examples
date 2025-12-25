import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const FlowingLine = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      animation: true,
      timeline: true,
      fullscreenButton: false,
      infoBox: false
    });

    const viewer = viewerRef.current;

    viewer.scene.fxaa = false;
    viewer.scene.postProcessStages.fxaa.enabled = false;

    const supportsImageRenderingPixelated = viewer.cesiumWidget._supportsImageRenderingPixelated;
    if (supportsImageRenderingPixelated) {
      let vtxf_dpr = window.devicePixelRatio;
      while (vtxf_dpr >= 2.0) {
        vtxf_dpr /= 2.0;
      }
      viewer.resolutionScale = vtxf_dpr;
    }

    // Custom Material Property
    function PolylineTrailLinkMaterialProperty(color, duration) {
      this._definitionChanged = new Cesium.Event();
      this._color = undefined;
      this._colorSubscription = undefined;
      this.color = color;
      this.duration = duration;
      this._time = (new Date()).getTime();
    }

    Object.defineProperties(PolylineTrailLinkMaterialProperty.prototype, {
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

    PolylineTrailLinkMaterialProperty.prototype.getType = function (time) {
      return 'PolylineTrailLink';
    };

    PolylineTrailLinkMaterialProperty.prototype.getValue = function (time, result) {
      if (!Cesium.defined(result)) {
        result = {};
      }
      result.color = Cesium.Property.getValueOrClonedDefault(this._color, time, Cesium.Color.WHITE, result.color);
      result.image = Cesium.Material.PolylineTrailLinkImage;
      result.time = (((new Date()).getTime() - this._time) % this.duration) / this.duration;
      return result;
    };

    PolylineTrailLinkMaterialProperty.prototype.equals = function (other) {
      const Property = Cesium.Property;
      return this === other || (other instanceof PolylineTrailLinkMaterialProperty && Property.equals(this._color, other._color));
    };

    Cesium.Material.PolylineTrailLinkType = 'PolylineTrailLink';
    Cesium.Material.PolylineTrailLinkImage = "./RasterImage/图片/color.png";
    Cesium.Material.PolylineTrailLinkSource =
      "czm_material czm_getMaterial(czm_materialInput materialInput)\n\
            {\n\
                czm_material material = czm_getDefaultMaterial(materialInput);\n\
                vec2 st = materialInput.st;\n\
                vec4 colorImage = texture(image, vec2(fract(st.s - time), st.t));\n\
                material.alpha = colorImage.a * color.a;\n\
                material.diffuse = (colorImage.rgb+color.rgb)/2.0;\n\
                return material;\n\
            }";

    Cesium.Material._materialCache.addMaterial(Cesium.Material.PolylineTrailLinkType, {
      fabric: {
        type: Cesium.Material.PolylineTrailLinkType,
        uniforms: {
          color: new Cesium.Color(0.0, 0.0, 0.0, 1),
          image: Cesium.Material.PolylineTrailLinkImage,
          time: 0
        },
        source: Cesium.Material.PolylineTrailLinkSource
      },
      translucent: function (material) {
        return true;
      }
    });

    const GeoJsonData = viewer.dataSources.add(
      Cesium.GeoJsonDataSource.load("./矢量文件/json/line.json", {})
    );

    GeoJsonData.then(dataSourece => {
      if (!viewerRef.current || viewerRef.current.isDestroyed()) return;
      const entities = dataSourece.entities.values;
      entities.forEach(entity => {
        entity.polyline.material = new PolylineTrailLinkMaterialProperty(
          Cesium.Color.fromBytes(255, 0, 0).withAlpha(0.8),
          3000
        );
      });
    });

    GeoJsonData.then(() => {
      if (!viewerRef.current || viewerRef.current.isDestroyed()) return;
      viewerRef.current.zoomTo(GeoJsonData);
    });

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

export default FlowingLine;