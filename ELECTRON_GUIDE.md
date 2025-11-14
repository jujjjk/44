# Electron 桌面应用指南

## 🖥️ 为什么使用 Electron

老人端采用 **Electron** 桌面应用，而不是浏览器：

### 优势
1. **专用环境** - 避免浏览器地址栏、书签栏等干扰元素
2. **全屏沉浸** - 可设置无边框窗口，真正的全屏体验
3. **系统集成** - 可调用系统摄像头、麦克风、通知等
4. **离线运行** - 不依赖网络连接即可使用基础功能
5. **Kiosk 模式** - 可锁定应用，防止老人误操作
6. **开机自启** - 设备启动即进入应用
7. **硬件控制** - 可接入外置设备（如智能音箱、传感器）

---

## 📦 项目结构

```
KinEcho/
├── electron/              # Electron 主进程
│   ├── main.js           # 主进程入口
│   └── preload.js        # 预加载脚本（安全桥接）
├── src/
│   ├── elderly/          # 老人端（渲染进程）
│   └── family/           # 家属端（H5）
├── dist/
│   ├── elderly/          # 老人端构建产物
│   └── family/           # 家属端构建产物
└── dist-electron/        # Electron 打包产物
```

---

## 🚀 开发运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动老人端（Electron）

```bash
npm run dev:elderly
```

这个命令会：
1. 启动 Vite 开发服务器（端口 3000）
2. 等待服务器就绪
3. 启动 Electron 窗口加载应用

### 3. 启动家属端（H5）

```bash
npm run dev:family
```

浏览器访问：http://localhost:3001/family.html

---

## 🔧 Electron 配置详解

### main.js（主进程）

```javascript
const { app, BrowserWindow } = require('electron');

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 600,
    height: 1067,        // 9:16 竖屏比例
    frame: false,        // 无边框（沉浸式）
    resizable: true,     // 可调整大小
    backgroundColor: '#f9fafb',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // 开发环境：加载 Vite 服务器
  mainWindow.loadURL('http://localhost:3000/elderly.html');

  // 生产环境：加载本地文件
  // mainWindow.loadFile('dist/elderly/elderly.html');
}
```

### preload.js（预加载脚本）

安全地暴露 Electron API 给渲染进程：

```javascript
contextBridge.exposeInMainWorld('electronAPI', {
  // 语音识别
  startVoiceRecognition: () => ipcRenderer.send('voice-start'),

  // 数字人控制
  playAvatar: (text) => ipcRenderer.send('avatar-play', text),

  // 紧急呼叫
  emergencyCall: (type) => ipcRenderer.send('emergency-call', type),
});
```

---

## 📦 打包发布

### 1. 构建应用

```bash
npm run build:elderly
```

生成 `dist/elderly/` 目录。

### 2. 打包 Electron

```bash
npm run build:electron
```

会在 `dist-electron/` 目录生成：
- Windows：`.exe` 安装包
- macOS：`.dmg` 镜像
- Linux：`.AppImage` 文件

### 3. 打包配置

在 `package.json` 中：

```json
"build": {
  "appId": "com.kinecho.app",
  "productName": "KinEcho",
  "win": {
    "target": ["nsis"],       // Windows 安装程序
    "icon": "build/icon.ico"
  },
  "mac": {
    "target": ["dmg"],
    "icon": "build/icon.icns"
  }
}
```

---

## 🎯 窗口模式

### 标准窗口模式（当前）

```javascript
{
  width: 600,
  height: 1067,
  frame: false,      // 无边框
  resizable: true    // 可调整
}
```

适合开发和测试。

### Kiosk 模式（生产推荐）

在 `main.js` 中取消注释：

```javascript
app.on('ready', () => {
  mainWindow.setKiosk(true);
});
```

**特点：**
- 全屏锁定
- 无法退出（除非 Alt+F4 或特殊按键）
- 适合老人端专用设备

---

## 🔌 集成外部服务

### 1. 语音识别

```javascript
// 在渲染进程中调用
window.electronAPI.startVoiceRecognition();

window.electronAPI.onVoiceResult((event, text) => {
  console.log('识别结果:', text);
});
```

### 2. 数字人（xmovsdk）

```javascript
// 播放数字人
window.electronAPI.playAvatar('您好，该吃药了');
```

### 3. 紧急呼叫

