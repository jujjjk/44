# KinEcho（亲情回声）

> "Bring family moments to life." / "把家人的声音带到眼前。"

智能老人陪伴系统 - 完整静态 UI 实现

## 项目简介

KinEcho 是一个为老年人（含失能/失智）设计的智能陪伴系统，通过数字人提供日常关怀、情绪疏导、用药提醒与健康管理。家属可以上传回忆内容并在"合适的时机"播放，在风险场景下及时预警与转介。

## 使用场景

- **老人端**：**Electron 桌面应用**，在 **9:16 竖屏**上使用（如平板竖屏、竖屏显示器）
  - 专用桌面应用，无浏览器干扰
  - 全屏沉浸式体验，支持 Kiosk 模式
  - 优化为大按钮、大字体、2x2 网格布局
  - 适合老年人触摸操作
  - 窗口尺寸：600×1067 (9:16)
  - 可集成系统摄像头、麦克风、通知等

- **家属端**：在 **手机浏览器**上使用（移动优先 H5 应用）
  - 底部标签栏导航（类原生 App）
  - 单列布局，紧凑显示
  - 支持触摸交互（active 状态）

## 功能特性

### 老人端（9:16 竖屏优化）

- ✅ **数字人主页**：全屏数字人画面，呼吸式光效，大字大按钮
- ✅ **2×2 大按钮**：说话、联系家人、我不舒服、看照片（48px 图标）
- ✅ **用药提醒卡**：大字显示，倒计时，三种确认方式
- ✅ **情绪选择卡**：四象限心情选择（开心/平静/难过/焦虑）
- ✅ **回忆播放器**：支持 PIP 和全屏模式，喜欢/不喜欢反馈
- ✅ **紧急求助**：醒目的红色界面，联系家人/120
- ✅ **竖屏适配**：最大宽度 600px，自动居中

### 家属端（手机浏览器优化）

- ✅ **今天概览**：2×2 指标卡、情绪趋势、用药依从率、快捷操作
- ✅ **媒体库**：上传照片/视频、打标、配置触发策略（时段/心境/场合/冷却）
- ✅ **用药计划**：表格式管理，支持多时间点、宽限期、随餐要求
- ✅ **告警与关怀**：时间线视图、快捷关怀、发送祝福消息
- ✅ **底部导航**：5 个标签页，类原生 App 体验
- ✅ **单列布局**：移动优先，紧凑显示

## 设计规范

### 无障碍设计（WCAG AA+）

- **对比度**：文本对背景 ≥ 7:1，按钮文字 ≥ 4.5:1
- **触控尺寸**：最小 48×48dp，主要按钮 ≥ 64×64dp
- **字体大小**：老人端 ≥ 22px，标题 28-40px
- **行高**：1.6-1.8 倍，确保易读
- **焦点环**：明显的 4px 蓝色聚焦环
- **色彩**：温和蓝青色系，警示色三级（黄/橙/红）

### 交互原则

- **一句一事**：文案不超过 20 字
- **语音优先**：所有操作支持语音触发
- **二选一**：失智友好，避免复杂选择
- **大按钮**：易于老年人点击

## 技术栈

### 老人端（Electron 桌面应用）
- **框架**：React 18 + TypeScript
- **样式**：Tailwind CSS 3
- **图标**：Lucide React
- **桌面封装**：Electron 28
- **打包**：electron-builder
- **构建**：Vite 5

### 家属端（H5 Web 应用）
- **框架**：React 18 + TypeScript
- **样式**：Tailwind CSS 3
- **图表**：Recharts 2
- **图标**：Lucide React
- **构建**：Vite 5

### 通用工具
- **包管理**：npm/yarn
- **并发运行**：concurrently
- **服务等待**：wait-on

## 快速开始

### 安装依赖

