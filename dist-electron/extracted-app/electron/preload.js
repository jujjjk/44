const { contextBridge, ipcRenderer } = require('electron');

// 向渲染进程暴露安全的 API
contextBridge.exposeInMainWorld('electronAPI', {
  // 窗口控制
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close'),

  // 获取系统信息
  platform: process.platform,

  // 语音相关（预留接口）
  startVoiceRecognition: () => ipcRenderer.send('voice-start'),
  stopVoiceRecognition: () => ipcRenderer.send('voice-stop'),
  onVoiceResult: (callback) => ipcRenderer.on('voice-result', callback),

  // 数字人相关（预留接口）
  playAvatar: (text) => ipcRenderer.send('avatar-play', text),
  stopAvatar: () => ipcRenderer.send('avatar-stop'),

  // 紧急呼叫（预留接口）
  emergencyCall: (type) => ipcRenderer.send('emergency-call', type),
});
