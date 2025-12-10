# Dashboard 组件扩展计划

## 📊 Phase 1: 更多图表组件 (优先级：高)

### 1.1 基础图表
- [x] BarChart (柱状图) - 已完成
- [x] LineChart (折线图) - 已完成
- [ ] **PieChart (饼图)**
  - 支持环形图模式
  - 支持数据标签显示
  - 支持图例位置配置
- [ ] **AreaChart (面积图)**
  - 支持堆叠模式
  - 支持渐变填充
- [ ] **ScatterChart (散点图)**
  - 支持气泡大小
  - 支持多系列数据

### 1.2 高级图表
- [ ] **GaugeChart (仪表盘)**
  - 用于显示百分比/进度
  - 支持自定义颜色范围
- [ ] **RadarChart (雷达图)**
  - 多维度数据对比
- [ ] **HeatmapChart (热力图)**
  - 适合矩阵数据展示
- [ ] **TreemapChart (矩形树图)**
  - 层级数据可视化

## 🧩 Phase 2: 基础UI组件 (优先级：高)

### 2.1 文本类组件
- [x] **Text (文本)** - 已完成
  - 支持富文本编辑
  - 支持对齐方式
  - 支持字体样式
- [ ] **Heading (标题)**
  - H1-H6 级别
  - 预设样式
- [ ] **Paragraph (段落)**
  - 多行文本
  - 行高、间距配置

### 2.2 容器类组件
- [x] **StatCard (统计卡片)** - 已完成
- [ ] **Card (通用卡片)**
  - 支持标题、内容、底部
  - 支持阴影、边框配置
- [ ] **Panel (面板)**
  - 可折叠
  - 带标题栏
- [ ] **Divider (分割线)**
  - 水平/垂直
  - 支持文字

### 2.3 数据展示组件
- [ ] **Table (表格)**
  - 支持排序
  - 支持分页
  - 支持筛选
- [ ] **List (列表)**
  - 有序/无序
  - 自定义项模板
- [ ] **Progress (进度条)**
  - 线性/环形
  - 百分比显示

### 2.4 交互组件
- [ ] **Button (按钮)**
  - 多种样式
  - 图标支持
- [ ] **Input (输入框)**
  - 文本/数字/日期
- [ ] **Select (下拉选择)**
  - 单选/多选
- [ ] **DatePicker (日期选择器)**
- [ ] **Tabs (标签页)**
  - 切换内容区域

### 2.5 媒体组件
- [ ] **Image (图片)**
  - 支持上传/URL
  - 裁剪、缩放
- [ ] **Video (视频)**
  - 播放器控制
- [ ] **Icon (图标)**
  - 图标库集成

## 🏗️ Phase 3: 布局组件 (优先级：中)

- [ ] **Container (容器)**
  - 响应式布局
- [ ] **Row/Column (行列布局)**
  - Grid 系统
- [ ] **Flex (弹性布局)**
  - 方向、对齐配置
- [ ] **Grid (网格布局)**
  - 自定义行列

## 🎨 Phase 4: 高级功能 (优先级：中)

### 4.1 数据绑定
- [ ] **数据源管理**
  - API 接口配置
  - 静态数据导入
  - 数据转换器
- [ ] **实时数据**
  - WebSocket 支持
  - 自动刷新

### 4.2 交互功能
- [ ] **事件系统**
  - 点击事件
  - 数据联动
  - 跳转链接
- [ ] **筛选器**
  - 全局筛选
  - 组件间联动

### 4.3 主题系统
- [ ] **预设主题**
  - 亮色/暗色
  - 自定义主题
- [ ] **全局样式**
  - 字体配置
  - 颜色方案

## 📝 实施步骤

### Step 1: 组件架构优化 (1-2天)
1. 创建组件注册系统
2. 统一组件接口规范
3. 建立组件配置 Schema

### Step 2: 实现核心图表组件 (3-5天)
1. PieChart (饼图)
2. AreaChart (面积图)
3. GaugeChart (仪表盘)
4. ScatterChart (散点图)

### Step 3: 实现基础UI组件 (3-5天)
1. Card (卡片)
2. Table (表格)
3. Progress (进度条)
4. Button (按钮)

### Step 4: 属性面板增强 (2-3天)
1. 组件特定属性动态渲染
2. 属性分组优化
3. 高级配置选项

### Step 5: 数据绑定系统 (5-7天)
1. 数据源管理器
2. 数据转换引擎
3. 实时数据支持

## 🎯 近期目标 (本周)

### 优先实现以下组件：
1. **PieChart (饼图)** - 最常用的图表类型
2. **Card (通用卡片)** - 基础容器组件
3. **Table (表格)** - 数据展示必备
4. **Progress (进度条)** - 简单且实用

## 📂 文件结构规划

```
src/
├── components/
│   ├── widgets/
│   │   ├── charts/
│   │   │   ├── BarChart.tsx
│   │   │   ├── LineChart.tsx
│   │   │   ├── PieChart.tsx      # 新增
│   │   │   ├── AreaChart.tsx     # 新增
│   │   │   ├── GaugeChart.tsx    # 新增
│   │   │   └── index.ts
│   │   ├── basic/
│   │   │   ├── Text.tsx
│   │   │   ├── Card.tsx          # 新增
│   │   │   ├── Button.tsx        # 新增
│   │   │   ├── Table.tsx         # 新增
│   │   │   └── index.ts
│   │   ├── layout/
│   │   │   ├── Container.tsx     # 新增
│   │   │   ├── Row.tsx           # 新增
│   │   │   └── index.ts
│   │   └── index.tsx
│   ├── PropertyPanel/
│   │   ├── tabs/
│   │   │   ├── StyleTab.tsx
│   │   │   ├── ChartTab.tsx
│   │   │   ├── DataTab.tsx       # 新增
│   │   │   └── CodeTab.tsx       # 新增
│   │   └── index.tsx
│   └── ComponentLibrary/
│       └── index.tsx
├── types/
│   ├── components.ts
│   └── index.ts
└── utils/
    ├── componentRegistry.ts      # 新增
    └── dataTransform.ts          # 新增
```

## 🔧 技术栈

### 图表库
- **ECharts** - 已使用，功能强大
- 考虑添加：**Recharts** (React 原生)

### UI组件库
- **Ant Design** - 已使用
- 自定义组件基于 Ant Design 扩展

### 数据处理
- **lodash** - 数据转换
- **axios** - API 请求
- **socket.io-client** - 实时数据

## 📊 组件配置 Schema 示例

```typescript
interface ComponentConfig {
  id: string;
  type: ComponentType;
  title: string;
  layout: Layout;
  props: {
    // 通用样式
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
    borderRadius?: number;
    padding?: number;
    
    // 组件特定
    [key: string]: any;
  };
  data?: {
    source: 'static' | 'api' | 'realtime';
    config: any;
  };
  events?: {
    onClick?: string;
    onDataChange?: string;
  };
}
```

## ✅ 验收标准

每个新组件需要满足：
1. ✅ 支持所有通用样式属性
2. ✅ 在属性面板中有专属配置
3. ✅ 响应式设计，适配不同尺寸
4. ✅ 支持拖拽和调整大小
5. ✅ 有默认配置和示例数据
6. ✅ 代码注释完整
7. ✅ 性能优化（使用 React.memo）

## 🚀 开始实施

建议从以下组件开始：
1. **PieChart** - 扩展图表类型
2. **Card** - 基础容器
3. **Table** - 数据展示
4. **Progress** - 状态指示

是否开始实施第一个组件（PieChart）？
