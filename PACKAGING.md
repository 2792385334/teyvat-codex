# 封装说明（桌面端 / Android）

同一份 `dist/`（Vue 3 + Vite 构建产物）分别包进 Electron 与 Capacitor，网页源码不需要为容器改路由或资源路径。

## 目录

| 路径 | 说明 |
| --- | --- |
| `desktop/main.cjs` | Electron 主进程：`app://teyvat` 自定义协议托管 `dist`、SPA 路由回退、窗口状态/上次页面记忆、外链拦截、F11 全屏 |
| `electron-builder.yml` | Windows 安装包（NSIS，可选安装目录）配置 |
| `capacitor.config.json` | Capacitor 配置：`appId=com.teyvat.codex`、`webDir=dist`、`adjustMarginsForEdgeToEdge=force`（Android 15 全面屏下给状态栏/导航栏让位） |
| `android/` | Capacitor 生成的 Android 工程（包名 `com.teyvat.codex`） |
| `android/keystore/teyvat-release.jks` | 发布签名密钥库（RSA 2048，别名 `teyvat`）；口令不落盘，构建时用环境变量传入 |
| `scripts/make-icons.mjs` | 由同一套 SVG 生成桌面 `build/icon.png`、Android 各密度 `ic_launcher*` 与启动图 `splash.png` |
| `build/icon.png`、`build/icon.svg` | 桌面应用图标源文件 |
| `release/` | 打包产物 |

## 常用命令

```bash
# 图标 / 启动图（改了徽记后执行）
npm run icons

# 桌面端：构建并出 NSIS 安装包（产物在 release/desktop/）
npm run desktop:build
# 只调桌面壳（需另开一个终端跑 npm run dev，或改 TEYVAT_DEV_URL）
npm run desktop:dev

# Android：构建网页产物并同步进 android/app/src/main/assets/public
npm run android:sync
# 出签名发布版 APK（产物在 android/app/build/outputs/apk/release/app-release.apk）
TEYVAT_STORE_PASSWORD=<keystore 口令> TEYVAT_KEY_PASSWORD=<key 口令> npm run android:apk
# 若报 “Keystore was tampered with, or password was incorrect”，说明 Gradle 守护进程沿用了旧环境变量，改用：
cd android && TEYVAT_STORE_PASSWORD=… TEYVAT_KEY_PASSWORD=… ./gradlew.bat assembleRelease --no-daemon
```

需要的本机环境：

- Node 22+、JDK 21
- Android SDK：`platforms;android-35`、`build-tools;35.0.0`、`platform-tools`（`android/local.properties` 指向 SDK 路径；本机为 `D:/Android/Sdk`）
- Gradle 8.11.1（wrapper 的 `distributionUrl` 指向本机已下载的 `D:/Android/dl/gradle-8.11.1-bin.zip`，换机器时改回官方地址或镜像即可）

## 内网/受限网络下的镜像

- npm：`https://registry.npmmirror.com/`
- Electron 二进制：`ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/`
- electron-builder 工具链：`ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/`；`electron-builder.yml` 里 `toolsets.nsis: "0.0.0"` 让 NSIS 走镜像上有的 `nsis-3.0.4.1` + `nsis-resources-3.4.1`
- Gradle 仓库：`android/build.gradle` 与 `android/capacitor-cordova-android-plugins/build.gradle` 用阿里云镜像（`maven.aliyun.com/repository/google|public|gradle-plugin`）
- Android SDK 包：通过 `SDK_TEST_BASE_URL=https://mirrors.cloud.tencent.com/AndroidSDK/` 的 `sdkmanager` 安装

## 关键设计

