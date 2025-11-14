# Electron 空白页面修复指南

## 问题描述
打开 KinEcho.exe 后显示空白页面。

## 原因
Electron 打包后，文件路径与开发环境不同，需要正确配置文件加载路径。

## 解决步骤

### 1. 关闭正在运行的 KinEcho.exe
- 右键点击任务栏，选择"任务管理器"
- 找到 KinEcho.exe 进程
- 结束进程

### 2. 重新打包应用

```bash
# 删除旧的打包文件
Remove-Item -Recurse -Force dist-electron\win-unpacked -ErrorAction SilentlyContinue

# 重新打包
npm run build:electron
```

### 3. 检查打包结果

打包成功后，应该看到以下文件结构：
```
dist-electron/
└── win-unpacked/
    ├── KinEcho.exe          # 主程序
    ├── resources/
    │   └── app.asar         # 打包的应用代码
    └── elderly.html         # 应该在根目录
    └── assets/              # 资源文件
```

### 4. 测试应用

```bash
# 直接运行
dist-electron\win-unpacked\KinEcho.exe
```

打开后会自动显示开发者工具（Console 标签），检查是否有错误信息。

## 常见错误及解决方案

### 错误 1: "Failed to load resource: net::ERR_FILE_NOT_FOUND"
**原因**: elderly.html 路径不正确

**解决方案**:
1. 检查 `electron/main.js` 第43行的路径
2. 确保 `package.json` 的 build.files 配置正确

### 错误 2: "Cannot find module"
**原因**: 依赖模块没有正确打包

**解决方案**:
```bash
# 清理并重新安装依赖
rm -rf node_modules
npm install
npm run build:electron
```

### 错误 3: 空白页面但无错误
**原因**: HTML 文件加载了但 JavaScript 没有执行

**解决方案**:
1. 检查 Console 是否有 JavaScript 错误
2. 检查 `elderly.html` 中的资源路径是否正确
3. 确保所有 assets 文件都被正确打包

## 当前配置说明

### electron/main.js
```javascript
// 生产环境加载方式
const htmlPath = path.join(__dirname, 'elderly.html');
mainWindow.loadFile(htmlPath);
```

### package.json
```json
"build": {
  "files": [
    "electron/**/*",
    {
      "from": "dist/elderly",
      "to": ".",
      "filter": ["**/*"]
    }
  ]
}
```

这个配置会将 `dist/elderly/` 目录的所有文件复制到应用根目录。

## 调试技巧

### 1. 查看开发者工具
应用会自动打开开发者工具，查看 Console 标签的错误信息。

### 2. 检查文件路径
在 Console 中输入：
```javascript
window.location.href
```
查看当前加载的 URL。

### 3. 检查打包文件
使用 asar 工具查看打包内容：
```bash
npm install -g asar
cd dist-electron/win-unpacked/resources
asar extract app.asar temp
ls temp
```

## 如果问题依然存在

1. 提供开发者工具 Console 的错误截图
2. 检查 `temp` 目录的文件结构
3. 确认 `elderly.html` 和 `assets` 文件夹的位置

## 快速修复（临时方案）

如果打包一直有问题，可以使用开发模式运行：

```bash
# 启动开发模式
npm run dev:elderly
```

这会同时启动 Vite 服务器和 Electron，不需要打包就能测试完整功能。
