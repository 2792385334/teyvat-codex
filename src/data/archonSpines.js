// 神明的动态立绘（Spine）配置。
// 素材来自官方网页活动 / 版本先行展示页里的内嵌 Spine 骨骼动画（见 CREDITS.md）。
// 前五套原始美术是官方「抽卡立绘」；纳塔与至冬两套取自官方网页活动的完整骨骼动画
// （玛薇卡《与玛薇卡同行》的直播感立绘、冰之女皇 7.3 前瞻专题），同样带发丝 / 表情等骨骼，
// 与各自抽卡立绘同一配色系 —— 代表卡与角色档案里以动态立绘优先，加载失败或减弱动态时退回静态抽卡立绘。
// version 对应运行时大版本：4.0 / 4.1 / 4.2，运行时按需动态加载。
export const archonSpines = {
  mondstadt: {
    base: '/assets/spine/venti/',
    version: '4.0',
    anim: '',
    note: '风神 · 吟游诗人',
  },
  liyue: {
    base: '/assets/spine/zhongli/',
    version: '4.0',
    anim: '',
    note: '岩神 · 契约之神',
  },
  inazuma: {
    base: '/assets/spine/raiden/',
    version: '4.0',
    anim: '',
    note: '雷神 · 鸣神',
  },
  sumeru: {
    base: '/assets/spine/nahida/',
    version: '4.0',
    anim: '',
    note: '草神 · 小吉祥草王',
  },
  fontaine: {
    base: '/assets/spine/furina/',
    version: '4.1',
    anim: 'loop',
    note: '水神 · 芙宁娜',
  },
  natlan: {
    base: '/assets/spine/mavuika/',
    version: '4.2',
    anim: 'loop',
    note: '火神 · 重燃圣火',
  },
  snezhnaya: {
    base: '/assets/spine/tsaritsa/',
    version: '4.2',
    anim: 'animation',
    blink: '眨眼',
    note: '冰之女皇 · 苍星王廷',
  },
}
