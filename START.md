# 🚀 快速启动指南

## 第一次使用

### 步骤 1：安装 Node.js

如果还没有安装 Node.js，请访问 https://nodejs.org/ 下载安装（推荐 LTS 版本）

验证安装：
\`\`\`bash
node --version
npm --version
\`\`\`

### 步骤 2：安装项目依赖

在项目根目录打开终端，运行：

\`\`\`bash
npm install
\`\`\`

这会安装所有必需的依赖包，大约需要 1-2 分钟。

---

## 启动项目

### 方式一：分别启动（推荐演示）

**终端 1 - 启动老人端：**
\`\`\`bash
npm run dev:elderly
\`\`\`
然后访问：http://localhost:3000/elderly.html

**终端 2 - 启动家属端：**
\`\`\`bash
npm run dev:family
\`\`\`
然后访问：http://localhost:3001/family.html

### 方式二：只启动一个端

如果只想查看某一端：

**仅老人端：**
\`\`\`bash
npm run dev:elderly
\`\`\`

**仅家属端：**
\`\`\`bash
npm run dev:family
\`\`\`

---

## 浏览器要求

推荐使用以下现代浏览器：
- Chrome / Edge（最新版）
- Firefox（最新版）
- Safari（最新版）

---

## 停止运行

在终端中按 `Ctrl + C` 即可停止开发服务器

---

## 构建生产版本

如果需要构建用于部署的生产版本：

**构建老人端：**
\`\`\`bash
npm run build:elderly
\`\`\`
输出目录：`dist/elderly/`

**构建家属端：**
\`\`\`bash
npm run build:family
\`\`\`
输出目录：`dist/family/`

---

## 遇到问题？

### 问题 1：端口被占用
错误信息：`Port 3000 is already in use`

**解决方法：**
1. 关闭占用端口的其他程序
2. 或修改 `vite.config.elderly.ts` 中的端口号

### 问题 2：依赖安装失败
错误信息：`npm install` 报错

**解决方法：**
1. 删除 `node_modules` 文件夹
2. 删除 `package-lock.json`
3. 重新运行 `npm install`

或者尝试使用国内镜像：
\`\`\`bash
npm install --registry=https://registry.npmmirror.com
\`\`\`

### 问题 3：页面空白
**解决方法：**
1. 检查浏览器控制台是否有错误
2. 确认访问的 URL 正确
3. 尝试清除浏览器缓存

---

## 下一步

查看 [DEMO.md](./DEMO.md) 了解详细的功能演示指南

查看 [README.md](./README.md) 了解项目完整文档

---

**祝您使用愉快！** ✨