- **路由**：网页用 Vue Router `createWebHistory()`。Capacitor 内置本地服务（`https://localhost`）与 Electron 的 `app://teyvat` 处理器都会把无扩展名路径回退到 `index.html`，所以 `/liyue`、刷新、`#spot-xxx` 深链在两端都成立。
- **档案层栈 / 返回键**：档案详情通过 `history.pushState` 入栈。Android 硬件返回键与桌面 `history.back()` 走同一条 `popstate` 链路（先关最上层、焦点与滚动还原；根页面时返回键退出应用）。
- **安全**：Electron 关闭 `nodeIntegration`、开启 `contextIsolation` 与 `sandbox`；只放行 `app://teyvat` 导航，`http(s)` 外链交系统浏览器；拒绝全屏之外的权限请求；桌面壳不依赖任何第三方运行期模块，`node_modules` 不进安装包。
- **签名**：Android 发布版使用自签证书（SHA-256 `38:55:1E:...:7D:06`），`apksigner verify` 通过 v1 + v2。
- **启动画面**：`splash.png` 与主题底色 `#0a0e13` 一致（与网页 `--bg` 同色），冷启动不闪白。

## 校验

- `desktop_check.mjs`（工作区 `shots/pack/`）：启动打包后的 exe，通过 CDP 验证 `app://teyvat` 协议、SPA 切换与刷新、档案层开合、BGM/字体加载、外链拦截、localStorage、窗口状态持久化。
- Android 侧：`apksigner verify`、`aapt2 dump badging/resources` 校验签名、包名、版本、SDK 级别、图标与启动 Activity；APK 内 `assets/public` 与 `dist` 逐文件比对。

## 本机构建环境备注

- 打包产物：`release/desktop/TeyvatCodex-Setup-1.0.0.exe`（NSIS，可选安装目录，默认装到 `%LOCALAPPDATA%\Programs\yuanshen`）、`release/TeyvatCodex-Android-1.0.3.apk`（即 `android/app/build/outputs/apk/release/app-release.apk` 的副本）。

## 旧版 Android WebView 兼容（1.0.1）

- 现象：1.0.0 的 APK 在手机上显示桌面宽度。根因是 Vite 8 默认目标把 `@media (max-width: 820px)` 压成了 Level 4 范围语法 `@media (width<=820px)`，而手机上较旧的系统 WebView（Chromium < 104）不认识该语法，整段移动端样式被丢弃。
- 修法：`vite.config.js` 固定 `build.target` 与 `build.cssTarget` 为 `['chrome87', 'safari14', 'firefox78', 'edge88']`，Lightning CSS 会输出旧式 `max-width` 写法；改完必须重新 `npm run build` → `npx cap sync android` → 重打 APK，只改 dist 不会进安装包。
- 顺带兜底旧 WebView 不支持的 CSS：`dvh` 补 `vh` 回退；关键居中/旋转的独立变换属性（`translate:` / `rotate:`）改为 `transform:`（`WorldView .place-no/.scroll-hint`、`CharacterDetail .cd-glyph/.cd-aura`、`RegionRoute .tnode`、`RegionView .cast-*`、`CornerDock` 提示、`ArchivePanel` 菱形）。`color-mix()` 与其余独立 `translate/scale` 仅用于装饰/动效，旧 WebView 上会静默忽略。
- 版本：`android/app/build.gradle` `versionCode 2 / versionName "1.0.1"`，与 1.0.0 同签名可覆盖安装。
- 在受限沙箱里重复构建时，若 `node_modules/app-builder-lib/out/util/resEdit.js` 被重装覆盖，需要重新给写 exe 那一步加一次退避重试（本机曾在 `editWindowsResources` 写 250MB exe 时报 `UNKNOWN: unknown error, open`）；正常机器上不需要此补丁。
- 静默安装参数 `/D=` 在本机 NSIS 下会被剥掉反斜杠，验证安装包时直接用 `/S`（默认目录）或在图形界面里改目录。

## 旧版 Android WebView 兼容（1.0.2：切换国家转场 / 部分文字异常）

手机反馈「切换国家的转场、部分字体显示异常」，对照截图与真机环境（Chromium < 111，无 `color-mix()`）定位到三处：

