# KinEcho 项目结构说明

## 完整目录树

\`\`\`
KinEcho/
│
├── 📄 配置文件
│   ├── package.json              # 项目依赖和脚本
│   ├── tsconfig.json             # TypeScript 配置
│   ├── tsconfig.node.json        # Node 环境 TS 配置
│   ├── tailwind.config.js        # Tailwind CSS 配置
│   ├── postcss.config.js         # PostCSS 配置
│   ├── vite.config.elderly.ts    # 老人端构建配置
│   ├── vite.config.family.ts     # 家属端构建配置
│   └── .gitignore                # Git 忽略文件
│
├── 📄 HTML 入口
│   ├── elderly.html              # 老人端入口
│   └── family.html               # 家属端入口
│
├── 📁 src/                       # 源代码目录
│   │
│   ├── index.css                 # 全局样式（Tailwind + 自定义）
│   │
│   ├── 📁 elderly/               # 老人端应用
│   │   │
│   │   ├── main.tsx              # 老人端入口文件
│   │   │
│   │   ├── 📁 pages/
│   │   │   └── HomePage.tsx      # 主页（包含所有交互）
│   │   │
│   │   └── 📁 components/
│   │       ├── AvatarStage.tsx       # 数字人画面组件
│   │       ├── MacroButtons.tsx      # 四宫格按钮组件
│   │       ├── MedicationCard.tsx    # 用药提醒卡组件
│   │       ├── MoodBoard.tsx         # 心情选择组件
│   │       ├── MemoryPlayer.tsx      # 回忆播放器组件
│   │       └── EmergencySheet.tsx    # 紧急求助组件
│   │
│   └── 📁 family/                # 家属端应用
│       │
│       ├── main.tsx              # 家属端入口（含导航）
│       │
│       ├── 📁 pages/
│       │   ├── Dashboard.tsx         # 今天概览页
│       │   ├── MediaLibrary.tsx      # 媒体库页
│       │   ├── MedicationPlan.tsx    # 用药计划页
│       │   └── AlertsAndCare.tsx     # 告警与关怀页
│       │
│       └── 📁 components/
│           ├── MetricCard.tsx        # 指标卡片组件
│           └── TrendChart.tsx        # 趋势图表组件
│
├── 📄 文档
│   ├── README.md                 # 项目主文档
│   ├── DEMO.md                   # 演示指南
│   ├── START.md                  # 快速启动
│   ├── PROJECT_SUMMARY.md        # 项目总结
│   ├── STRUCTURE.md              # 本文件
│   ├── 老人管家.md               # 产品设计文档
│   └── 老人管家设计.md           # UI 设计文档
│
└── 📁 构建输出（运行后生成）
    ├── node_modules/             # 依赖包
    └── dist/                     # 生产构建
        ├── elderly/              # 老人端构建
        └── family/               # 家属端构建
\`\`\`

---

## 文件说明

### 配置文件

#### package.json
- **作用**：定义项目依赖和脚本命令
- **关键脚本**：
  - `npm run dev:elderly` - 启动老人端开发服务器
  - `npm run dev:family` - 启动家属端开发服务器
  - `npm run build:elderly` - 构建老人端生产版本
  - `npm run build:family` - 构建家属端生产版本

#### tsconfig.json
- **作用**：TypeScript 编译配置
- **关键配置**：
  - 严格模式启用
  - 路径别名 `@/*` → `./src/*`
  - JSX 支持（react-jsx）

#### tailwind.config.js
- **作用**：Tailwind CSS 自定义配置
- **关键配置**：
  - 温和蓝青色主色系
  - 警示色三级（黄/橙/红）
  - 老人端专用字体大小
  - 触控友好尺寸常量

#### vite.config.*.ts
- **作用**：Vite 构建工具配置
- **区别**：
  - `elderly` - 端口 3000，入口 elderly.html
  - `family` - 端口 3001，入口 family.html

---

### 源代码结构

#### index.css
全局样式文件，包含：
- Tailwind 基础层、组件层、工具层
- 老人端专用样式类（`.elderly-mode`）
- 大按钮样式（`.btn-elderly`）
- 卡片样式（`.card`, `.card-elderly`）
- 无障碍焦点环
- 动画定义（淡入、呼吸）

---

### 老人端（elderly/）

#### main.tsx
- **作用**：应用入口
- **功能**：渲染 HomePage 到 DOM

#### HomePage.tsx
- **作用**：老人端主页面
- **包含**：
  - 顶部状态栏
  - 数字人画面区
  - 底部按钮区
  - 所有卡片叠加层管理
  - 调试按钮（演示用）

#### 组件详解

| 组件 | 文件 | 功能 | Props |
|------|------|------|-------|
| 数字人画面 | AvatarStage.tsx | 承载 xmovsdk 流，呼吸动画 | isActive |
| 四宫格按钮 | MacroButtons.tsx | 说话/家人/不舒服/照片 | 4 个回调函数 |
| 用药提醒卡 | MedicationCard.tsx | 用药信息、倒计时、确认 | 药品信息、回调 |
| 心情选择 | MoodBoard.tsx | 四象限情绪选择 | onMoodSelect, onClose |
| 回忆播放器 | MemoryPlayer.tsx | 全屏/PIP 模式切换 | 媒体信息、模式、回调 |
| 紧急求助 | EmergencySheet.tsx | 红色醒目界面 | 联系回调、关闭 |

---

### 家属端（family/）

#### main.tsx
- **作用**：应用入口 + 导航框架
- **功能**：
  - 侧边导航栏
  - 页面路由切换
  - 底部用户信息

#### 页面详解

| 页面 | 文件 | 功能 | 主要模块 |
|------|------|------|---------|
| 今天概览 | Dashboard.tsx | 聚合今日数据 | 指标卡、趋势图、播放列表 |
| 媒体库 | MediaLibrary.tsx | 上传与策略 | 网格、上传器、详情侧栏 |
| 用药计划 | MedicationPlan.tsx | 用药管理 | 表格、表单抽屉 |
| 告警关怀 | AlertsAndCare.tsx | 告警与消息 | 时间线、统计、编辑器 |

#### 组件详解

| 组件 | 文件 | 功能 | Props |
|------|------|------|-------|
| 指标卡片 | MetricCard.tsx | 展示单个指标 | 标题、值、图标、趋势 |
| 趋势图表 | TrendChart.tsx | 折线图展示 | 数据、配色 |

---

## 数据流设计

### 老人端数据流

\`\`\`
用户操作
   ↓
MacroButtons 触发事件
   ↓
HomePage 处理并更新状态
   ↓
显示对应卡片组件
   ↓
卡片组件触发回调
   ↓
[未来] 调用 Fay API
\`\`\`

### 家属端数据流

\`\`\`
页面加载
   ↓
[未来] 从 API 获取数据
   ↓
渲染列表/图表
   ↓
用户操作（上传/编辑/发送）
   ↓
组件内部状态更新（模拟）
   ↓
[未来] 提交到 API
\`\`\`

---

## 样式架构

### Tailwind 分层

1. **基础层（@layer base）**
   - 全局字体设置
   - 老人端模式样式
   - 大按钮基础样式
   - 无障碍焦点环

2. **组件层（@layer components）**
   - 卡片样式（`.card`, `.card-elderly`）
   - 告警级别样式（`.alert-*`）

3. **工具层（默认）**
   - Tailwind 原子类
   - 响应式工具类

### 自定义动画

- **fadeIn**：300ms 淡入
- **breathe**：2s 循环呼吸

---

## 组件复用关系

\`\`\`
HomePage (老人端)
├── AvatarStage         # 独立
├── MacroButtons        # 独立
├── MedicationCard      # 可复用（家属端预览）
├── MoodBoard           # 独立
├── MemoryPlayer        # 可复用（家属端预览）
└── EmergencySheet      # 独立

FamilyApp (家属端)
├── MetricCard          # 高度复用（Dashboard 多次使用）
├── TrendChart          # 高度复用（Dashboard 多次使用）
├── Dashboard           # 独立页面
├── MediaLibrary        # 独立页面
├── MedicationPlan      # 独立页面
└── AlertsAndCare       # 独立页面
\`\`\`

---

## 构建产物

### 开发模式
- 热更新（HMR）
- Source Map
- 端口：3000（老人端）、3001（家属端）

### 生产模式
- 代码压缩（Minify）
- Tree Shaking
- 代码分割（Code Splitting）
- 输出目录：
  - `dist/elderly/` - 老人端
  - `dist/family/` - 家属端

---

## 依赖关系图

\`\`\`
KinEcho
│
├── React 18              # UI 框架
├── ReactDOM 18           # DOM 渲染
├── TypeScript 5          # 类型系统
│
├── 样式
│   ├── Tailwind CSS 3    # 原子化 CSS
│   ├── PostCSS 8         # CSS 处理
│   └── Autoprefixer 10   # 浏览器前缀
│
├── 图标与图表
│   ├── Lucide React      # 图标库
│   └── Recharts 2        # 图表库
│
├── 构建工具
│   └── Vite 5            # 构建与开发服务器
│
└── 类型定义
    ├── @types/react
    └── @types/react-dom
\`\`\`

---

## 代码规范

### 命名约定
- **组件**：PascalCase（如 `MedicationCard`）
- **文件**：与组件同名（如 `MedicationCard.tsx`）
- **Props 接口**：组件名 + Props（如 `MedicationCardProps`）
- **常量**：UPPER_SNAKE_CASE
- **函数**：camelCase（如 `handleMicClick`）

### 文件组织
- 每个组件一个文件
- Props 接口定义在组件文件顶部
- 导出使用 named export（如 `export const MedicationCard`）

### 注释规范
- 每个组件顶部有 JSDoc 注释说明功能
- 复杂逻辑添加行内注释
- Props 接口字段有说明

---

## 扩展指南

### 添加新组件（老人端）

1. 在 `src/elderly/components/` 创建 `NewComponent.tsx`
2. 定义 Props 接口
3. 实现组件逻辑
4. 在 `HomePage.tsx` 中引入和使用

### 添加新页面（家属端）

1. 在 `src/family/pages/` 创建 `NewPage.tsx`
2. 实现页面逻辑
3. 在 `main.tsx` 中添加导航项
4. 在 `renderPage()` 中添加路由

### 修改配色

编辑 `tailwind.config.js`：
\`\`\`javascript
theme: {
  extend: {
    colors: {
      primary: { ... },  // 主色
      warning: { ... },  // 警示色
    }
  }
}
\`\`\`

### 添加新字体大小

编辑 `tailwind.config.js`：
\`\`\`javascript
fontSize: {
  'elderly-3xl': '48px',
}
\`\`\`

---

## 性能优化建议

1. **懒加载**：使用 React.lazy() 加载大组件
2. **图片优化**：使用 WebP 格式，添加懒加载
3. **代码分割**：按路由分割代码
4. **Memo**：对复杂组件使用 React.memo()
5. **虚拟滚动**：长列表使用 react-window

---

## 可访问性检查清单

- [x] 所有按钮有 `aria-label`
- [x] 表单输入有 `<label>`
- [x] 焦点环清晰可见
- [x] 对比度符合 WCAG AA+
- [x] 支持键盘导航
- [x] 语义化 HTML 标签
- [ ] 屏幕朗读器测试（建议）

---

## 浏览器兼容性

| 浏览器 | 版本 | 支持 |
|--------|------|------|
| Chrome | 90+ | ✅ |
| Edge | 90+ | ✅ |
| Firefox | 88+ | ✅ |
| Safari | 14+ | ✅ |
| IE | 任何 | ❌ |

---

*本文档动态更新，最后更新：2025-11-13*
