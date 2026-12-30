// 七国总表。accent 为主色（元素色），accent2 为辅助色：只做点缀（标签、徽章、下划线、强调），不大面积铺。
// godLabel 是头部代表徽章的小标签；god 是展示用的神名。
export const countries = [
  { slug: 'mondstadt', name: '蒙德', en: 'Mondstadt', element: '风', elementEn: 'Anemo', epithet: '自由之都', god: '巴巴托斯', godLabel: '风神 · ANEMO ARCHON', accent: '#4fd1a5', accent2: '#e9c46a' },
  { slug: 'liyue', name: '璃月', en: 'Liyue', element: '岩', elementEn: 'Geo', epithet: '契约之城', god: '钟离', godLabel: '岩神 · GEO ARCHON', accent: '#e0b25c', accent2: '#e07a5f' },
  { slug: 'inazuma', name: '稻妻', en: 'Inazuma', element: '雷', elementEn: 'Electro', epithet: '永恒之土', god: '雷电将军', godLabel: '雷神 · ELECTRO ARCHON', accent: '#b78cf0', accent2: '#f08fa8' },
  { slug: 'sumeru', name: '须弥', en: 'Sumeru', element: '草', elementEn: 'Dendro', epithet: '智慧之国', god: '纳西妲', godLabel: '草神 · DENDRO ARCHON', accent: '#9ccf4a', accent2: '#e2b45c' },
  { slug: 'fontaine', name: '枫丹', en: 'Fontaine', element: '水', elementEn: 'Hydro', epithet: '正义之邦', god: '芙宁娜', godLabel: '水神 · HYDRO ARCHON', accent: '#4fbbf0', accent2: '#e5c77c' },
  { slug: 'natlan', name: '纳塔', en: 'Natlan', element: '火', elementEn: 'Pyro', epithet: '战争之国', god: '玛薇卡', godLabel: '火神 · PYRO ARCHON', accent: '#f26d4f', accent2: '#ffd166' },
  { slug: 'snezhnaya', name: '至冬', en: 'Snezhnaya', element: '冰', elementEn: 'Cryo', epithet: '永冬圣都', god: '冰之女皇', godLabel: '冰神 · CRYO ARCHON', accent: '#7fd8e0', accent2: '#b79bff' },
]
