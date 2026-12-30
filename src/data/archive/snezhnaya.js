// 至冬档案实体（6 处风物地标 + 3 条人文志）
// 图片来源：《原神》官网「【地理志】至冬」（米游社转载）游戏内实景。

const D = '/assets/archive/snezhnaya/'
const CREDIT_GEO = '《原神》官网「【地理志】至冬」（米游社转载）'

const shot = (file, caption, extra = {}) => ({
  src: D + file,
  alt: `${caption}（《原神》游戏内实景）`,
  caption,
  credit: `${caption} · 《原神》游戏内实景`,
  source: CREDIT_GEO,
  focalPoint: '50% 50%',
  ...extra,
})

export const snezhnayaEntities = {
  // ── 风物地标（六处） ──
  'spot:snezhnaya-palace': {
    type: 'spot',
    id: 'spot:snezhnaya-palace',
    region: 'snezhnaya',
    slug: 'snezhnaya-palace',
    name: '至冬宫',
    en: 'Zapolyarny Palace',
    glyph: '宫',
    symbol: 'icepalace',
    summary: '冰之女皇的居所，矗立在风雪最深处的宫殿，愚人众的谕令皆由此发出。',
    description:
      '至冬宫是冰之女皇的宫殿，坐落在永凝冻土最严寒的地方。冰晶与白石砌成的尖塔在极夜里泛着幽蓝的光，王座上的女主人从这里向诸国派出执行官与使节；宫墙之内，是至冬最冷也最不容置疑的权力。',
    keywords: ['女皇', '冰宫', '王座', '谕令'],
    image: D + 'snezhnaya-palace.webp',
    imageAlt: '极夜里的至冬宫，冰蓝色的尖塔与连拱殿宇在星光下耸立',
    imageCredit: '极夜的至冬宫 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '冰雪之宫',
        en: 'PALACE OF FROST',
        body: '至冬宫以白石的墙基与蓝冰的尖顶建成，连廊与殿宇层层向上。极夜里宫灯亮起，冰晶把光折成一片冷蓝，远远望去像一座凝固的极光。',
      },
      {
        title: '王座上的女皇',
        en: 'THE TSARITSA',
        body: '冰之女皇端坐在至冬宫深处，被信徒称为全知全能。她的谕令从这里发出，由执行官带往提瓦特的各个角落。',
      },
      {
        title: '风雪中的孤城',
        en: 'A CITY ALONE',
        body: '宫殿周围是终年积雪的高原，鲜有访客。能走进宫门的，不是身负使命的使者，便是已被女皇选中的人。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:tsaritsa', 'character:arlecchino', 'character:columbina', 'character:sandrone'],
      spots: ['spot:snezhnaya-tundra'],
      cultures: ['culture:snezhnaya-tsaritsa'],
    },
  },

  'spot:snezhnaya-tundra': {
    type: 'spot',
    id: 'spot:snezhnaya-tundra',
    region: 'snezhnaya',
    slug: 'snezhnaya-tundra',
    name: '冻土雪原',
    en: 'Frozen Tundra',
    glyph: '原',
    symbol: 'tundra',
    summary: '一望无际的雪原与白桦林，风雪掠过林梢，是至冬人世代生长的土地。',
    description:
      '冻土雪原是至冬最广袤的土地：白雪一直铺到天边，白桦林与低矮的针叶树在风里起伏，偶尔有村落的炊烟从雪丘后升起。风雪常年不停，但正是这片严苛的土地，养出了至冬人外冷内热的性子。',
    keywords: ['雪原', '白桦林', '风雪', '炊烟'],
    image: D + 'snezhnaya-tundra.webp',
    imageAlt: '一望无际的冻土雪原，雪丘与白桦林之间隐约有村落的轮廓',
    imageCredit: '风雪中的冻土雪原 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '无垠的雪',
        en: 'ENDLESS SNOW',
        body: '雪原上几乎没有路标，老练的旅人靠风的方向与树的长势辨认道路。雪面被风刮出细密的纹路，太阳照上去亮得刺眼。',
      },
      {
        title: '雪中的村落',
        en: 'VILLAGES IN THE SNOW',
        body: '散落的村子靠打猎、伐木与种些耐寒的作物为生。屋里的炉火从入冬烧到开春，窗上结着厚厚的冰花，推开木门就是能没过膝盖的雪。',
      },
      {
        title: '风雪里的性子',
        en: 'THE PEOPLE',
        body: '至冬人话不多，却把客人迎进最暖的屋子、端出最烈的酒。漫长的冬天教他们懂得：日子最难的时候，人和人得靠在了一起。',
      },
    ],
    gallery: [
      shot('snezhnaya-tundra.webp', '风雪中的冻土雪原'),
      shot('snezhnaya-ridge.webp', '雪原尽头的山脊与风雪山中馆'),
    ],
    relations: {
      characters: ['character:alyosha', 'character:mitya', 'character:vesna'],
      spots: ['spot:snezhnaya-lake', 'spot:snezhnaya-harbor'],
      cultures: ['culture:snezhnaya-hearth'],
    },
  },

  'spot:snezhnaya-fatui': {
    type: 'spot',
    id: 'spot:snezhnaya-fatui',
    region: 'snezhnaya',
    slug: 'snezhnaya-fatui',
    name: '愚人众驻地',
    en: 'Fatui Headquarters',
    glyph: '塔',
    symbol: 'tower',
    summary: '十一执行官统领的庞大机构，以冰与钢铁筑成，从外交到谍报无所不及。',
    description:
      '愚人众的驻地位于至冬城外，白塔与兵营在雪地里连成一片。这里是女皇的使节与执行官议事、集结、调度的中枢：从外交使团到秘密行动，很难说清这座机构究竟糊了多少层。',
    keywords: ['愚人众', '执行官', '白塔', '谕令'],
    image: D + 'snezhnaya-fatui.webp',
    imageAlt: '雪原上的愚人众驻地，中央高塔与四周的兵营在晴空下泛白',
    imageCredit: '雪原上的愚人众驻地 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '白塔与兵营',
        en: 'THE WHITE TOWER',
        body: '驻地中央是一座洁白的高塔，四周围着兵营、库房与演武场。雪落在黑色屋顶上，被清扫出的道路一直通到塔底。',
      },
      {
        title: '十一执行官',
        en: 'THE HARBINGERS',
        body: '执行官各掌一摊事务，性情与手段大相径庭。有人出面谈判，有人负责试探，也有人只留下一个让人不敢深挖的名字。',
      },
      {
        title: '看不见的网',
        en: 'THE NETWORK',
        body: '驻地的谕令发往提瓦特各国：使馆、商会、秘密据点与桩子彼此勾连。表面上各自为政，暗地里却是一张收紧的网。',
      },
    ],
    gallery: [
      shot('snezhnaya-fatui.webp', '雪原上的愚人众驻地'),
      shot('snezhnaya-fatuus.webp', '驻地中央的白色高塔'),
    ],
    relations: {
      characters: ['character:tartaglia', 'character:arlecchino', 'character:columbina', 'character:sandrone'],
      spots: ['spot:snezhnaya-palace'],
      cultures: ['culture:snezhnaya-fatui', 'culture:snezhnaya-tsaritsa'],
    },
  },

  'spot:snezhnaya-harbor': {
    type: 'spot',
    id: 'spot:snezhnaya-harbor',
    region: 'snezhnaya',
    slug: 'snezhnaya-harbor',
    name: '冰封港口',
    en: 'Frozen Harbor',
    glyph: '港',
    symbol: 'ship',
    summary: '一年里大半时间被冰封的港口，破冰船在厚冰上开出航道，贸易与军需由此进出。',
    description:
      '至冬的港口在漫长的冬天里冻成一片白色的平原，只有破冰船与耐寒的渔队还能在冰层间开出航道。码头边的木屋挂着渔网与风灯，偶尔有商船靠岸，带来外界的消息与商品。',
    keywords: ['港口', '破冰船', '渔船', '航道'],
    image: D + 'snezhnaya-harbor.webp',
    imageAlt: '雪中的港口村镇，坡上的屋舍与灯塔望着结冰的海面',
    imageCredit: '雪中的至冬港口村镇 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '冰上的航道',
        en: 'CHANNELS IN THE ICE',
        body: '冬季里海面冻得结实，只有破冰船能一点点碾开航道。船身与冰层摩擦发出沉闷的巨响，白汽从烟囱里一直飘到岸上。',
      },
      {
        title: '渔村与灯塔',
        en: 'VILLAGE & LIGHTHOUSE',
        body: '港口坡地上挤着渔人的木屋，屋檐挂着风干的鱼与渔网。灯塔在夜里亮起，替晚归的船照着那条窄窄的水道。',
      },
      {
        title: '贸易与军需',
        en: 'TRADE & SUPPLY',
        body: '外来的布匹、粮食与铁器从这里上岸，本地的毛皮、木材与矿石由此出港。港口的账房一年到头最忙的就是冬季封冻前的那些天。',
      },
    ],
    gallery: [
      shot('snezhnaya-harbor.webp', '雪中的港口村镇与灯塔'),
      shot('snezhnaya-potok.webp', '贝洛沃迪港的拱桥与不冻水面'),
    ],
    relations: {
      characters: ['character:tartaglia', 'character:odette'],
      spots: ['spot:snezhnaya-lake', 'spot:snezhnaya-tundra'],
      cultures: ['culture:snezhnaya-hearth'],
    },
  },

  'spot:snezhnaya-rail': {
    type: 'spot',
    id: 'spot:snezhnaya-rail',
    region: 'snezhnaya',
    slug: 'snezhnaya-rail',
    name: '冻土铁道',
    en: 'Frostrail',
    glyph: '铁',
    symbol: 'train',
    summary: '穿过雪原的铁路，蒸汽机车拉着车厢驶向远方，连接起至冬散落的城镇与工厂。',
    description:
      '至冬的铁路在雪原上铺开，是这片冻土跳动的血管。蒸汽机车拖着长长的车厢穿过白桦林与雪丘，把散落的城镇、矿场与工厂连成一体；车站的穹顶下，候车的人群与炉火一样带着热气。',
    keywords: ['铁道', '蒸汽机车', '车站', '枢纽'],
    image: D + 'snezhnaya-rail.webp',
    imageAlt: '雪原上的铁道与远处的桥梁，极光在低垂的天空里散开',
    imageCredit: '雪原上的铁道 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '雪原上的铁轨',
        en: 'RAILS ACROSS THE SNOW',
        body: '铁轨被不断清扫才不会埋进雪里，沿线立着信号灯与取水塔。列车驶过时，白色的蒸汽在冷空气里拖出一条长长的尾巴。',
      },
      {
        title: '至冬堡的列车总站',
        en: 'THE GREAT STATION',
        body: '洁白石柱撑起车站的穹顶，彩窗与吊灯下是来往的旅客。有人说，这座总站就是至冬不断跳动的心脏。',
      },
      {
        title: '枢纽与山谷',
        en: 'HUBS AND VIADUCTS',
        body: '为了翻越雪山的落差，工匠在峡间架起巨桥与升降枢纽。烟灰与铁水浇筑的钢铁结构横跨雪谷，本身就是至冬工业力量的证明。',
      },
    ],
    gallery: [
      shot('snezhnaya-rail.webp', '雪原上的铁道与极光'),
      shot('snezhnaya-station.webp', '至冬堡列车总站的大厅'),
      shot('snezhnaya-hub.webp', '峡间的钢构枢纽与升降轨道'),
    ],
    relations: {
      characters: ['character:mitya', 'character:danica', 'character:valeriy'],
      spots: ['spot:snezhnaya-tundra'],
      cultures: ['culture:snezhnaya-hearth'],
    },
  },

  'spot:snezhnaya-lake': {
    type: 'spot',
    id: 'spot:snezhnaya-lake',
    region: 'snezhnaya',
    slug: 'snezhnaya-lake',
    name: '冰湖',
    en: 'Frozen Lake',
    glyph: '湖',
    symbol: 'icelake',
    summary: '结冰的湖面像一面墨色的镜子，极光落在冰层深处，映出整片冬日的天空。',
    description:
      '冰湖藏在至冬的群山之间，湖面整冬结冰，平滑得像一面墨色的镜子。远处能望见湖底的旧迹与洞窟的影子，入夜后极光落在冰层上，整片湖就亮成了天空的倒影。',
    keywords: ['冰湖', '极光', '洞窟', '倒影'],
    image: D + 'snezhnaya-lake.webp',
    imageAlt: '雪山洞窟外的冰湖，巨大的冰凌垂在洞顶，湖面映着灰白的光',
    imageCredit: '雪山洞窟与冰湖 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '墨色的镜面',
        en: 'A MIRROR OF ICE',
        body: '湖面结着厚冰，透过冰层能看见下面的暗流与石影。天晴时湖面映出云与山，人走在上面，像走在一片安静的天空里。',
      },
      {
        title: '洞窟与潮声',
        en: 'CAVES AND TIDES',
        body: '湖边的山崖下藏着洞窟，潮水在深处回响。传说有人在洞中听过歌，也有人说那只是风穿过冰隙的声音。',
      },
      {
        title: '极光之夜',
        en: 'UNDER THE AURORA',
        body: '晴朗的夜里，极光从山脊上升起来，绿与紫的光落在冰上，整片湖都亮了一瞬。来看极光的旅人总说，那一刻寒冷也变得可以忍受。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:vodyanitsa', 'character:danica'],
      spots: ['spot:snezhnaya-tundra', 'spot:snezhnaya-harbor'],
      cultures: ['culture:snezhnaya-hearth'],
    },
  },

  // ── 人文志（三条） ──
  'culture:snezhnaya-tsaritsa': {
    type: 'culture',
    id: 'culture:snezhnaya-tsaritsa',
    region: 'snezhnaya',
    slug: 'snezhnaya-tsaritsa',
    name: '冰之女皇',
    en: 'The Tsaritsa',
    glyph: '皇',
    symbol: 'icepalace',
    summary: '统御至冬的神明，被信徒称为全知全能的女皇；十一位执行官为她奔走于提瓦特各国。',
    description:
      '冰之女皇是尘世七执政之一，也是至冬的至高君主。她的子民称她为全知全能的女皇，将她的意志视作抵御天理与严寒的屏障；而远在异国的人，更多记得的是她派出的愚人众与十一位执行官。',
    keywords: ['冰之女皇', '尘世七执政', '至冬', '执行官'],
    image: D + 'snezhnaya-tsaritsa.webp',
    imageAlt: '金光笼罩的至冬宫殿，白塔与殿宇在雪原尽头熠熠生辉',
    imageCredit: '雪原尽头的至冬宫殿 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '雪原上的女皇',
        en: 'THE TSARITSA',
        body: '至冬人相信女皇的目光从未离开过她的子民。极夜里炉火燃着，人们会说起女皇的故事，像说一位既严厉又护着孩子的长辈。',
      },
      {
        title: '执行官与使者',
        en: 'HER HARBINGERS',
        body: '十一位执行官由女皇亲自选定，各怀心事，却都接过她的谕令。使者、商队与密探把她的意志带到大陆的每一个角落。',
      },
      {
        title: '对抗天空的宏愿',
        en: 'AGAINST THE HEAVENS',
        body: '有人说女皇的所作所为都是为了集齐神之心、对抗天空岛。她究竟是在复仇、在自保，还是在赌一个更大的未来，至今无人能够断言。',
      },
    ],
    gallery: [
      shot('snezhnaya-tsaritsa.webp', '雪原尽头的至冬宫殿'),
      shot('snezhnaya-theatre.webp', '至冬堡的剧院，舞者与歌者织梦之地'),
    ],
    relations: {
      characters: ['character:tsaritsa', 'character:arlecchino', 'character:columbina'],
      spots: ['spot:snezhnaya-palace'],
      cultures: ['culture:snezhnaya-fatui'],
    },
  },

  'culture:snezhnaya-fatui': {
    type: 'culture',
    id: 'culture:snezhnaya-fatui',
    region: 'snezhnaya',
    slug: 'snezhnaya-fatui',
    name: '愚人众',
    en: 'The Fatui',
    glyph: '愚',
    symbol: 'tower',
    summary: '女皇的追随者，组织严密、等级森严，使者、商队与密探遍布提瓦特大陆的每个角落。',
    description:
      '愚人众是至冬的官方使团，也是女皇意志的执行者。外交使团、商队、学者、密探与佣兵，都是它的一部分；十一执行官列于顶端，向下是一层层训练有素的部属。人们提起他们，语气总在忌惮与好奇之间。',
    keywords: ['愚人众', '执行官', '密探', '至冬使团'],
    image: D + 'snezhnaya-fatuus.webp',
    imageAlt: '愚人众驻地的白色高塔，塔身与周围的雪原在晴空下发亮',
    imageCredit: '愚人众驻地的白塔 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '无处不在的使节',
        en: 'EVERYWHERE',
        body: '从蒙德的酒馆到璃月的商港，从稻妻的离岛到须弥的学城，都能遇见愚人众的身影。他们有时以生意人的身份出现，有时是使馆里彬彬有礼的外交官。',
      },
      {
        title: '等级与代号',
        en: 'RANKS AND NAMES',
        body: '执行官各有代号，下面还有大使、债务处理人与普通兵士。组织像一台精密的机器，每个人都只是其中的一枚齿轮——但齿轮也有自己的心思。',
      },
      {
        title: '为女皇而来',
        en: 'FOR THE TSARITSA',
        body: '愚人众的行动未必都出于善意，却也并非人人都心怀鬼胎。有人为了家乡的炉火，有人为了证明自己，也有人只是相信女皇能带至冬度过寒冬。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:tartaglia', 'character:arlecchino', 'character:columbina', 'character:sandrone'],
      spots: ['spot:snezhnaya-fatui', 'spot:snezhnaya-palace'],
      cultures: ['culture:snezhnaya-tsaritsa'],
    },
  },

  'culture:snezhnaya-hearth': {
    type: 'culture',
    id: 'culture:snezhnaya-hearth',
    region: 'snezhnaya',
    slug: 'snezhnaya-hearth',
    name: '冰雪与炉火',
    en: 'Frost & Hearth',
    glyph: '炉',
    symbol: 'icepalace',
    summary: '漫长的冬天造就了至冬人外冷内热的性情，炉火、烈酒与歌舞，是风雪夜里最温暖的慰藉。',
    description:
      '至冬的冬天漫长而严酷，也正因如此，炉火、烈酒与歌舞成了这个国度最日常的温暖。外冷内热的性情、把客人请进最暖的屋子、用烈酒和热汤驱寒待客，都是雪原教给至冬人的规矩。',
    keywords: ['炉火', '烈酒', '待客', '冬夜'],
    image: D + 'snezhnaya-hearth.webp',
    imageAlt: '至冬的炉心，巨大的铜制炉体在殿堂中燃着暖红的光',
    imageCredit: '永恒燃烧的炉心 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '不灭的炉火',
        en: 'THE HEARTH',
        body: '至冬的屋子正中一定有一座炉子。入冬前家家户户要备足柴火与煤，炉火一燃就是一整个冬天，也把一家人的日子拢在一处。',
      },
      {
        title: '烈酒与热汤',
        en: 'VODKA AND SOUP',
        body: '客人进门，主人先倒满一杯烈酒，再端上滚烫的汤。酒辣得呛喉，汤却暖到心里；至冬人待客的热忱，往往就藏在这两样东西里。',
      },
      {
        title: '冬夜里的歌舞',
        en: 'MUSIC IN THE LONG NIGHT',
        body: '冬天的夜太长，村里人便聚在一处唱歌、拉琴、跳舞。欢笑声盖过窗外的风雪，也让人们有气力等到来年的春天。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:alyosha', 'character:mitya', 'character:vesna', 'character:odette'],
      spots: ['spot:snezhnaya-tundra', 'spot:snezhnaya-rail', 'spot:snezhnaya-harbor'],
      cultures: ['culture:snezhnaya-tsaritsa'],
    },
  },
}
