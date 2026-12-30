// 枫丹「水都长歌」路线数据（节点 key = 档案实体 id）
export const fontaineRoute = {
  slug: 'fontaine',
  kicker: 'SIGNATURE ROUTE · FONTAINE',
  title: '水都长歌',
  en: 'THE FONTAINE PROMENADE',
  stamp: 'FONTAINE · THE PROMENADE · 6 SPOTS',
  mapLabel: '枫丹水都长歌地图，共六处风物',
  stripLabel: '枫丹水都长歌路线节点',
  swipe: '← 左右滑动 · 六处风物依次相连 →',
  path: 'M280 190 C 336 150 390 132 444 136 C 494 146 504 210 486 262 C 480 316 430 366 360 392 C 450 420 540 404 620 382 C 688 356 742 294 780 226',
  positions: {
    'spot:fontaine-court': { x: 280, y: 190 },
    'spot:fontaine-opera': { x: 444, y: 136 },
    'spot:fontaine-fountain': { x: 486, y: 262 },
    'spot:fontaine-meropide': { x: 360, y: 392 },
    'spot:fontaine-institute': { x: 620, y: 382 },
    'spot:fontaine-romaritime': { x: 780, y: 226 },
  },
}
