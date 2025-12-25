import HelloWorld from './HelloWorld'
import BingMap from './BingMap'
import TiandituMap from './TiandituMap'
import ArcGISMap from './ArcGISMap'
import GaodeMap from './GaodeMap'
import OSMMap from './OSMMap'
import MapBoxMap from './MapBoxMap'
import CZMLData from './CZMLData'
import SingleImage from './SingleImage'
import WMSService from './WMSService'
import WMTSService from './WMTSService'
import TMSService from './TMSService'
import GeoJsonData from './GeoJsonData'
import KMLData from './KMLData'
import TiffData from './TiffData'
import LASPointCloud from './LASPointCloud'
import OnlineTerrain from './OnlineTerrain'
import LocalTerrain from './LocalTerrain'
import TiltedPhotography from './TiltedPhotography'
import GLTFData from './GLTFData'
import MouseLeftDown from './MouseLeftDown'
import MouseLeftUp from './MouseLeftUp'
import MouseLeftClick from './MouseLeftClick'
import MouseLeftDoubleClick from './MouseLeftDoubleClick'
import MouseRightDown from './MouseRightDown'
import MouseRightUp from './MouseRightUp'
import MouseRightClick from './MouseRightClick'
import MouseMove from './MouseMove'
import MouseMiddleDown from './MouseMiddleDown'
import MouseMiddleUp from './MouseMiddleUp'
import MouseMiddleClick from './MouseMiddleClick'
import MouseWheel from './MouseWheel'
import KeyboardShift from './KeyboardShift'
import KeyboardCtrl from './KeyboardCtrl'
import KeyboardAlt from './KeyboardAlt'
import CameraEvent from './CameraEvent'
import PreUpdate from './PreUpdate'
import PostUpdate from './PostUpdate'
import PreRender from './PreRender'
import PostRender from './PostRender'
import CoordinateTransform from './CoordinateTransform'
import EntityDirect from './EntityDirect'
import EntityClampToGround from './EntityClampToGround'
import EntityManagement from './EntityManagement'
import PrimitiveDirect from './PrimitiveDirect'
import PrimitiveClampToGround from './PrimitiveClampToGround'
import PrimitiveManagement from './PrimitiveManagement'
import InteractiveDraw from './InteractiveDraw'
import TilesHeightAdjust from './TilesHeightAdjust'
import TilesRotateTranslate from './TilesRotateTranslate'
import TilesScale from './TilesScale'
import TilesMonomer from './TilesMonomer'
import TilesFeaturePick from './TilesFeaturePick'
import TilesFeatureStyle from './TilesFeatureStyle'
import ModelColoring from './ModelColoring'
import ModelFitting from './ModelFitting'
import CarMovement from './CarMovement'
import ParticleFlame from './ParticleFlame'
import ParticleWeather from './ParticleWeather'
import VideoMaterial from './VideoMaterial'
import ResolutionScale from './ResolutionScale'
import CloudEffect from './CloudEffect'
import FogEffect from './FogEffect'
import DynamicWater from './DynamicWater'
import RadarScan from './RadarScan'
import FlowingLine from './FlowingLine'
import ElectronicFence from './ElectronicFence'
import ParticleFirework from './ParticleFirework'
import VideoProjection from './VideoProjection'
import SunlightAnalysis from './SunlightAnalysis'
import FloodAnalysis from './FloodAnalysis'
import VisibilityAnalysis from './VisibilityAnalysis'
import ViewshedAnalysis from './ViewshedAnalysis'
import BufferAnalysis from './BufferAnalysis'
import DynamicBufferAnalysis from './DynamicBufferAnalysis'
import TerrainExcavation from './TerrainExcavation'
import PointClustering from './PointClustering'
import UndergroundMode from './UndergroundMode'
import ContourAnalysis from './ContourAnalysis'
import Screenshot from './Screenshot'
import SlopeAspectAnalysis from './SlopeAspectAnalysis'
import CutFillCalculation from './CutFillCalculation'
import SwipeComparison from './SwipeComparison'
import MaskLayer from './MaskLayer'
import EagleEyeView from './EagleEyeView'
import CompassScale from './CompassScale'
import CoordinateMeasure from './CoordinateMeasure'
import DistanceMeasure from './DistanceMeasure'
import AreaMeasure from './AreaMeasure'
import Heatmap from './Heatmap'
import CrossSection from './CrossSection'
import IndoorScene from './IndoorScene'

