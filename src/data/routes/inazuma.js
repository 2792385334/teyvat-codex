// 稻妻「鸣神巡礼」路线数据（节点 key = 档案实体 id）
export const inazumaRoute = {
  slug: 'inazuma',
  kicker: 'SIGNATURE ROUTE · INAZUMA',
  title: '鸣神巡礼',
  en: 'THE NARUKAMI PILGRIMAGE',
  stamp: 'INAZUMA · NARUKAMI PILGRIMAGE · 6 SPOTS',
  mapLabel: '稻妻鸣神巡礼地图，共六处风物',
  stripLabel: '稻妻鸣神巡礼路线节点',
  swipe: '← 左右滑动 · 六处风物依次相连 →',
  path: 'M272 242 C 310 184 386 144 462 128 C 552 120 618 152 664 196 C 722 244 764 292 806 336 C 760 388 686 408 600 406 C 520 404 450 384 386 344',
  positions: {
    'spot:inazuma-city': { x: 272, y: 242 },
    'spot:inazuma-narukami': { x: 462, y: 128 },
    'spot:inazuma-ritou': { x: 664, y: 196 },
    'spot:inazuma-gorge': { x: 806, y: 336 },
    'spot:inazuma-watatsumi': { x: 600, y: 406 },
    'spot:inazuma-seirai': { x: 386, y: 344 },
  },
}
