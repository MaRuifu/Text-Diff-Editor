# Monaco 文本对比工具（默认中文）

一个基于 Monaco Editor 构建的轻量文本对比（Diff）工具。支持左右文本对比、左右互换、忽略行首尾空白、主题切换、语言高亮切换等。

当前版本仅提供对比功能；“报告”面板已移除以保持界面简洁。

## 功能特性
- 左右文本对比（Monaco Diff Editor）
- 左右互换一键切换
- 忽略行首尾空白开关
- 主题切换：浅色、深色、高对比
- 语言高亮：PlainText/JSON/JS/TS/CSS/HTML/Markdown

## 快速开始
1. 安装依赖
- npm install

2. 启动开发服务器
- npm run dev
- 打开终端输出的本地预览地址（默认 http://localhost:5173）

3. 生产构建与预览
- npm run build
- npm run preview

## 目录结构
- index.html：页面与基础样式
- src/main.js：Monaco Diff 初始化与交互逻辑
- package.json：脚本与依赖（vite + monaco-editor）

## 使用说明
- 在页面顶部两个文本框中分别粘贴“原文（左）”与“修改后（右）”内容
- 点击“对比”更新下方 Diff 结果
- 点击“左右互换”可交换左右文本
- 可切换主题与语言，勾选“忽略行首行尾空白”优化展示

## 常见问题（Troubleshooting）
- 若开发时出现 Vite 覆盖层（overlay）提示语法错误，请根据报错行号修正；如需临时关闭可在 vite.config.js 中设置 server.hmr.overlay=false（本项目未提供该文件，通常不需要）。
- Monaco Web Worker 已通过 `?worker` 方式配置，Vite 会自动打包。

## 自定义
- 可在 index.html 中调整基础样式
- 可在 `src/main.js` 中调整 Diff Editor 配置项（如 `renderSideBySide`、`ignoreTrimWhitespace` 等）

