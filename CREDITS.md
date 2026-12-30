# 素材来源与版权

本项目为个人学习、非商用的同人展示页；《原神》全部游戏素材版权归 miHoYo / 上海米哈游影铁科技有限公司 所有，页面页脚已标注。

## 主视觉壁纸（`public/assets/regions/*.webp`）

统一压至 1600 宽左右、16:9 的 WebP（`scripts/to-webp.mjs`），由原图缩放压缩而来。

| 文件 | 内容 | 来源 |
|---|---|---|
| `mondstadt.webp` | 蒙德 · 风神与风龙（官方壁纸「和声的回响」-蒙德） | B 站游戏 Wiki：`wiki.biligame.com/ys` 文件:「和声的回响」-蒙德-壁纸.jpg |
| `liyue.webp` | 璃月 · 岩神与二胡（官方壁纸「和声的回响」-璃月） | 同上，文件:「和声的回响」-璃月-壁纸.jpg |
| `inazuma.webp` | 稻妻 · 雷神与樱（官方壁纸「和声的回响」-稻妻） | 同上，文件:「和声的回响」-稻妻-壁纸.jpg |
| `sumeru.webp` | 须弥 · 草神与雨林弦音（官方壁纸「和声的回响」-须弥） | 同上，文件:「和声的回响」-须弥-壁纸.jpg |
| `fontaine.webp` | 枫丹 · 水神与歌剧风琴（官方壁纸「和声的回响」-枫丹） | 同上，文件:「和声的回响」-枫丹-壁纸.jpg |
| `natlan.webp` | 纳塔 · 回声之子与战鼓（官方插画） | 同上，纳塔「回声之子」相关官方图 |
| `snezhnaya.webp` | 至冬 · 冰雪与三角琴的夜曲（**AI 生成**，仿「和声的回响」系列画风的同人补绘） | 2026-12-26 由 ImageGen 以官方壁纸 `liyue.webp` / `fontaine.webp` 为风格参考生成（2688×1536 PNG，压成 1600×914 WebP q84）。原「地理志-至冬-极星的冰雪之宫」官方插画为亮蓝写实画风，与其余六国的暗底金线「和声的回响」系列不一致，已替换；旧图备份于 `D:/tmp_inspect/snezhnaya_old.webp` |

## 角色抽卡立绘（`public/assets/chars/*.webp`，共 7 国 113 位）

全部为《原神》游戏原始抽卡立绘资源（`UI_Gacha_AvatarImg_*.png`，2048×1024 透明底 PNG），不含第三方水印；经 `scripts/to-webp.mjs` 压成 1200×600 的透明 WebP（q82，平均约 145 KB/张，共约 15.8 MB；页面内 `loading="lazy"`，进入视口才加载）。名单与文件对应关系见 `src/data/characters.js`。

来源与替换说明：

