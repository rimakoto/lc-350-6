## 1. 架构设计

```mermaid
graph TD
    A["浏览器"] --> B["React 应用层"]
    B --> C["@react-three/fiber 渲染层"]
    C --> D["Three.js WebGL 引擎"]
    B --> E["UI 组件层"]
    E --> F["控制面板"]
    E --> G["场景切换"]
    C --> H["场景组件"]
    H --> I["旋转木马主体"]
    H --> J["木马群"]
    H --> K["灯光系统"]
    H --> L["环境背景"]
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript + Vite
- **3D引擎**：Three.js + @react-three/fiber + @react-three/drei + @react-three/postprocessing
- **样式方案**：TailwindCSS 3
- **状态管理**：Zustand

## 3. 核心目录结构

```
src/
├── components/
│   ├── Carousel/           # 旋转木马组件
│   │   ├── Carousel3D.tsx  # 主场景
│   │   ├── Platform.tsx    # 转盘
│   │   ├── Horse.tsx       # 木马
│   │   ├── Roof.tsx        # 顶棚
│   │   └── Lights.tsx      # 灯光
│   ├── UI/
│   │   ├── ControlPanel.tsx
│   │   └── SceneToggle.tsx
│   └── Scene.tsx           # 3D场景容器
├── hooks/
│   ├── useAnimation.ts     # 动画钩子
│   └── useControls.ts      # 控制逻辑
├── store/
│   └── useSceneStore.ts    # 场景状态
├── utils/
│   └── constants.ts        # 常量配置
├── App.tsx
└── main.tsx
```

## 4. 技术要点

### 4.1 动画实现

- 使用 `useFrame` 钩子实现每帧更新
- 转盘旋转：`rotation.y += speed * delta`
- 木马起伏：`position.y = baseY + amplitude * Math.sin(time * frequency + phase)`
- 灯光旋转：与转盘同步，添加呼吸效果

### 4.2 交互控制

- 使用 `OrbitControls` 实现相机控制
- 限制极角范围防止过度倾斜
- 开启阻尼效果，提升操作手感

### 4.3 日夜场景切换

- 切换环境光颜色和强度
- 切换背景色/天空盒
- 调整点光源颜色和强度
- 启用/禁用夜间粒子效果
