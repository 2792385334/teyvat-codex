// 纳塔「燃火征途」路线数据（节点 key = 档案实体 id）
export const natlanRoute = {
  slug: 'natlan',
  kicker: 'SIGNATURE ROUTE · NATLAN',
  title: '燃火征途',
  en: 'THE EMBER TRAIL',
  stamp: 'NATLAN · THE EMBER TRAIL · 6 SPOTS',
  mapLabel: '纳塔燃火征途地图，共六处风物',
  stripLabel: '纳塔燃火征途路线节点',
  swipe: '← 左右滑动 · 六处风物依次相连 →',
  path: 'M292 168 C 344 214 400 248 456 270 C 520 226 572 184 632 180 C 700 190 738 268 760 338 C 720 390 644 412 566 402 C 498 394 430 378 366 358',
  positions: {
    'spot:natlan-stadium': { x: 292, y: 168 },
    'spot:natlan-canopy': { x: 456, y: 270 },
    'spot:natlan-springs': { x: 632, y: 180 },
    'spot:natlan-echoes': { x: 760, y: 338 },
    'spot:natlan-nightwind': { x: 566, y: 402 },
    'spot:natlan-flowerfeather': { x: 366, y: 358 },
  },
}