\`\`\`bash
npm install
\`\`\`

### 开发模式

**运行老人端（Electron 桌面应用）：**

\`\`\`bash
npm run dev:elderly
\`\`\`

这个命令会：
1. 启动 Vite 开发服务器（端口 3000）
2. 等待服务器就绪
3. 启动 Electron 窗口加载应用

**运行家属端（H5 Web 应用，端口 3001）：**

\`\`\`bash
npm run dev:family
\`\`\`

浏览器访问：http://localhost:3001/family.html

### 构建生产版本

**构建老人端（Electron 应用）：**

\`\`\`bash
# 1. 构建 Web 资源
npm run build:elderly

# 2. 打包 Electron 应用
npm run build:electron
\`\`\`

生成文件位于 \`dist-electron/\` 目录：
- Windows: \`.exe\` 安装包
- macOS: \`.dmg\` 镜像
- Linux: \`.AppImage\` 文件

**构建家属端（H5 应用）：**

\`\`\`bash
npm run build:family
\`\`\`

生成文件位于 \`dist/family/\` 目录。

## 项目结构

\`\`\`
KinEcho/
├── electron/                 # Electron 主进程
│   ├── main.js              # 主进程入口
│   └── preload.js           # 预加载脚本（安全桥接）
│
├── src/
│   ├── elderly/              # 老人端（Electron 渲染进程）
│   │   ├── components/       # 组件
│   │   │   ├── AvatarStage.tsx         # 数字人画面
│   │   │   ├── MacroButtons.tsx        # 四宫格按钮
│   │   │   ├── MedicationCard.tsx      # 用药提醒卡
│   │   │   ├── MoodBoard.tsx           # 心情选择
│   │   │   ├── MemoryPlayer.tsx        # 回忆播放器
│   │   │   └── EmergencySheet.tsx      # 紧急求助
│   │   ├── pages/
│   │   │   └── HomePage.tsx            # 主页
│   │   └── main.tsx
│   │
│   ├── family/               # 家属端（H5）
│   │   ├── components/       # 组件
│   │   │   ├── MetricCard.tsx          # 指标卡片
│   │   │   └── TrendChart.tsx          # 趋势图表
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx           # 今天概览
│   │   │   ├── MediaLibrary.tsx        # 媒体库
│   │   │   ├── MedicationPlan.tsx      # 用药计划
│   │   │   └── AlertsAndCare.tsx       # 告警与关怀
│   │   └── main.tsx
│   │
│   └── index.css             # 全局样式
│
├── dist/
│   ├── elderly/              # 老人端构建产物
│   └── family/               # 家属端构建产物
│
├── dist-electron/            # Electron 打包产物
│
├── elderly.html              # 老人端入口
├── family.html               # 家属端入口
├── package.json
├── tailwind.config.js        # Tailwind 配置
├── vite.config.elderly.ts    # 老人端构建配置
├── vite.config.family.ts     # 家属端构建配置
└── README.md
\`\`\`

## 界面预览

### 老人端

1. **主页**：数字人全屏，四宫格大按钮
2. **用药提醒**：大字提示，宽限期倒计时
3. **心情选择**：四象限情绪卡片
4. **回忆播放**：全屏/PIP 切换，喜好反馈
5. **紧急求助**：红色醒目界面

### 家属端

1. **Dashboard**：关键指标、趋势图表、最近播放
2. **媒体库**：拖拽上传、标签管理、触发策略配置
3. **用药计划**：表格管理、时间点配置、宽限期设置
4. **告警与关怀**：时间线视图、消息编辑器、快捷短语

## 设计亮点

### 老人端

- **呼吸式光效**：数字人激活时的友好视觉反馈
- **倒计时提示**：用药宽限期可视化
- **四象限心情**：简单直观的情绪表达
- **PIP 模式**：不打断对话的媒体播放

### 家属端

- **一页看完今天**：Dashboard 聚合所有关键信息
- **三步上传流程**：上传 → 打标 → 策略
- **智能触发**：时段/心境/场合/冷却多维度配置
- **快捷短语**：常用祝福一键发送

## 后续集成

本项目为完整静态 UI，后续可集成：

1. **Fay 对话引擎**：接入 `/chat`、`/reminder.ack` 等 API
2. **xmovsdk 数字人**：替换 AvatarStage 组件中的占位符
3. **WebRTC**：实现家属端视频通话
4. **离线支持**：Service Worker + IndexedDB
5. **数据持久化**：接入后端 API（PostgreSQL + S3）

## 无障碍测试清单

- [x] 键盘导航支持
- [x] 焦点环清晰可见
- [x] 色彩对比度符合 WCAG AA+
- [x] 触控目标 ≥ 48dp
- [x] 文字大小适合老年人
- [x] 支持屏幕朗读器（语义化 HTML + ARIA）

## 许可证

MIT License

## Electron 桌面应用

老人端采用 Electron 桌面应用，而不是浏览器，具有以下优势：

### 优势
1. **专用环境** - 避免浏览器地址栏、书签栏等干扰元素
2. **全屏沉浸** - 可设置无边框窗口，真正的全屏体验
3. **系统集成** - 可调用系统摄像头、麦克风、通知等
4. **离线运行** - 不依赖网络连接即可使用基础功能
5. **Kiosk 模式** - 可锁定应用，防止老人误操作
6. **开机自启** - 设备启动即进入应用
7. **硬件控制** - 可接入外置设备（如智能音箱、传感器）

### 窗口配置
- 尺寸：600×1067 (9:16)
- 无边框：\`frame: false\`
- 可调整大小：\`resizable: true\`
- 背景色：\`#f9fafb\`
- 安全性：启用上下文隔离，通过 preload.js 暴露 API

### API 接口（预留）
通过 \`window.electronAPI\` 访问：
- \`startVoiceRecognition()\` - 启动语音识别
- \`playAvatar(text)\` - 播放数字人
- \`emergencyCall(type)\` - 紧急呼叫

详细文档请查看 [ELECTRON_GUIDE.md](./ELECTRON_GUIDE.md)

## 相关文档

- [Electron 桌面应用指南](./ELECTRON_GUIDE.md)
- [数字人全屏沉浸式设计](./FULLSCREEN_DESIGN.md)
- [数字人陪伴式设计](./AVATAR_COMPANION.md)
- [设计文档](./老人管家设计.md)
- [产品文档](./老人管家.md)

---

**KinEcho** - 让科技温暖每一位老人 ❤️