- 此前版本取自 B 站游戏 Wiki（`wiki.biligame.com/ys`）的「抽卡立绘」，其中多数被上传者叠加了「旅行者酒馆 / Traveler's Tavern」木牌背景。2026-12-26 已把其中 112 位替换为无木牌的干净游戏原图：
  - **70 位**取自镜像仓库 [`frg666/GenshinWikiMap`](https://github.com/frg666/GenshinWikiMap) 的 `resources/splash/`（素材源自游戏与安柏计划，经 `raw.githubusercontent.com` 获取，含阿贝多、琴、胡桃、坎蒂丝等）；
  - **42 位**（多为 5.x–7.x 新角色，以及该仓库未收录的温迪、可莉、魈、优菈、罗莎莉亚、千织、辛焱、烟绯、希格雯等）取自安柏计划数据站 [`gi.yatta.moe`](https://gi.yatta.moe) 的 `assets/UI/UI_Gacha_AvatarImg_*.png`（按角色图标名逐一核对取回，分片并行下载，全部校验为完整 2048×1024 PNG 后转码）。
- 其中 8 位（安柏、米卡、闲云、流浪者、多莉、迪希雅、卡维、珐露珊）两处镜像的 PNG 字节数不同，属上游不同时期的重导版本，画面内容一致。
- 冰之女皇（`tsaritsa.webp`）沿用原图，来自 Wiki 文件「安娜丝塔夏抽卡立绘」（对应至冬角色「安娜丝塔夏」），画面本身无木牌水印，未做替换。
- 2026-12-26 风格统一：纳塔「玛薇卡」与至冬「冰之女皇」的代表大卡曾改为直接展示官方抽卡立绘（`mavuika.webp`、`tsaritsa.webp`）。2026-12-27 两位神的官方 Spine 已恢复启用；**七位神的代表大卡与角色档案都把「静态抽卡立绘」与「Spine 动态立绘」叠在同一舞台内自动交替**，加载失败或开启「减弱动态」时停在静态抽卡立绘（见下节「神明动态立绘 Spine」末尾的展示逻辑说明）。
- 旧版立绘备份于 `D:/wm_raw/old_chars/`（仅本地保留，未纳入项目）。

2026-12-26 由 35 位补全至 113 位，各国如下：

- **蒙德 24 位**：温迪（神）、琴、迪卢克、莫娜、可莉、阿贝多、优菈、杜林、法尔伽、洛恩、芭芭拉、丽莎、凯亚、安柏、班尼特、砂糖、菲谢尔、诺艾尔、雷泽、迪奥娜、罗莎莉亚、米卡、塔利雅、布伦妮
- **璃月 22 位**：钟离（神）、刻晴、七七、甘雨、魈、胡桃、申鹤、夜兰、白术、闲云、兹白、凝光、北斗、行秋、重云、香菱、辛焱、烟绯、云堇、瑶瑶、嘉明、蓝砚
- **稻妻 17 位**：雷电将军（神）、枫原万叶、神里绫华、宵宫、珊瑚宫心海、荒泷一斗、八重神子、神里绫人、千织、梦见月瑞希、早柚、九条裟罗、托马、五郎、久岐忍、鹿野院平藏、绮良良
- **须弥 14 位**：纳西妲（神）、提纳里、赛诺、妮露、流浪者、艾尔海森、迪希雅、柯莱、多莉、坎蒂丝、莱依拉、珐露珊、卡维、赛索斯
- **枫丹 13 位**：芙宁娜（神）、林尼、那维莱特、莱欧斯利、娜维娅、克洛琳德、希格雯、艾梅莉埃、爱可菲、琳妮特、菲米尼、夏洛蒂、夏沃蕾
- **纳塔 11 位**：玛薇卡（神）、玛拉妮、基尼奇、希诺宁、恰斯卡、茜特菈莉、瓦雷莎、卡齐娜、欧洛伦、伊安珊、伊法
- **至冬 12 位**：冰之女皇（神，Wiki 文件名为「安娜丝塔夏抽卡立绘」，对应页面「安娜丝塔夏」）、达达利亚、阿蕾奇诺、哥伦比娅、桑多涅、奥黛塔、沃雅妮莎、薇斯纳、米提亚、达妮卡、阿罗夏、瓦列里

说明：

- 璃月未收录 Wiki 上已建页但尚未实装的 7.4 版本角色「萍末」「青枰」（实装日期 2027-01-23，暂无立绘与介绍）。
- 哥伦比娅在 Wiki 的「所属」为挪德卡莱，沿用本页此前的至冬归类一并展示。
- 旅行者（多元素形态）、埃洛伊、派蒙等不计入七国名单。

### 角色档案资料（星级 / 所属 / 命之座 / 武器 / 生日 / 人物简介）

2026-12-27 为 113 位角色补齐详情层（`CharacterDetail.vue`）所需档案，字段直接写在 `src/data/characters.js` 每条角色里（`rarity` / `affiliation` / `constellation` / `weapon` / `birthday` / `bio`）：

- 112 位取自安柏计划数据站 `gi.yatta.moe` 的 `api/v2/CHS/avatar` 角色资料：`rank`（星级）、`birthday`、`weaponType`（武器类型），以及 `fetter` 里的 `title`（称号）、`native`（所属）、`constellation`（命之座）、`detail`（官方人物简介）。
- 把 16 位此前写成描述性称号的角色统一为官方称号：迪卢克→晨曦的暗面、可莉→逃跑的太阳、杜林→「不熄灭的火」、赛诺→缄秘的裁遣、林尼→惑光幻戏、娜维娅→明花蔓舵、克洛琳德→秉烛狝影、玛薇卡→焚夜以炎、基尼奇→回火之狩、希诺宁→焮火铸魂、恰斯卡→巡宇翦定、卡齐娜→斑金矿朴、达达利亚→「公子」、阿蕾奇诺→孤暝厄月、哥伦比娅→空月归乡、桑多涅→镜水析谬。
- 冰之女皇（安娜丝塔夏，7.3 版本实装）数据站尚未收录，按 7.3 版本更新说明（`ys.mihoyo.com/main/news/detail/168367`）与百科资料手工补齐：称号由「永冬的御座」更新为官方称号「霜冕昭苏」，五星、弓、生日 12 月 22 日、命之座「复临主尊座」、所属「苍星王廷」；`bio` 为本页撰写的概述。
- 流浪者官方 `native` 为「无」，页面展示为「无所属」；所属为多字机构名（如「愚人众第一近卫掷弹兵团」）时资料栅格自动换行。
- 名单仍为七国 113 位。数据站另有 10 位可玩角色（丝柯克、伊涅芙、菈乌玛、菲林斯、爱诺、奈芙尔、雅珂达、叶洛亚、莉奈娅、尼可）不在当前七国名册内，本次未扩充名册与立绘；安娜丝塔夏（冰之女皇）已并入至冬；旅行者、埃洛伊等不计入。

## 神明动态立绘 Spine（`public/assets/spine/<国家>/`，共 7 套）

来源为官方网页活动 / 版本先行展示页里内嵌的 Spine 骨骼动画（JSON 骨架 + atlas 图集 + 贴图）。通过公开整理项目 [HoYoWebSpineExtractor / spine.moyijiangnan.cn](https://spine.moyijiangnan.cn)（`github.com/Dongyifengs/mihoyo-web-spine-extractor`，PolyForm Noncommercial 1.0.0）的目录索引定位到下列官方项目，随后直接从官方页面脚本中解出内嵌的骨架 JSON 与 atlas，并向官方 CDN 取回图集贴图。贴图保留原尺寸转成 WebP（q86，透明通道保留），atlas 内贴图名同步改为 `.webp`；骨架与 atlas 均为官方原始数据。

| 目录 | 角色 | 官方来源项目（spine.moyijiangnan.cn/projects/…） | 原始条目 |
|---|---|---|---|
| `venti/` | 温迪（风神） | 4.1 版本「向深水中的晨星」先行展示页 `genshin-web-473a984b2e98` | `wendi`（Spine 4.0，1 段循环动画） |
| `zhongli/` | 钟离（岩神） | 3.0 版本「千朵玫瑰带来的黎明」先行展示页 `genshin-web-3976f8946f0c` | `zhongli`（Spine 4.0，1 段） |
| `raiden/` | 雷电将军（雷神） | 2.5 版本「薄樱初绽时」先行展示页 `genshin-web-2c45100bac3c` | `leishen`（Spine 4.0，1 段） |
| `nahida/` | 纳西妲（草神） | 4.4 版本「彩鹞栉春风」先行展示页 `genshin-web-413fa1ecce10` | `naxida`（Spine 4.0，1 段） |
| `furina/` | 芙宁娜（水神） | 芙宁娜分享 H5「特邀名侦探」`genshin-web-318752291472` | `index_fulinna`（Spine 4.1，`in` / `loop`） |
| `mavuika/` | 玛薇卡（火神） | 网页活动《与玛薇卡同行》`genshin-127543` | `main_k_a_character`（Spine 4.2，`loop`，1966×274 图集） |
| `tsaritsa/` | 冰之女皇（冰神） | 7.3 版本前瞻专题 `genshin-web-9d6315ba22f0` | `m_nvhuang`（Spine 4.2，`animation` + `眨眼`，2 张图集） |

> 2026-12-27 说明：`mavuika/` 与 `tsaritsa/` 两套此前（12-26）因原始美术不是抽卡立绘版一度停用并移出项目，现按「两位神也要有动态立绘」恢复。
> - `mavuika/` 最初恢复的是《玛薇卡：训练之日》`genshin-127652` 的 `index_maweika`（黑红写实暗调，和其余六神的明亮立绘差异明显），随后换成《与玛薇卡同行》`genshin-127543` 的 `main_k_a_character`：官方活动主视觉的全身立绘（橙红火焰长发、红黑战衣、亮青描边，pop 涂鸦配色，与官方抽卡立绘同一色系），带 `loop` 待机骨骼（404 骨骼 / 109 插槽）。同项目中还有 `main_k_b_character-moto`（骑摩托的同行 KV）与 `main_kv_c_character`（摩托 + 彩焰），因构图不如站姿全身立绘接近其余六神而未采用。
> - `tsaritsa/` 为 7.3 前瞻 KV 的柔光冰蓝立绘，带 `眨眼` 与发丝骨骼。
> - 七神的代表卡与角色档案统一为「静态七神立绘 ↔ Spine 动态立绘」自动交替；`prefers-reduced-motion` 或 Spine 加载失败时停在静态抽卡立绘 `chars/mavuika.webp` / `chars/tsaritsa.webp`。

- 渲染使用官方运行时 `@esotericsoftware/spine-webgl`（npm 别名 `spine40` / `spine41` / `spine42`，分别对应 4.0.31 / 4.1.56 / 4.2.43），遵守其 LICENSE（Spine Runtimes License）；本项目为非商业学习用途，如需商用请自备 Spine 编辑器授权。
- 页面的懒加载、定位、替换静态立绘逻辑在 `src/components/SpineStage.vue`，配置在 `src/data/archonSpines.js`。
- 取景改为「动画包围盒」：加载后在 1 个完整循环内采样 `Skeleton.getBounds`，按全程出现过的包围盒并集来 fit 相机（之前只按 setup 姿势取景，钟离等抬身/展臂的动画会裁到头顶）。
- **展示逻辑（2026-12-27，静态七神立绘 ↔ Spine 自动交替）**：七位神的代表卡（`RegionView.vue` 的 `.featured-stage`）与角色档案详情层（`CharacterDetail.vue` 的 `.cd-visual`）共用同一套舞台结构——底层 `.archon-still` 放静态官方七神抽卡立绘，上层 `.archon-live` 放 `SpineStage`（`useArchonShowcase` 管理何时切换；状态机在 `src/composables/useArchonShowcase.js`，过渡与取景样式统一在 `src/styles/archon-showcase.css`）。
  - 节奏：Spine 就绪前先亮静态立绘（不空白）→ 就绪后再停留 `intro 1.6s` → 动态 `7.2s` → 静态 `5.2s` → 循环；舞台滚出视口或标签页隐藏时暂停计时；普通角色（非神）不建交替层，仍是直接静态立绘。
  - 过渡：两层同一曲线（`cubic-bezier(0.4, 0, 0.2, 1)`、`1.1s`）做**互补交叉溶解**（亮起层 1↔0 与另一层 0↔1 同步，透明度和恒为 1，不露底不闪黑），隐藏层略放大 `1.035` 作为「焦点呼吸」，切换瞬间叠一层元素色柔光 `.archon-bloom`（`mix-blend-mode: screen`，峰值 0.42，1.5s）。
  - 取景：`archon-showcase.css` 里按「七国 × 代表卡/档案」分别给出 `--still-pos / --still-zoom / --still-origin / --still-x / --still-y`，把静态插画的人物与 Spine 立绘对到同一视觉中心与高度；代表卡静态层右缘加渐隐遮罩，让亮色插画背景在右侧文字栏前淡出。
  - 标签：代表卡上的模式胶囊 `.meta-pill--live` 两行文案（「动态立绘 · SPINE」/「七神立绘 · ILLUST」）叠在同一格内交叉淡入，胶囊宽度按较长行固定，切换不会挤动「角色档案」按钮。
  - `prefers-reduced-motion: reduce`：不启动切换，停在静态立绘，不显示模式胶囊与柔光；`npm run build` 后由 `shots/archon/archon_check.mjs` 做 130 项自动校验（七国代表卡与档案的两向过渡、互补透明度、几何稳定、胶囊宽度、手机竖屏、减弱动态、普通角色）。

## 地区入场转场（`src/components/RegionArrival.vue`）

从 `/world` 世界巡礼点进任一地区（或地区之间互切）时播放的全屏装饰层，幕布、标徽、粒子全部为手写 CSS / SVG，不涉及第三方素材。

- 数据：`src/data/regionArrival.js` —— `ARRIVAL_THEMES`（各主题的粒子表）、`REGION_ARRIVAL`（七国 → 主题 + 题记）、`ELEMENT_THEME`（元素 → 主题兜底）、`buildArrival(country, crestMap)`（生成一次转场的 `fx`，粒子样式用 slug:theme 做种子随机，同一地区每次一致）。
- 触发：`App.vue` 的 `router.afterEach` 仅在 `to.name === 'region'`、从应用内其他页面进入（首屏直达不播）、非同国互点、且非 `prefers-reduced-motion` 时挂载 `<RegionArrival :fx="arrival" />`；`setTimeout(duration + 420)` 自动卸载，连点会重新挂载从头播。
- 时序（`--dur: 1700ms`）：0–10% 铺底 → 10–44% 幕布停留（标徽入场）→ 44–88% 幕布退场；标徽 11% 入、46–62% 退。旧页与新页并行淡出 / 淡入（`<Transition name="page">` 不再用 `out-in`），装饰层 `pointer-events:none` + `aria-hidden`，不拦截点击、不阻塞路由与资源加载。
- 七国主题：蒙德 `wind`（斜向亮带风幕 + 气流 + 蒲公英絮）、璃月 `geo`（上下岩门合拢 + 中缝金线 + 岩晶）、稻妻 `electro`（紫幕斜掠 + 落雷折线 + 绯樱花瓣）、须弥 `dendro`（圆形绽开 + 光环 + 叶片）、枫丹 `hydro`（弧顶潮水 + 浪峰 + 气泡）、纳塔 `pyro`（火幕上腾 + 火舌 + 余烬）、至冬 `cryo`（霜蓝结霜 + 中心收拢消融 + 雪粒）；未匹配时用 `veil` 兜底。
- 扩展：新增地区只需在 `REGION_ARRIVAL` 加一行 `{ theme, motto }`，主题复用现成的七个之一即可；要新主题则在 `ARRIVAL_THEMES` 加粒子表，并在 `src/styles/region-arrival.css` 里加 `arr--<主题>` 组与附加层（`RegionArrival.vue` 内一个 `v-if` 块）。
- 校验：`shots/arrival/arrival_check.mjs` 54 项（数据单测、七国逐帧时序、点击穿透、地区互切、连点、减弱动态、手机 390×844、首屏直达、收尾清场）；逐帧截图 `shots/arrival/frames/`、对照图 `shots/arrival/sheet_arrival_4up.jpg`。

## 世界巡礼素材（`public/assets/emblems/*.webp`、`public/assets/world/*.webp`）

取自《原神》官网「世界」展示页（`https://ys.mihoyo.com/main/map`）的内容接口 `act-api-takumi-static.mihoyo.com/.../getContentList?...&iChanId=741`。每国条目提供区域纹章图标（`741_0`）、区域志文案（`741_1`）、PC 横图城景背景（`741_2`）与移动端竖图城景背景（`741_3`）。纹章压为 256×256 透明 WebP（q92）；城景横图压为 1600 宽 WebP（q80），竖图保留 750×1334 压为 WebP（q78）。

| 文件 | 内容与用途 |
|---|---|
| `emblems/<slug>.webp` | 七国官方纹章（原为白色图标，页面用 CSS `mask` 着色）：侧栏导航、区域页页眉、主视觉右上角印章、世界巡礼序章的七纹章星轨与每屏纹章 |
| `world/<slug>.webp` | 七国官方城景横图：`/world` 世界巡礼每屏的全幅背景（桌面端）；自 2026-12-26 起同时作为七国专题页（`/mondstadt`…）的固定背景插画（桌面端） |
| `world/<slug>-m.webp` | 七国官方城景竖图：`/world` 每屏与七国专题页在 ≤820px 通过 `<picture>` / `<source media>` 切换的竖构图背景 |

区域志小标题 / 正文（`sub` / `body`）来自官网接口 `741_1`，序章「提瓦特」四行引文取自同一页面首屏；均整理在 `src/data/worldShowcase.js`，页面为 `src/views/WorldView.vue`。命名线、菱形按钮、进度轨与滚动提示为本项目用 SVG / CSS 重绘，不涉及额外素材。

## 背景音乐（`public/assets/audio/teyvat-world.mp3`）

取自《原神》官网「世界」概念动画页（`https://ys.mihoyo.com/main/map` 首屏「提瓦特大陆」）所用的循环背景音乐 `https://ys.mihoyo.com/main/_nuxt/medias/video-bgm.532ef479.mp3`。原文件为 128 kbps MP3，约 3 分 08 秒（188.4 s），未转码、未剪辑，仅重命名存放；官网同页的界面音效 `video-play` 未收录。

页面里由 `src/composables/useBgm.js` 以 `Audio` 循环播放，首次交互后淡入，右下角小控件可随时静音；选择会记在 `localStorage`（`teyvat:bgm`）。音乐版权归米哈游所有，本项目仅作个人非商业学习展示，请勿二次分发或商用。

## 七国档案网络实景图（`public/assets/archive/{mondstadt,liyue,inazuma,sumeru,fontaine,natlan,snezhnaya}/*.webp`，共 90 张）

七国「档案详情层」与卡片封面使用的实景图，均取自《原神》官方公开素材或米游社玩家原摄（已逐张署名），统一裁切为 960×540（16:9）WebP（q80），只引用本地文件，不热链第三方。数据见 `src/data/archive.js`（蒙德）与 `src/data/archive/*.js`（其余六国）。

### 蒙德（15 张）

| 文件 | 内容 | 原始出处 |
|---|---|---|
| `city.webp` | 俯瞰湖心岛上的蒙德城 | 米游社文章《蒙德地理志》 post_id 52398432 |
| `city-hero.webp` | 城墙、长桥与果酒湖 | 项目已有的官网「世界」展示页横图 `world/mondstadt.webp` 重裁 |
| `lake.webp` | 果酒湖湖面远眺蒙德城 | 米游社文章《官网蒙德介绍》 post_id 54532044 |
| `windrise.webp` | 风起地巨树 | 《蒙德地理志》 52398432 |
| `temple.webp` | 千风神殿遗迹（望风山地） | 《蒙德地理志》 52398432 |
| `winery.webp` | 晨曦酒庄的葡萄园 | 《蒙德地理志》 52398432 |
| `winery-night.webp` | 月夜下的晨曦酒庄 | 《官网蒙德介绍》 54532044 |
| `library.webp` | 西风图书馆（骑士团总部） | 《蒙德地理志》 52398432 |
| `cathedral.webp` | 西风大教堂内景 | 《蒙德地理志》 52398432 |
| `windblume-street.webp` | 风花节街市 | 米游社《【观测枢】风土人情考察——风花节》 5090561 |
| `windblume-statue.webp` | 风花节装饰下的风神像 | 《【观测枢】风土人情考察——风花节》 5090561 |
| `windblume-flowers.webp` | 花丛中的风神像 | 《【观测枢】风土人情考察——风花节》 5090561 |
| `windblume-art.webp` | 风花节主题官方插画 | 《【观测枢】风土人情考察——风花节》 5090561 |
| `bard.webp` | 吟游诗人与竖琴主视觉 | 项目已有的官网地区主视觉 `regions/mondstadt.webp` 重裁 |
| `whisper.webp` | 低语森林的林间光影（玩家实拍，含绮良良） | 米游社@星屑帷幕（uid 398023136）《低语森林里的奇遇｜绮良良摄影》 post_id 62344060 |

- 米游社官方文章中的图片经 `bbs-api.miyoushe.com/post/wapi/getPostFull?post_id=` 取回后本地保存、再裁切为 WebP；下载与裁切脚本、原始图只留在工作目录 `shots/archive/`，不随项目发布。
- 署名与来源写在 `src/data/archive.js` 的 `imageCredit / imageSource` 以及每条 `gallery[].credit / source` 里，卡片、详情层主图下方与灯箱都会显示。
- 低语森林（`spot:whisper`）原先 `image: null` 作缺图样例；2026-12-27 改为补一张米游社玩家实拍（署名 @星屑帷幕）并进入图集。缺图回退逻辑（`MondstadtArt` / `RegionArt` SVG 插画）仍然保留：卡片与详情层主图都监听 `@error`，坏图 / 404 时自动回退，由 `shots/archive/archive_check.mjs` 通过把 `img.src` 换成不存在的 URL 触发验证。

### 其余六国（75 张）

官方部分来自《原神》官网「地理志」系列在米游社的转载（官方账号 340506821）与官网地区主视觉；玩家原摄单独署名。每国 6 地标 + 3 人文志，封面/图集对应关系见 `src/data/archive/<region>.js`。

| 国家 | 张数 | 官方来源（米游社官方账号 340506821） | 玩家原摄（已署名） |
|---|---|---|---|
| 璃月 `liyue/` | 14 | 《璃月地理志》 post_id 52496858 | 群玉阁夜景：@是风忆压《原摄 地点：“群玉阁”【百日挑战26】》 post_id 41273502；海灯节灯火：@渊蔷薇《【原摄】海灯节原摄》 post_id 72848866 / 73100039 |
| 稻妻 `inazuma/` | 14 | 《稻妻地理志》 post_id 52497512；稻妻城全景与天守取自官网地区主视觉 `world/inazuma.webp` | — |
| 须弥 `sumeru/` | 12 | 《须弥地理志（雨林）》 post_id 52759535、《须弥地理志（沙漠）》 post_id 52769348；须弥城全景取自官网地区主视觉 `world/sumeru.webp` | — |
| 枫丹 `fontaine/` | 12 | 《枫丹地理志》 post_id 52777371 | 海露港日出 / 夜景：@梓月夜《【原摄】海露港港口夜景&日出》 post_id 76239821 |
| 纳塔 `natlan/` | 9 | 《纳塔地理志》 post_id 63624637；纳塔山地全景取自官网地区主视觉 `world/natlan.webp` | — |
| 至冬 `snezhnaya/` | 14 | 《【地理志】至冬》 post_id 80225589（正文图为占位，实图取 `post.images` 28 张） | — |

- 玩家原摄的署名为页面要求的「米游社@昵称 游戏内摄影」，来源写原帖标题；官方地理志图统一署为「《原神》游戏内实景 · 来源：官网地理志（米游社转载）」。
- 素材版权归米哈游及原摄影作者所有，本项目仅作个人非商业学习展示。

## 程序绘制内容

风物地标插画（`MondstadtArt.vue` / `RegionArt.vue`，共 42 张 SVG）、粒子与光效（`RegionBackdrop.vue`、`MondstadtHero.vue`、`WallpaperHero.vue` 中的风带 / 浮尘 / 蒲公英 / 落雪等）均为本项目手写 SVG / CSS，不涉及第三方素材；`RegionBackdrop.vue` 里的七国背景插画本身是上节所列的官方城景图（`world/*.webp`），页面只另加了压暗渐变与主题色光晕。

不要将原始大图或本目录素材用于商业用途或声称为己有；如需公开发布仓库，建议仅保留压缩后的 WebP 并保留本说明。