export const examples = [
  { path: '/hello-world', name: '快速入门_HelloWorld', category: '快速入门', component: HelloWorld },
  { path: '/bing-map', name: '影像加载_Bing地图', category: '数据加载', component: BingMap },
  { path: '/tianditu-map', name: '影像加载_天地图', category: '数据加载', component: TiandituMap },
  { path: '/arcgis-map', name: '影像加载_ArcGIS在线影像', category: '数据加载', component: ArcGISMap },
  { path: '/gaode-map', name: '影像加载_高德地图', category: '数据加载', component: GaodeMap },
  { path: '/osm-map', name: '影像加载_OSM影像', category: '数据加载', component: OSMMap },
  { path: '/mapbox-map', name: '影像加载_MapBox影像', category: '数据加载', component: MapBoxMap },
  { path: '/czml-data', name: 'CZML数据加载', category: '数据加载', component: CZMLData },
  { path: '/single-image', name: '单张图片加载', category: '数据加载', component: SingleImage },
  { path: '/wms-service', name: 'OGC地图服务_WMS', category: '数据加载', component: WMSService },
  { path: '/wmts-service', name: 'OGC地图服务_WMTS', category: '数据加载', component: WMTSService },
  { path: '/tms-service', name: 'OGC地图服务_TMS', category: '数据加载', component: TMSService },
  { path: '/geojson-data', name: 'GeoJson格式加载', category: '数据加载', component: GeoJsonData },
  { path: '/kml-data', name: 'kml格式加载', category: '数据加载', component: KMLData },
  { path: '/tiff-data', name: 'tiff格式加载', category: '数据加载', component: TiffData },
  { path: '/las-point-cloud', name: 'las点云数据加载', category: '数据加载', component: LASPointCloud },
  { path: '/online-terrain', name: '在线地形数据加载', category: '数据加载', component: OnlineTerrain },
  { path: '/local-terrain', name: '本地地形数据加载', category: '数据加载', component: LocalTerrain },
  { path: '/tilted-photography', name: '倾斜摄影数据加载', category: '数据加载', component: TiltedPhotography },
  { path: '/gltf-data', name: 'glTF数据加载', category: '数据加载', component: GLTFData },
  { path: '/mouse-left-down', name: '鼠标左键按下事件', category: '事件汇总', component: MouseLeftDown },
  { path: '/mouse-left-up', name: '鼠标左键弹起事件', category: '事件汇总', component: MouseLeftUp },
  { path: '/mouse-left-click', name: '鼠标左键点击事件', category: '事件汇总', component: MouseLeftClick },
  { path: '/mouse-left-double-click', name: '鼠标左键双击事件', category: '事件汇总', component: MouseLeftDoubleClick },
  { path: '/mouse-right-down', name: '鼠标右键按下事件', category: '事件汇总', component: MouseRightDown },
  { path: '/mouse-right-up', name: '鼠标右键弹起事件', category: '事件汇总', component: MouseRightUp },
  { path: '/mouse-right-click', name: '鼠标右键点击事件', category: '事件汇总', component: MouseRightClick },
  { path: '/mouse-move', name: '鼠标移动事件', category: '事件汇总', component: MouseMove },
  { path: '/mouse-middle-down', name: '鼠标中键按下事件', category: '事件汇总', component: MouseMiddleDown },
  { path: '/mouse-middle-up', name: '鼠标中键弹起事件', category: '事件汇总', component: MouseMiddleUp },
  { path: '/mouse-middle-click', name: '鼠标中键点击事件', category: '事件汇总', component: MouseMiddleClick },
  { path: '/mouse-wheel', name: '鼠标滚轮滚动事件', category: '事件汇总', component: MouseWheel },
  { path: '/keyboard-shift', name: '键盘事件_shift', category: '事件汇总', component: KeyboardShift },
  { path: '/keyboard-ctrl', name: '键盘事件_ctrl', category: '事件汇总', component: KeyboardCtrl },
  { path: '/keyboard-alt', name: '键盘事件_alt', category: '事件汇总', component: KeyboardAlt },
  { path: '/camera-event', name: '相机事件_修改默认操作', category: '事件汇总', component: CameraEvent },
  { path: '/pre-update', name: '场景渲染事件_preUpdate', category: '事件汇总', component: PreUpdate },
  { path: '/post-update', name: '场景渲染事件_postUpdate', category: '事件汇总', component: PostUpdate },
  { path: '/pre-render', name: '场景渲染事件_preRender', category: '事件汇总', component: PreRender },
  { path: '/post-render', name: '场景渲染事件_postRender', category: '事件汇总', component: PostRender },
  { path: '/coordinate-transform', name: '坐标转换', category: '场景绘制', component: CoordinateTransform },
  { path: '/entity-direct', name: 'Entity方式直接绘制实体', category: '场景绘制', component: EntityDirect },
  { path: '/entity-clamp-to-ground', name: 'Entity绘制贴地', category: '场景绘制', component: EntityClampToGround },
  { path: '/entity-management', name: 'Entity管理', category: '场景绘制', component: EntityManagement },
  { path: '/primitive-direct', name: 'Primitive方式直接绘制图形', category: '场景绘制', component: PrimitiveDirect },
  { path: '/primitive-clamp-to-ground', name: 'Primitive绘制贴地', category: '场景绘制', component: PrimitiveClampToGround },
  { path: '/primitive-management', name: 'Primitive管理', category: '场景绘制', component: PrimitiveManagement },
  { path: '/interactive-draw', name: '交互绘制', category: '场景绘制', component: InteractiveDraw },
  { path: '/tiles-height-adjust', name: '3D Tiles模型高度调整', category: '三维模型', component: TilesHeightAdjust },
  { path: '/tiles-rotate-translate', name: '3D Tiles模型旋转平移', category: '三维模型', component: TilesRotateTranslate },
  { path: '/tiles-scale', name: '3D Tiles模型缩放', category: '三维模型', component: TilesScale },
  { path: '/tiles-monomer', name: '3D Tiles模型单体化', category: '三维模型', component: TilesMonomer },
  { path: '/tiles-feature-pick', name: '3D Tiles要素拾取', category: '三维模型', component: TilesFeaturePick },
  { path: '/tiles-feature-style', name: '3D Tiles要素风格', category: '三维模型', component: TilesFeatureStyle },
  { path: '/model-coloring', name: '模型着色', category: '三维模型', component: ModelColoring },
  { path: '/model-fitting', name: '贴合3D模型', category: '三维模型', component: ModelFitting },
  { path: '/car-movement', name: '小车移动（贴3DTiles）', category: '三维模型', component: CarMovement },
  { path: '/particle-flame', name: '粒子火焰', category: '材质特效', component: ParticleFlame },
  { path: '/particle-weather', name: '粒子天气', category: '材质特效', component: ParticleWeather },
  { path: '/video-material', name: '视频材质', category: '材质特效', component: VideoMaterial },
  { path: '/resolution-scale', name: '分辨率尺度', category: '材质特效', component: ResolutionScale },
  { path: '/cloud-effect', name: '云', category: '材质特效', component: CloudEffect },
  { path: '/fog-effect', name: '雾效果', category: '材质特效', component: FogEffect },
  { path: '/dynamic-water', name: '动态水面', category: '材质特效', component: DynamicWater },
  { path: '/radar-scan', name: '雷达扫描', category: '材质特效', component: RadarScan },
  { path: '/flowing-line', name: '流动线', category: '材质特效', component: FlowingLine },
  { path: '/electronic-fence', name: '电子围栏', category: '材质特效', component: ElectronicFence },
  { path: '/particle-firework', name: '粒子烟花', category: '材质特效', component: ParticleFirework },
  { path: '/video-projection', name: '视频投影', category: '工具应用', component: VideoProjection },
  { path: '/sunlight-analysis', name: '日照分析', category: '工具应用', component: SunlightAnalysis },
  { path: '/flood-analysis', name: '淹没分析', category: '工具应用', component: FloodAnalysis },
  { path: '/visibility-analysis', name: '通视分析', category: '工具应用', component: VisibilityAnalysis },
  { path: '/viewshed-analysis', name: '可视域分析', category: '工具应用', component: ViewshedAnalysis },
  { path: '/buffer-analysis', name: '缓冲区分析', category: '工具应用', component: BufferAnalysis },
  { path: '/dynamic-buffer-analysis', name: '动态缓冲区分析', category: '工具应用', component: DynamicBufferAnalysis },
  { path: '/terrain-excavation', name: '地形开挖', category: '工具应用', component: TerrainExcavation },
  { path: '/point-clustering', name: '点聚合', category: '工具应用', component: PointClustering },
  { path: '/underground-mode', name: '开启地下模式', category: '工具应用', component: UndergroundMode },
  { path: '/contour-analysis', name: '等高线分析', category: '工具应用', component: ContourAnalysis },
  { path: '/screenshot', name: '场景截图', category: '工具应用', component: Screenshot },
  { path: '/slope-aspect-analysis', name: '坡度坡向分析', category: '工具应用', component: SlopeAspectAnalysis },
  { path: '/cut-fill-calculation', name: '填挖方量计算', category: '工具应用', component: CutFillCalculation },
  { path: '/swipe-comparison', name: '卷帘对比', category: '工具应用', component: SwipeComparison },
  { path: '/mask-layer', name: '反选遮罩层', category: '工具应用', component: MaskLayer },
  { path: '/eagle-eye-view', name: '鹰眼视图', category: '工具应用', component: EagleEyeView },
  { path: '/compass-scale', name: '指南针与比例尺', category: '工具应用', component: CompassScale },
  { path: '/coordinate-measure', name: '坐标测量', category: '工具应用', component: CoordinateMeasure },
  { path: '/distance-measure', name: '空间距离测量', category: '工具应用', component: DistanceMeasure },
  { path: '/area-measure', name: '空间面积测量', category: '工具应用', component: AreaMeasure },
  { path: '/heatmap', name: '热力图', category: '工具应用', component: Heatmap },
  { path: '/cross-section', name: '剖面分析', category: '工具应用', component: CrossSection },
  { path: '/indoor-scene', name: '加载室内场景', category: '工具应用', component: IndoorScene },
]
