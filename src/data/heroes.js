// 六国主视觉：沿用蒙德「官方壁纸 + 元素粒子 + 指针视差」的做法。
// img 指向 public/assets/regions/ 下 1600 宽的 WebP；fx 决定粒子类型；pos 为桌面端焦点，mpos 为窄屏焦点。
export const regionHeroes = {
  liyue: {
    img: '/assets/regions/liyue.webp',
    alt: '璃月 · 岩神与层岩的琴音',
    fx: 'lantern',
    pos: '0% 16%',
    mpos: '72% 38%',
  },
  inazuma: {
    img: '/assets/regions/inazuma.webp',
    alt: '稻妻 · 雷神与鸣樱的笛音',
    fx: 'sakura',
    pos: '0% 16%',
    mpos: '72% 38%',
  },
  sumeru: {
    img: '/assets/regions/sumeru.webp',
    alt: '须弥 · 草神与雨林的弦音',
    fx: 'spore',
    pos: '0% 16%',
    mpos: '72% 38%',
  },
  fontaine: {
    img: '/assets/regions/fontaine.webp',
    alt: '枫丹 · 水神与歌剧的风琴',
    fx: 'bubble',
    pos: '0% 16%',
    mpos: '72% 38%',
  },
  natlan: {
    img: '/assets/regions/natlan.webp',
    alt: '纳塔 · 火神与回声的战鼓',
    fx: 'ember',
    pos: '0% 16%',
    mpos: '72% 38%',
  },
  snezhnaya: {
    img: '/assets/regions/snezhnaya.webp',
    alt: '至冬 · 冰雪与三角琴的夜曲',
    fx: 'snow',
    pos: '50% 46%',
    mpos: '58% 46%',
  },
}
