// 蒙德「风之旅线」路线数据
// positions 的 key 直接使用档案实体 id（spot:<landmark id>），与 archive.js 的实体一一对应。
export const mondstadtRoute = {
  slug: 'mondstadt',
  kicker: 'SIGNATURE ROUTE · MONDSTADT',
  title: '风之旅线',
  en: 'THE WINDBORNE TRAIL',
  stamp: 'MONDSTADT · WINDBORNE TRAIL · 6 SPOTS',
  mapLabel: '蒙德风之旅线地图，共六处风物',
  stripLabel: '蒙德风之旅线路线节点',
  swipe: '← 左右滑动 · 六处风物依次相连 →',
  path: 'M232 224 C264 274 300 306 338 336 C386 372 440 396 498 398 C556 400 570 236 606 128 C640 66 730 140 778 228 C808 282 806 340 790 386',
  positions: {
    'spot:city': { x: 232, y: 224 },
    'spot:lake': { x: 338, y: 336 },
    'spot:windrise': { x: 498, y: 398 },
    'spot:stormbearer': { x: 606, y: 128 },
    'spot:whisper': { x: 778, y: 228 },
    'spot:winery': { x: 790, y: 386 },
  },
}
