// 世界巡礼（/world）：沿用官网「世界」展示页的整屏叙事——
// 每国一张官方城景大图（PC 横图 / 移动端竖图两套构图）+ 官方纹章 + 官方区域志文案。
// 图片存于 public/assets/world/，纹章存于 public/assets/emblems/。
// 来源与版权见 CREDITS.md。

export const worldIntro = {
  kicker: '世界巡礼 · WORLD SHOWCASE',
  title: '提瓦特大陆',
  en: 'Teyvat',
  lines: [
    '这里是七种元素交汇的幻想世界「提瓦特」。',
    '在遥远的过去，人们藉由对神灵的信仰，获赐了驱动元素的力量，得以在荒野中筑起家园。',
    '五百年前，古国的覆灭却使得天地变异…',
    '如今，席卷大陆的灾难已经停息，和平却仍未如期光临。',
  ],
  cta: '启程巡礼',
}

// sub 为官网小标题句，body 为官网正文；pos / mpos 为横竖构图各自的视觉焦点
export const worldArt = {
  mondstadt: {
    emblem: '/assets/emblems/mondstadt.webp',
    bg: '/assets/world/mondstadt.webp',
    mbg: '/assets/world/mondstadt-m.webp',
    pos: '50% 46%',
    mpos: '50% 62%',
    sub: '位于提瓦特大陆东北部的自由城邦。',
    body: '群山和广袤的平原间，自由之风携着蒲公英的气息吹拂过果酒湖，为坐落于湖心岛上的蒙德城送去风神巴巴托斯的祝福与恩泽。',
  },
  liyue: {
    emblem: '/assets/emblems/liyue.webp',
    bg: '/assets/world/liyue.webp',
    mbg: '/assets/world/liyue-m.webp',
    pos: '50% 52%',
    mpos: '50% 66%',
    sub: '位于提瓦特大陆东方的富饶港湾。',
    body: '傲然矗立的山麓与石林、广袤的平原与生机勃勃的河滩共同构成了璃月的丰富地貌，在四季分明的气候下焕发出多彩的风华。山石奇景间，又埋藏了多少岩之魔神的古老馈赠等待着人们发掘呢？',
  },
  inazuma: {
    emblem: '/assets/emblems/inazuma.webp',
    bg: '/assets/world/inazuma.webp',
    mbg: '/assets/world/inazuma-m.webp',
    pos: '50% 46%',
    mpos: '50% 62%',
    sub: '位于提瓦特大陆远东的封闭群岛。',
    body: '越过无尽的雷暴，踏上红枫与绯樱眷顾的诸岛，在环绕的砂堤、高耸的断崖与幽秘的山林之中，见证御建鸣神主尊大御所大人所追寻的永恒。',
  },
  sumeru: {
    emblem: '/assets/emblems/sumeru.webp',
    bg: '/assets/world/sumeru.webp',
    mbg: '/assets/world/sumeru-m.webp',
    pos: '50% 42%',
    mpos: '50% 54%',
    sub: '位于提瓦特大陆中西部的学城之都。',
    body: '同时拥有葱郁雨林与荒芜沙土的奇异国度，无数智慧的果实在这里生长、埋葬。无论是穿越丛林踏上学城的台阶，还是深入沙漠挖掘赤土的遗迹，远道而来的旅者都可以在此获取宝贵的智识。',
  },
  fontaine: {
    emblem: '/assets/emblems/fontaine.webp',
    bg: '/assets/world/fontaine.webp',
    mbg: '/assets/world/fontaine-m.webp',
    pos: '50% 52%',
    mpos: '50% 58%',
    sub: '位于提瓦特中部的地上之海。',
    body: '循着水淳淳流来的方向而行，越过原野、深林与沙海，抵达的将是大陆水系的源流之地。在瀑布顶端、高原之上的海都深处，从未听闻的故事、早已遗忘的传说如同沉入水底的失落国度般渴求着游人。',
  },
  natlan: {
    emblem: '/assets/emblems/natlan.webp',
    bg: '/assets/world/natlan.webp',
    mbg: '/assets/world/natlan-m.webp',
    pos: '50% 50%',
    mpos: '50% 50%',
    sub: '位于提瓦特大陆西部的盟誓之邦。',
    body: '跟随焰光的指引，穿越长峡与溪谷，那煌然的火炬熊熊燃烧之地，亦是众火归一之处。在这龙众驰行的燎火之原上，与抵抗黑暗的勇士们一同见证悠古战争的终末吧。',
  },
  snezhnaya: {
    emblem: '/assets/emblems/snezhnaya.webp',
    bg: '/assets/world/snezhnaya.webp',
    mbg: '/assets/world/snezhnaya-m.webp',
    pos: '58% 46%',
    mpos: '50% 44%',
    sub: '位于提瓦特大陆北部的永冬之国。',
    body: '不畏苦寒、不惧厄难，迎着咆哮的漫天风雪，跨越沉寂肃穆的冻土与钢铁轰鸣的都市，直抵无神怜爱的严冬。抬起头来仰望无垢的苍星吧，纵然极寒早已吹熄往日的温存——与心怀炽烈欲望与哀思的人们一同，见证旧世界在冰上燃烧的那一刻吧。',
  },
}

// 供侧栏、区域页头部取用：slug → 纹章地址
export const regionCrest = Object.fromEntries(
  Object.entries(worldArt).map(([slug, art]) => [slug, art.emblem]),
)
