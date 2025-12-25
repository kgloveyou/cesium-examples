import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import './CesiumExample.css';

const CarMovement = () => {
  const viewerRef = useRef(null);
  const cesiumContainerRef = useRef(null);

  useEffect(() => {
    Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
    
    viewerRef.current = new Cesium.Viewer(cesiumContainerRef.current, {
      timeline: true,
      animation: true,
    });

    const viewer = viewerRef.current;

    const tileset = viewer.scene.primitives.add(
      new Cesium.Cesium3DTileset({
        url: './倾斜摄影/大雁塔3DTiles/tileset.json'
      })
    );
    viewer.zoomTo(tileset);

    const czml = [
      {
        "id": "document",
        "version": "1.0",
        "clock": {
          "interval": "2022-04-14T15:18:00Z/2022-04-14T15:18:15Z",
          "currentTime": "2022-04-14T15:18:00Z",
        }
      },
      {
        "id": "CesiumMilkTruck",
        "model": {
          "gltf": "./RasterImage/CZML/CesiumMilkTruck/CesiumMilkTruck.glb"
        },
        "position": {
          "cartesian": [
            "2022-04-14T15:18:00Z",
            -1715306.5175099864, 4993455.496718319, 3566986.1689425386,
            "2022-04-14T15:18:12Z",
            -1715529.0193483282, 4993383.694752825, 3566984.256377016,
            "2022-04-14T15:18:15Z",
            -1715541.2997855775, 4993376.825711799, 3566988.324779788
          ]
        },
      },
      {
        "id": "Polyline",
        "polyline": {
          "positions": {
            "cartesian": [
              -1715306.5175099864, 4993455.496718319, 3566986.1689425386,
              -1715529.0193483282, 4993383.694752825, 3566984.256377016,
              -1715541.2997855775, 4993376.825711799, 3566988.324779788
            ]
          },
          "material": {
            "polylineOutline": {
              "color": {
                "rgba": [125, 255, 128, 255]
              },
              "outlineWidth": 0
            }
          },
          "width": 5,
          "clampToGround": true
        }
      }
    ];

    let entity;
    let positionProperty;

    const dataSourcePromise = Cesium.CzmlDataSource.load(czml);

    viewer.dataSources.add(dataSourcePromise).then(function (dataSource) {
      entity = dataSource.entities.getById("CesiumMilkTruck");
      entity.orientation = new Cesium.VelocityOrientationProperty(entity.position);
      positionProperty = entity.position;
    });

    function start() {
      viewer.clock.shouldAnimate = true;
      viewer.scene.postRender.addEventListener(function () {
        const position = positionProperty.getValue(viewer.clock.currentTime);
        if (position) {
          entity.position = viewer.scene.clampToHeight(position, [entity]);
        }
      });
      viewer.zoomTo(entity);
    }

    tileset.initialTilesLoaded.addEventListener(start);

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

export default CarMovement;
