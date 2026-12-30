# 提瓦特 · 七国志

**一个可点击探索的七国档案网络。**

七国、七条航线、113 位角色，从一张世界巡礼地图出发，点开是地标，滑进是档案，再往下是立绘、命之座与实景图集——桌面端与手机端共用同一套交互。

![提瓦特 · 七国志 封面](docs/cover.jpg)

## 是什么

- **世界巡礼 `/world`**：七国全幅城景 + 纹章星轨 + 区域志，从任一国进入专题页。
- **七国专题 `/mondstadt` … `/snezhnaya`**：地区入场转场、卷首语首字下沉、风物地标、可横向探索的七国路线地图（风之旅线、千岩商路、鸣神巡礼、智慧行纪、水都长歌、燃火征途、极夜长路）、角色名录与七神代表大卡。
- **三层档案**：点路线节点或地标 → 抽屉式卷宗滑入 → 相关角色 → 角色详情（立绘 / 星级 / 命之座 / 所属 / 武器 / 生日 / 简介）→ 实景图集灯箱。每一层都能继续点开，`history` 栈与 Android 返回键打通。
- **七神动态立绘**：七位神的代表卡与角色档案在静态抽卡立绘与 Spine 骨骼动画之间自动交叉切换；`prefers-reduced-motion` 或加载失败时停在静态立绘。
- **程序绘制**：42 张风物地标 SVG 插画、七国转场幕布、粒子与光效均为手写 CSS / SVG。
- **双端封装**：同一份 `dist/` 可分别包成 Electron 桌面应用与 Capacitor Android 安装包（详见 [PACKAGING.md](PACKAGING.md)）。

## 快速开始

需要 Node 22+。

```bash
npm install
npm run dev        # 本地开发
npm run build      # 构建到 dist/
npm run preview    # 预览构建产物
```

桌面端 / Android：

```bash
npm run desktop:build   # Windows NSIS 安装包 → release/desktop/
npm run android:sync    # 构建并同步网页产物到 Android 工程
npm run android:apk     # 签名发布版 APK（签名口令经环境变量传入，见 PACKAGING.md）
```

> `node_modules/`、`dist/`、`release/` 与 Android 签名密钥、构建产物均未纳入版本库；Android 工程中 `assets/public` 由 `npm run android:sync` 重新生成。

## 技术栈

Vue 3（`<script setup>`）+ Vite 8 + Vue Router + 原生 CSS；Spine 运行时 `@esotericsoftware/spine-webgl`（4.0 / 4.1 / 4.2 三版本别名）；Electron + electron-builder；Capacitor 7。

构建期有一层轻量 PostCSS 插件（`build/postcss-color-mix-legacy.mjs`），把含 CSS 变量的 `color-mix()` 编译成 `rgb()/rgba() + calc()`，并配合 `src/utils/tones.js` 输出的颜色通道变量，让较旧的 Android WebView（Chromium 105–110，无 `color-mix()`）也能正常显示渐变文字与卡片底板。

## 目录结构

```
src/
  views/          世界巡礼、国家专题
  components/     档案抽屉、角色详情、灯箱、路线地图、区域转场、Spine 舞台…
  data/           七国档案 / 路线 / 角色资料（纯数据模块）
  composables/    背景音乐、七神展示状态机等
  styles/         主题与各组件样式
public/assets/    壁纸、纹章、城景、角色立绘、Spine、实景图、BGM（压缩后的 WebP / MP3）
desktop/          Electron 主进程
android/          Capacitor 生成的 Android 工程
scripts/          素材压缩与图标生成
build/            图标源文件与构建期 PostCSS 插件
docs/             README 用图
```

## 素材来源与版权

本项目为**个人学习、非商用的同人作品**。《原神》全部游戏素材版权归 miHoYo / 上海米哈游影铁科技有限公司所有，与官方无关。

- 角色立绘：官方抽卡立绘（取自安柏计划 `gi.yatta.moe` 与 GitHub 镜像，压缩为 WebP 本地引用）。
- 角色档案字段：安柏计划 `gi.yatta.moe`；冰之女皇据 7.3 版本更新说明与百科手工补齐。
- 主视觉壁纸、城景、纹章：原神官网「世界」展示页 / 「地理志」；蒙德、璃月、稻妻、须弥、枫丹为官方「和声的回响」系列（经 B 站游戏 Wiki）；**至冬壁纸为 AI 生成的同人补绘**。
- 实景图集 90 张：官网「地理志」与米游社官方账号转载，玩家原摄来自米游社 @星屑帷幕、@是风忆压、@渊蔷薇、@梓月夜，页面内逐张署名。
- 七神动态立绘：官方网页活动 / 前瞻页内嵌 Spine 骨骼动画，渲染用官方 Spine WebGL 运行时。
- BGM：原神官网「世界」概念动画页循环背景音乐。

完整清单、逐张出处与替换记录见 [CREDITS.md](CREDITS.md)。**请勿将本仓库中的素材用于商业用途或二次分发。**
