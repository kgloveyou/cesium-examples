# Cesium.js 示例集合

基于 pnpm + vite + react + cesium.js 构建的 Cesium 示例集合项目。

## 项目说明

本项目将（WebGIS之Cesium三维软件开发）原 HTML 示例仓库转换为现代化的 React 应用，每个原 HTML 页面对应一个独立的 React 组件示例。

## 技术栈

- **包管理器**: pnpm
- **构建工具**: Vite
- **框架**: React 18+
- **路由**: React Router DOM
- **地图引擎**: Cesium.js

## 项目结构

```
cesium-examples/
├── src/
│   ├── examples/          # 所有示例组件
│   │   ├── exampleList.js # 示例列表配置
│   │   ├── HelloWorld.jsx
│   │   ├── BingMap.jsx
│   │   └── ...           # 92+ 示例组件
│   ├── pages/
│   │   └── Home.jsx      # 首页示例列表
│   ├── App.jsx           # 路由配置
│   └── main.jsx          # 应用入口
├── vite.config.js        # Vite 配置
└── package.json
```

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:5173 查看示例列表。

### 构建生产版本

```bash
pnpm build
```

### 预览生产构建

```bash
pnpm preview
```

## 示例分类

- **快速入门** (1个示例)
- **数据加载** (19个示例): 影像加载、OGC服务、多种数据格式
- **事件汇总** (20个示例): 鼠标事件、键盘事件、场景渲染事件
- **场景绘制** (7个示例): Entity、Primitive、交互绘制
- **三维模型** (9个示例): 3D Tiles 操作、模型处理
- **材质特效** (11个示例): 粒子效果、材质渲染
- **工具应用** (24个示例): 测量、分析、特效工具

共计 **92 个** Cesium 示例。

## 开发说明

每个示例组件都遵循统一的模板结构：

```jsx
import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'
import './CesiumExample.css'

function ExampleComponent() {
  const cesiumContainer = useRef(null)
  const viewerRef = useRef(null)

  useEffect(() => {
    viewerRef.current = new Cesium.Viewer(cesiumContainer.current, {
      // viewer 配置
    })

    // 示例逻辑代码

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy()
      }
    }
  }, [])

  return <div ref={cesiumContainer} className="cesium-container" />
}

export default ExampleComponent
```

## 注意事项

- 确保已配置 Cesium Ion Access Token
- 部分示例需要加载外部数据文件（如 GeoJSON、3D Tiles 等）
- 开发时建议使用现代浏览器（Chrome、Edge、Firefox）
