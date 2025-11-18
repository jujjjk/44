const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  // 创建浏览器窗口 - 9:16 竖屏比例
  mainWindow = new BrowserWindow({
    width: 600,
    height: 1067,
    minWidth: 600,
    minHeight: 1067,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      // 允许音频自动播放（数字人语音输出必需）
      autoplayPolicy: 'no-user-gesture-required'
    },
    // 老人端专用配置
    frame: false, // 无边框窗口（全屏沉浸）
    fullscreen: false,
    resizable: true,
    backgroundColor: '#f9fafb',
    title: 'KinEcho - 亲情回声',
    // 开发环境下显示开发者工具
    ...(process.env.NODE_ENV === 'development' && {
      webPreferences: {
        ...this.webPreferences,
        devTools: true
      }
    })
  });

  // 加载应用
  if (process.env.NODE_ENV === 'development') {
    // 开发环境：加载 Vite 开发服务器
    mainWindow.loadURL('http://localhost:3000/elderly.html');
    // 自动打开开发者工具
    mainWindow.webContents.openDevTools();
  } else {
    // 生产环境：加载打包后的文件
    // 在打包后，__dirname 指向 resources/app.asar/electron
    // elderly.html 在 app.asar 根目录，需要向上一级
    const htmlPath = path.join(__dirname, '..', 'elderly.html');
    console.log('Loading file from:', htmlPath);
    mainWindow.loadFile(htmlPath);

    // 打开开发者工具以便调试
    mainWindow.webContents.openDevTools();
  }

  // 窗口关闭事件
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // 禁用菜单栏（老人端不需要）
  mainWindow.setMenu(null);
}

// 当 Electron 完成初始化时创建窗口
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    // 在 macOS 上，当点击 dock 图标且没有其他窗口打开时，重新创建窗口
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 当所有窗口关闭时退出应用（Windows & Linux）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 可选：添加 Kiosk 模式（老人端专用，防止误操作）
// 取消注释以下代码启用全屏 Kiosk 模式
// app.on('ready', () => {
//   mainWindow.setKiosk(true);
// });