1. **渐变文字整条失效 → 标题隐身**：`h1`、`.god-name`、`.lead-drop`、`.chapter-no`、`.cast--chars .cast-head h2`、`.featured-name h3`、`.cast-info h3`、`CharacterDetail .cd-name`、`WorldView .place-name` 都是 `color: transparent` + `background: linear-gradient(… color-mix(…) …)` + `background-clip: text`。旧内核解析 `color-mix()` 失败会丢弃整条 `background`，于是文字透明消失（截图里国名「纳塔」、神名「玛薇卡」、首字下沉、章节编号 01/02/03 都看不到）。
   - 修法：每条这类规则**前置**一条不含 `color-mix` 的纯色渐变兜底（用一层白色半透明渐变叠在 `#fff → 主题色` 上近似原来的混色）。新内核后一条生效，旧内核丢后一条、保留兜底。
2. **ZCOOL 展示体被合成粗体挤成重叠字块**：`--font-serif` / `--font-display` 是站酷庆科黄油体，包内只有 400 字重（`@fontsource/zcool-qingke-huangyou/400.css`）。凡请求 600/700 的规则（转场国名 `.arr__name`、`.featured-title`、`.god-name`、`.featured-name h3`、`.cast-info h3`、`.god-badge`、`App .brand-cn`、三个 Hero 的 `.hero-line`、`CharacterDetail .cd-name`）在旧内核上会做「合成粗体」：字形外扩却不加字距，字与字互相挤压重叠。
   - 修法：各组件样式末尾加 `@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) { … }`（Chromium < 111 命中，新浏览器不命中）：字重退回 400，用 `-webkit-text-stroke: 0.035em currentColor` 补一点厚度（不改字距，不重叠）；`CharacterDetail .cd-glyph` 这类用 `color: color-mix(…, transparent)` 的装饰大字给回 `rgba(255,255,255,.07)`，避免颜色失效后继承成实心白字。
3. **转场标徽偏位**：`region-arrival.css` 的 `.arr__mark` / `::before` / `.arr--geo .arr__seam` / `.arr--dendro .arr__ring` 用独立的 `translate: -50% -50%` 居中，旧内核不识别，标徽会偏到右下。
   - 修法：居中并入 `transform: translate(-50%, -50%)`，并把 `arr-mark` / `arr-geo-seam` / `arr-ring` 关键帧的 `transform` 同步带上 `translate(-50%, -50%)`。

验证：

- `shots/fontcheck/make_legacy.py` 把 `dist` 复制为 `dist-legacy` 并按旧内核行为改写 CSS（丢弃含 `color-mix(` 的声明、把 `@supports not (color: color-mix(…))` 激活为恒真），`legacy_server.mjs` 在 `127.0.0.1:4181` 提供访问，`legacy_shots.mjs` 在 390×844 视口截图 + 样式探针：`h1` / `.god-name` / `.lead-drop` / `.chapter-no` / `.cast-info h3` / `.cast--chars .cast-head h2` 均有兜底 `backgroundImage`、字重 400；转场国名 `weight=400 + stroke 1.43px`、标徽 `markCenterOffsetX=0`。
- `modern_shots.mjs`（现代 Edge，`127.0.0.1:4173`）：顶栏/标题外观与改动前一致，转场标徽仍居中（现代内核走 `color-mix` 原样式）。
- 回归：`route_check.mjs`（101 + 212 + 127 项）、`detail_check.mjs`（49 项）、`verify_final.mjs`（16 项）全 PASS。
- APK 校验：`versionCode 3 / versionName 1.0.2`，与 1.0.1 同签名（SHA-256 `38:55:1E:…:7D:06`）可覆盖安装；APK 内 `assets/public` 与 `dist` 逐文件 MD5 一致（多出的只有 `cordova.js` / `cordova_plugins.js`）；APK 内 CSS 含 6 处 `@supports not (color:color-mix(…))` 兜底块、无 `width<=` 范围语法。
- 已知残留（装饰性，不影响阅读）：旧内核上 `color-mix()` 写成的边框/光晕/胶囊底色会缺失（如 `.en` 的 NATLAN 小胶囊、`.god` 卡片描边、右上角徽章等），文字仍可见；`color-mix` 的发光 `drop-shadow` 会消失。
- **（1.0.2 的结论有误，已被 1.0.3 取代）**：真机上“前置一条不含 color-mix 的兜底声明”并不生效 —— 见下节原因。

## 旧版 Android WebView 兼容（1.0.3：字体与背景仍异常 → 构建期编译 color-mix）