```javascript
// 拨打家人电话
window.electronAPI.emergencyCall('family');

// 拨打 120
window.electronAPI.emergencyCall('120');
```

---

## 🛡️ 安全性

### Context Isolation（上下文隔离）

```javascript
webPreferences: {
  nodeIntegration: false,      // 禁止直接访问 Node.js
  contextIsolation: true,      // 隔离上下文
  preload: 'preload.js'        // 通过预加载脚本暴露 API
}
```

### 安全通信流程

```
渲染进程 (React)
    ↓
contextBridge (preload.js)
    ↓
ipcRenderer
    ↓
主进程 (main.js)
    ↓
Node.js / 系统 API
```

---

## 🎨 UI 适配

### 无边框窗口控制

由于 `frame: false`，需要自定义标题栏控制：

```tsx
// 在 React 组件中
<div className="title-bar">
  <button onClick={() => window.electronAPI.minimize()}>最小化</button>
  <button onClick={() => window.electronAPI.close()}>关闭</button>
</div>
```

### 拖拽区域

```css
.title-bar {
  -webkit-app-region: drag;  /* 可拖拽 */
}

.title-bar button {
  -webkit-app-region: no-drag; /* 按钮不可拖拽 */
}
```

---

## 📱 平台差异

### Windows

```javascript
// 设置任务栏图标
mainWindow.setIcon(path.join(__dirname, 'icon.ico'));

// 隐藏菜单栏
mainWindow.setMenu(null);
```

### macOS

```javascript
// macOS dock 图标
app.dock.setIcon(path.join(__dirname, 'icon.icns'));

// 点击 dock 图标重新打开窗口
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
```

### Linux

```javascript
// Linux 设置图标
mainWindow.setIcon(path.join(__dirname, 'icon.png'));
```

---

## 🚀 部署建议

### 开发设备

1. 安装 Node.js
2. 克隆仓库
3. `npm install`
4. `npm run dev:elderly`

### 生产设备（老人家中）

1. 下载 `.exe`/`.dmg`/`.AppImage`
2. 双击安装
3. 首次启动配置网络
4. （可选）设置开机自启

### 开机自启（Windows）

```javascript
// 在 main.js 中添加
const { app } = require('electron');

app.setLoginItemSettings({
  openAtLogin: true,
  path: app.getPath('exe')
});
```

---

## 🔍 调试技巧

### 打开开发者工具

```javascript
// main.js 中
if (process.env.NODE_ENV === 'development') {
  mainWindow.webContents.openDevTools();
}
```

### 查看主进程日志

```bash
# Windows
set DEBUG=* && npm run dev:elderly

# macOS/Linux
DEBUG=* npm run dev:elderly
```

### 远程调试

```javascript
mainWindow.webContents.debugger.attach('1.3');
```

---

## 📊 性能优化

### 1. 预加载资源

```javascript
app.on('ready', () => {
  // 预加载数字人资源
  preloadAvatarAssets();
  createWindow();
});
```

### 2. 硬件加速

```javascript
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
```

### 3. 内存管理

```javascript
// 定期清理内存
setInterval(() => {
  if (global.gc) {
    global.gc();
  }
}, 60000);
```

---

## 🆚 对比：Electron vs 浏览器

| 特性 | Electron | 浏览器 |
|------|----------|--------|
| 全屏沉浸 | ✅ 真全屏 | ⚠️ F11 全屏有地址栏 |
| 系统集成 | ✅ 完全访问 | ❌ 受限 |
| 离线运行 | ✅ 完全支持 | ⚠️ 需要 Service Worker |
| Kiosk 模式 | ✅ 原生支持 | ❌ 不支持 |
| 安装部署 | ✅ 独立应用 | ⚠️ 需要浏览器 |
| 更新机制 | ✅ 自动更新 | ⚠️ 手动刷新 |

---

## 🎯 总结

使用 Electron 打造老人端桌面应用，提供：

- ✅ **专业体验** - 无干扰、全沉浸
- ✅ **系统集成** - 语音、摄像头、通知
- ✅ **安全可控** - Kiosk 模式、开机自启
- ✅ **离线可用** - 不依赖网络
- ✅ **跨平台** - Windows/macOS/Linux

**家属端仍使用 H5**，通过手机浏览器访问，两者互补。

---

*更新时间：2025-11-13*
*版本：v2.0.0 - Electron Desktop*
