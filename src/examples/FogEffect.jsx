import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const FogEffect = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    const initViewer = async () => {
      Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
      
      viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
        animation: false,
        timeline: false,
        fullscreenButton: false,
      });

      const tileset = await Cesium.Cesium3DTileset.fromUrl('./倾斜摄影/大雁塔3DTiles/tileset.json');
      
      // 检查viewer是否已被销毁
      if (!viewerRef.current || viewerRef.current.isDestroyed()) {
        return;
      }

      viewerRef.current.scene.primitives.add(tileset);
      await viewerRef.current.zoomTo(tileset);

      // 再次检查viewer是否已被销毁
      if (!viewerRef.current || viewerRef.current.isDestroyed()) {
        return;
      }

    const fragmentShaderSource = `
      float getDistance(sampler2D depthTexture, vec2 texCoords) 
      { 
          float depth = czm_unpackDepth(texture(depthTexture, texCoords)); 
          if (depth == 0.0) { 
              return czm_infinity; 
          } 
          vec4 eyeCoordinate = czm_windowToEyeCoordinates(gl_FragCoord.xy, depth); 
          return -eyeCoordinate.z / eyeCoordinate.w; 
      } 
      float interpolateByDistance(vec4 nearFarScalar, float distance) 
      { 
          float startDistance = nearFarScalar.x; 
          float startValue = nearFarScalar.y; 
          float endDistance = nearFarScalar.z; 
          float endValue = nearFarScalar.w; 
          float t = clamp((distance - startDistance) / (endDistance - startDistance), 0.0, 1.0); 
          return mix(startValue, endValue, t); 
      } 
      vec4 alphaBlend(vec4 sourceColor, vec4 destinationColor) 
      { 
          return sourceColor * vec4(sourceColor.aaa, 1.0) + destinationColor * (1.0 - sourceColor.a); 
      } 

      uniform sampler2D colorTexture;
      uniform sampler2D depthTexture;
      in vec2 v_textureCoordinates;
      out vec4 fragColor;

      uniform vec4 fogByDistance;
      uniform vec4 fogColor;
      void main(void) 
      { 
          float distance = getDistance(depthTexture, v_textureCoordinates); 
          vec4 sceneColor = texture(colorTexture, v_textureCoordinates); 
          float blendAmount = interpolateByDistance(fogByDistance, distance); 
          vec4 finalFogColor = vec4(fogColor.rgb, fogColor.a * blendAmount); 
          fragColor = alphaBlend(finalFogColor, sceneColor); 
      }`;

      const postProcessStage = new Cesium.PostProcessStage({
        fragmentShader: fragmentShaderSource,
        uniforms: {
          fogByDistance: new Cesium.Cartesian4(0, 0, 600, 1.0),
          fogColor: Cesium.Color.WHITE,
        },
      });

      viewerRef.current.scene.postProcessStages.add(postProcessStage);
    };

    initViewer();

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

export default FogEffect;