真机（WebView 105–110：支持 `cqw` 容器单位、独立 `translate/scale`，但没有 `color-mix()`）装 1.0.2 后：国名/神名/角色名仍不可见、装饰大字变成实心白、卡片底板与页头压暗全部消失，转场本身已正常。

- **根因**：含 `var()` 的声明在旧内核里不会在解析期被丢弃，而是延迟到计算值阶段；`color-mix()` 在那时解析失败会让整条属性变成 **unset（initial / inherit）**，前面写的兜底声明根本轮不到。于是 `background: 渐变(color-mix + var)` → `none`（渐变字隐身、卡片底板/页头压暗丢失），`color: color-mix(var, …)` → `inherit`（装饰大字继承成实心白），`border: 1px solid color-mix(…)` → `none`。
- **修法**：构建期把 `color-mix(in srgb, …)` 编译成 `rgb()/rgba()` + `calc()`（`build/postcss-color-mix-legacy.mjs`，在 `vite.config.js` 的 `css.postcss.plugins` 注册）。
  - 动态色（`--accent` `--accent-2` `--c-accent` `--c` `--chip` `--dock-accent` `--a` `--b` `--ra` `--ink-faint`）运行时才知道值：模板里用 `src/utils/tones.js` 的 `tones({ '--accent': c.accent, … })` 写样式绑定，顺带输出 `--x-r / --x-g / --x-b` 三个通道；`:root`（style.css）、`region-arrival.css`、`WorldView .intro/.rail…`、`.region.is-rich` 的默认/覆盖处都成对补了通道。**以后新增配色绑定必须用 `tones()`，不要手写 `:style="{ '--accent': … }"`**。
  - 固定色（`--ink` `--ink-dim` `--line` `--line-2`）由插件按 style.css 的值内联展开；`var(--x, 回退值)`、嵌套 `color-mix` 都能展开；不在白名单的变量或 `currentColor` 会让该声明保持原样并在构建时告警。
  - 输出示例：`color-mix(in srgb, var(--accent) 46%, #ffffff)` → `rgb(calc(var(--accent-r)*.46 + 137.7), …)`；`color-mix(in srgb, var(--c-accent) 13%, transparent)` → `rgba(var(--c-accent-r), var(--c-accent-g), var(--c-accent-b), .13)`。
- 7 处 `currentColor` 混色（`RegionArt` `.mf/.mf2/.tfill`、`MondstadtArt` `.mfill/.sail/.canopy/.mist`）不含 `var()`，旧内核解析期即丢弃原规则，改由两组件末尾的 `@supports not (color: color-mix(…))` 块用 `fill/stroke: currentColor` + `fill-opacity/stroke-opacity` 近似。
- 校验（工作区 `shots/fontcheck2/`）：
  - `check_dist.py`：产物里 `color-mix(` 只剩 8 个 `@supports not (…)` 条件头 + 7 条被 `@supports` 覆盖的 currentColor 声明；
  - `varcheck.py`：编译结果引用的 31 个通道变量，除内联 `tones()` 提供的 `--c-accent-* / --c-* / --chip-* / --dock-accent-*` 外全部在 CSS 里有定义；
  - `probe.mjs`（4173 现代 Edge，390×844）：`h1` / `.god-name` 渐变背景、`.featured-card` / `.cast-card` 底板与描边、`.cast-glyph` `rgba(…, .13)` 均恢复，`/world`、角色详情、档案抽屉正常；
  - `legacy_sim_server.mjs` + `probe_old.mjs`（4188）：把 8 个 `@supports not` 块改成恒真并替换 currentColor 混色，模拟旧内核观感，`old_top.jpg` / `old_cast.jpg` 与新内核一致；
  - `route_check.mjs`（101 + 212 + 127）、`detail_check.mjs`（49）、`verify_final.mjs`（16）全 PASS；
  - APK：`versionCode 4 / versionName 1.0.3`，同签名；`assets/public` 与 `dist` 逐文件 MD5 一致；APK 内 CSS 含 593 处通道 `calc`、无 `width<=`。

