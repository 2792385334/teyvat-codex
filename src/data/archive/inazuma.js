// 稻妻档案实体（6 处风物地标 + 3 条人文志）
// 图片来源：《原神》官网「稻妻地理志」（米游社转载）游戏内实景；稻妻城全景与天守取自官网地区主视觉。

const D = '/assets/archive/inazuma/'
const CREDIT_GEO = '《原神》官网「稻妻地理志」（米游社转载）'
const CREDIT_ART = '《原神》官网地区主视觉'

const shot = (file, caption, extra = {}) => ({
  src: D + file,
  alt: `${caption}（《原神》游戏内实景）`,
  caption,
  credit: `${caption} · 《原神》游戏内实景`,
  source: CREDIT_GEO,
  focalPoint: '50% 50%',
  ...extra,
})

export const inazumaEntities = {
  // ── 风物地标（六处） ──
  'spot:inazuma-city': {
    type: 'spot',
    id: 'spot:inazuma-city',
    region: 'inazuma',
    slug: 'inazuma-city',
    name: '稻妻城',
    en: 'Inazuma City',
    glyph: '城',
    symbol: 'castle',
    summary: '幕府所在的城，天守居高临下，花见坂的商铺沿街铺开。',
    description:
      '稻妻城依山而建，街道与坂道最终都汇向天守阁——幕府权力的中心。花见坂的樱花与商铺、城郊的坂道与神社，让这座城在雷雨的永恒之土上仍保有烟火的温度。',
    keywords: ['天守阁', '花见坂', '幕府'],
    image: D + 'inazuma-city.webp',
    imageAlt: '夜色中的稻妻城与天守，樱云覆在山城之上',
    imageCredit: '夜色中的稻妻城与天守 · 《原神》官网地区主视觉',
    imageSource: CREDIT_ART,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '天守与幕府',
        en: 'THE TENSHU',
        body: '天守阁耸立在城的高处，是稻妻无可置疑的权力中心。在大御所将军永恒的注视下，万民走下山坂，回到自家的屋檐下。',
      },
      {
        title: '花见坂与町屋',
        en: 'HANAMISAKA',
        body: '花见坂沿坡铺开，两侧是商铺、茶屋与町屋。春天樱花开满街巷，祭典时灯笼会一直挂到坡顶。',
      },
      {
        title: '城郊的坂道',
        en: 'SUBURBS',
        body: '出了城，古老的坂道一路向上，城郊的村落安静得像另一个稻妻。土墙、木屋与花树之间，是另一种慢下来的时间。',
      },
    ],
    gallery: [
      shot('inazuma-city.webp', '夜色中的稻妻城与天守', {
        credit: '夜色中的稻妻城与天守 · 《原神》官网地区主视觉',
        source: CREDIT_ART,
      }),
      shot('inazuma-city-tenryo.webp', '稻妻城•天领的樱与石垣'),
      shot('inazuma-city-suburb.webp', '稻妻城郊的樱并木与坂道'),
    ],
    relations: {
      characters: ['character:raiden-shogun', 'character:kamisato-ayaka', 'character:kamisato-ayato', 'character:yoimiya'],
      spots: ['spot:inazuma-narukami', 'spot:inazuma-ritou'],
      cultures: ['culture:inazuma-eternity', 'culture:inazuma-shogunate', 'culture:inazuma-festival'],
    },
  },

  'spot:inazuma-narukami': {
    type: 'spot',
    id: 'spot:inazuma-narukami',
    region: 'inazuma',
    slug: 'inazuma-narukami',
    name: '鸣神大社',
    en: 'Grand Narukami Shrine',
    glyph: '社',
    symbol: 'shrine',
    summary: '影向山巅的雷神神社，神樱护佑，鸟居一路通向山门。',
    description:
      '鸣神大社坐落在影向山顶，是稻妻最大的神社，守护着独一无二的神樱。社殿与鸟居掩映在绯色的樱云里，山脚下的镇守之森终年幽蓝，是稻妻人心中最安定的所在。',
    keywords: ['神樱', '影向山', '鸟居'],
    image: D + 'inazuma-narukami.webp',
    imageAlt: '夜色中的鸣神大社，社殿灯火与神樱在月下泛着紫粉色的光',
    imageCredit: '鸣神大社与神樱 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '影向山上的神社',
        en: 'ON MT. YOUGOU',
        body: '鸣神大社坐落于影向山顶，山道两侧樱树成林，朱红鸟居一路通向山门。社内供奉着雷神，也守护着稻妻最大的神樱。',
      },
      {
        title: '神樱',
        en: 'THE SACRED SAKURA',
        body: '神樱的枝干盘结在社殿之侧，传说它护佑着稻妻的风土与安宁。樱瓣飘落时，连雷雨都会暂时安静下来。',
      },
      {
        title: '镇守之森',
        en: 'CHINJU FOREST',
        body: '从大社往下，山路没入镇守之森。幽蓝的林间住着妖怪与妖狸，夜里偶尔能听见「狸囃子」的鼓声。',
      },
    ],
    gallery: [
      shot('inazuma-narukami.webp', '夜色中的鸣神大社与神樱'),
      shot('inazuma-sakura.webp', '神樱与社殿近景'),
    ],
    relations: {
      characters: ['character:yae-miko', 'character:raiden-shogun', 'character:kamisato-ayaka'],
      spots: ['spot:inazuma-city'],
      cultures: ['culture:inazuma-eternity', 'culture:inazuma-shogunate'],
    },
  },

  'spot:inazuma-ritou': {
    type: 'spot',
    id: 'spot:inazuma-ritou',
    region: 'inazuma',
    slug: 'inazuma-ritou',
    name: '离岛',
    en: 'Ritou',
    glyph: '港',
    symbol: 'port',
    summary: '稻妻对外通商的门户，外海来的商船在此停泊。',
    description:
      '离岛是外来旅人踏上稻妻的第一站。锁国令的日子里，勘定奉行府上灯火通明，来自远国的商户却已在等待中耗尽耐心；如今港口重新开放，商船又在栈桥边排起了队。',
    keywords: ['通商门户', '港口', '勘定奉行'],
    image: D + 'inazuma-ritou.webp',
    imageAlt: '月夜下的离岛港口，栈桥与船只泊在静水边',
    imageCredit: '离岛港口夜景 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '旅人的第一站',
        en: 'THE GATEWAY',
        body: '离岛是稻妻对外通商的门户，外海来的商船在栈桥边靠岸，旅人在这里办理入国手续。',
      },
      {
        title: '锁国的岁月',
        en: 'THE CLOSED COUNTRY',
        body: '「锁国令」实行期间，离岛的港口冷清下来，远国的商户被困在岛上。勘定奉行府上依旧灯火通明，只是那份热闹早不属于港口。',
      },
      {
        title: '重开的港口',
        en: 'OPEN AGAIN',
        body: '如今禁令解除，商船重新靠岸，离岛的码头又恢复了喧闹。从栈桥回头望，稻妻的山与樱已经在雷云下等你。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:kamisato-ayato', 'character:thoma', 'character:kaedehara-kazuha'],
      spots: ['spot:inazuma-city'],
      cultures: ['culture:inazuma-shogunate'],
    },
  },

  'spot:inazuma-gorge': {
    type: 'spot',
    id: 'spot:inazuma-gorge',
    region: 'inazuma',
    slug: 'inazuma-gorge',
    name: '无想刃狭间',
    en: 'Musoujin Gorge',
    glyph: '峡',
    symbol: 'gorge',
    summary: '被一道雷光劈开的峡谷，裂口两侧至今雷雨不息。',
    description:
      '传说终结蛇神奥罗巴斯的一刀正是在这里斩下。无想刃狭间横贯八酝岛，深邃的裂谷中雷光余响不绝，仿佛属雷的精灵还在议论数千年前划开天地的光景。',
    keywords: ['峡谷', '雷灾', '蛇神'],
    image: D + 'inazuma-gorge.webp',
    imageAlt: '无想刃狭间的峡谷，崖壁之间弥漫着紫色的雷光与雾气',
    imageCredit: '无想刃狭间 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '一刀两断',
        en: 'ONE CLEAVING STROKE',
        body: '无想刃狭间横贯八酝岛，是被雷光生生劈开的裂口。崖壁陡峭如削，谷底至今萦绕着紫色的雷光。',
      },
      {
        title: '雷光残响',
        en: 'THUNDER ECHOES',
        body: '山谷中的雷元素浓度高得吓人，连岩石都被灼成焦色。旅行者经过时要小心落雷与游荡的雷元素生物。',
      },
      {
        title: '蛇神的旧事',
        en: 'THE SERPENT',
        body: '传说海祇大御神奥罗巴斯曾在此与雷神交锋，被一刀斩落。更远处的蛇神之首，海风穿过骨骼还会发出哨音。',
      },
    ],
    gallery: [
      shot('inazuma-gorge.webp', '无想刃狭间的雷光裂谷'),
      shot('inazuma-snakehead.webp', '蛇神之首与海风中的哨音'),
    ],
    relations: {
      characters: ['character:raiden-shogun', 'character:sangonomiya-kokomi'],
      spots: ['spot:inazuma-watatsumi'],
      cultures: ['culture:inazuma-eternity'],
    },
  },

  'spot:inazuma-watatsumi': {
    type: 'spot',
    id: 'spot:inazuma-watatsumi',
    region: 'inazuma',
    slug: 'inazuma-watatsumi',
    name: '海祇岛',
    en: 'Watatsumi Island',
    glyph: '祇',
    symbol: 'coral',
    summary: '珊瑚宫据守的海上岛屿，岛民信奉海祇大御神。',
    description:
      '海祇岛浮在稻妻西南的海上，整座岛被珊瑚色的贝壳与礁岩染成粉蓝色。岛民世代信奉海祇大御神，以珊瑚宫为政治与信仰的中心；他们与幕府之间，曾有一场关于永恒与愿望的对立。',
    keywords: ['珊瑚宫', '海祇大御神', '月浴之渊'],
    image: D + 'inazuma-watatsumi.webp',
    imageAlt: '海祇岛上的珊瑚宫，粉青色的宫阙隐在水边的礁岩与巨贝之间',
    imageCredit: '珊瑚宫与礁岩海湾 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '珊瑚色的岛',
        en: 'CORAL ISLE',
        body: '海祇岛的礁岩与巨贝拱卫着宫阙，海水把整座岛洗成柔和的青与粉。岛民以海为田，采珠、捕鱼，也守着海祇的旧俗。',
      },
      {
        title: '珊瑚宫',
        en: 'SANGONOMIYA',
        body: '珊瑚宫是海祇岛的政治与信仰中心，现由珊瑚宫心海主持。宫前的渊下宫入口与月浴之渊，藏着海祇一族更早的秘密。',
      },
      {
        title: '愿望与永恒',
        en: 'WISHES',
        body: '眼狩令推行时，海祇岛是抵抗最坚决的一方。对海祇人来说，被夺走的不只是愿望，还有他们与神的旧约。',
      },
    ],
    gallery: [
      shot('inazuma-watatsumi.webp', '珊瑚宫与礁岩海湾'),
      shot('inazuma-watatsumi-village.webp', '望泷村：海渊民的后裔'),
    ],
    relations: {
      characters: ['character:sangonomiya-kokomi', 'character:gorou', 'character:raiden-shogun'],
      spots: ['spot:inazuma-gorge'],
      cultures: ['culture:inazuma-eternity'],
    },
  },

  'spot:inazuma-seirai': {
    type: 'spot',
    id: 'spot:inazuma-seirai',
    region: 'inazuma',
    slug: 'inazuma-seirai',
    name: '清籁岛',
    en: 'Seirai Island',
    glyph: '籁',
    symbol: 'storm',
    summary: '终年被雷暴笼罩的孤岛，天云峠的鸟居悬于雷云之下。',
    description:
      '清籁岛原本不是孤岛，一场大战之后雷暴在此扎根不去。紫色的雷云终年盘旋在天云峠上空，浅濑神社的巫女守望着这片雷声，而废弃的「清籁丸」搁浅在海岸，载着说不完的旧事。',
    keywords: ['雷暴', '天云峠', '浅濑神社'],
    image: D + 'inazuma-seirai.webp',
    imageAlt: '清籁岛天云峠的雷暴，紫色雷云在空中旋成漩涡',
    imageCredit: '天云峠的雷暴 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '雷云旋聚之处',
        en: 'STORM VORTEX',
        body: '天云峠上空终年盘旋着巨大的雷云，电光从云心直劈地面。这里是稻妻雷暴最密集的区域，也是清籁岛得名的由来。',
      },
      {
        title: '浅濑神社',
        en: 'ASASE SHRINE',
        body: '浅濑神社建在岛的北侧，社里的猫与老巫女一起守着这座孤岛。神社虽小，却一直有人等着该回来的人。',
      },
      {
        title: '清籁丸的残骸',
        en: 'SHIPWRECK',
        body: '巨大的安宅船「清籁丸」搁浅在海滩上，船身被雷击得残破。它曾是一艘骄傲的船，如今只剩船骨迎着海风。',
      },
    ],
    gallery: [
      shot('inazuma-seirai.webp', '天云峠的雷暴'),
      shot('inazuma-seirai-shrine.webp', '浅濑神社'),
      shot('inazuma-seirai-ship.webp', '搁浅的清籁丸'),
    ],
    relations: {
      characters: ['character:raiden-shogun', 'character:kujou-sara'],
      spots: ['spot:inazuma-city'],
      cultures: ['culture:inazuma-eternity'],
    },
  },

  // ── 人文志（三条） ──
  'culture:inazuma-eternity': {
    type: 'culture',
    id: 'culture:inazuma-eternity',
    region: 'inazuma',
    slug: 'inazuma-eternity',
    name: '永恒与愿望',
    en: 'Eternity & Wishes',
    glyph: '恒',
    symbol: 'shrine',
    summary: '雷电将军曾以封锁与停滞追求「永恒」，而人们的愿望让她重新思考。',
    description:
      '「永恒」是稻妻立国以来最核心的命题。雷电影曾以为让一切停滞就是永恒，于是推行眼狩令、锁国令；而当神之眼被夺走的人们仍不肯放弃愿望，她终于明白，愿望本身也许才是应当被守护的东西。',
    keywords: ['永恒', '眼狩令', '神之眼'],
    image: D + 'inazuma-sakura.webp',
    imageAlt: '鸣神大社的神樱与社殿近景',
    imageCredit: '鸣神大社的神樱 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '以停滞求解脱',
        en: 'FROZEN TIME',
        body: '魔神战争之后，稻妻的伤痛让雷神认定变化只会带来失去。她把自己关进一心净土，以眼狩令与锁国令让稻妻停下脚步。',
      },
      {
        title: '眼狩令',
        en: 'THE VISION HUNT',
        body: '眼狩令收缴神之眼，也收缴了人们向上的愿望。神里家、海祇岛与无数普通人先后站出来，反对这份「永恒」。',
      },
      {
        title: '愿望的力量',
        en: 'WISHES',
        body: '旅行者在一心净土中击败了雷神，也让她看见了愿望的分量。永恒没有消失，只是从停滞变成了允许人们向前。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:raiden-shogun', 'character:kaedehara-kazuha', 'character:yae-miko'],
      spots: ['spot:inazuma-narukami', 'spot:inazuma-city'],
      cultures: ['culture:inazuma-shogunate'],
    },
  },

  'culture:inazuma-shogunate': {
    type: 'culture',
    id: 'culture:inazuma-shogunate',
    region: 'inazuma',
    slug: 'inazuma-shogunate',
    name: '幕府与三奉行',
    en: 'Shogunate & Three Commissions',
    glyph: '府',
    symbol: 'castle',
    summary: '三奉行辅佐将军治理稻妻：天领掌军务，勘定掌财政，社奉行掌祭祀与内务。',
    description:
      '稻妻的政务由幕府与三奉行分理。天领奉行掌军务与治安，勘定奉行掌财政与对外贸易，社奉行掌祭祀与内务；三奉行各守一方，也各有各的算盘。',
    keywords: ['三奉行', '天领', '社奉行'],
    image: D + 'inazuma-shogunate.webp',
    imageAlt: '夜色中的稻妻城天守阁特写',
    imageCredit: '稻妻天守阁 · 《原神》官网地区主视觉',
    imageSource: CREDIT_ART,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '天领奉行',
        en: 'TENRYOU',
        body: '天领奉行掌军务与治安，是幕府最锋利的刀。九条家世代出任天领奉行，统领幕府军、执行眼狩令。',
      },
      {
        title: '勘定奉行',
        en: 'KANJOU',
        body: '勘定奉行掌财政与对外贸易，柊家居首。锁国令期间，离岛的商路与关税都握在他们手里，权力与争议同样大。',
      },
      {
        title: '社奉行',
        en: 'YASHIRO',
        body: '社奉行掌祭祀、庆典与内务，神里家世代任职。神里绫人任家主、绫华掌事务，神里屋敷的樱花与茶会，是稻妻风雅的一面。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:raiden-shogun', 'character:kamisato-ayato', 'character:kamisato-ayaka', 'character:kujou-sara'],
      spots: ['spot:inazuma-city', 'spot:inazuma-ritou'],
      cultures: ['culture:inazuma-eternity'],
    },
  },

  'culture:inazuma-festival': {
    type: 'culture',
    id: 'culture:inazuma-festival',
    region: 'inazuma',
    slug: 'inazuma-festival',
    name: '祭典与花见',
    en: 'Festivals & Hanami',
    glyph: '祭',
    symbol: 'castle',
    summary: '花见坂的花见、盛夏的烟火与神里家主持的祭典，是稻妻人放下忧虑的时节。',
    description:
      '稻妻的四季都被祭典串在一起：春天在花见坂赏樱，夏天宵宫点燃烟花，秋天神里家主持祭典。人们把愿望写在绘马上、系在树梢上——在被「永恒」压得喘不过气的年月里，这些节日是稻妻最轻盈的呼吸。',
    keywords: ['花见', '祭典', '烟花'],
    image: D + 'inazuma-city-suburb.webp',
    imageAlt: '稻妻城郊的樱并木与坂道',
    imageCredit: '稻妻城郊的樱并木 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '花见坂的春天',
        en: 'HANAMI',
        body: '春天樱花开满花见坂，町屋的檐下挂起灯笼。人们带着团子在树下野餐，把一整个冬天没说的话都说给朋友听。',
      },
      {
        title: '祭典与烟火',
        en: 'FESTIVALS & FIREWORKS',
        body: '夏天的祭典由长野原的烟花店点亮夜空，摊位与太鼓从傍晚一直热闹到深夜。宵宫的烟花，是稻妻人关于夏天最亮的记忆。',
      },
      {
        title: '绘马与愿望',
        en: 'WISHES ON WOOD',
        body: '神社里的绘马挂得满满当当，写着的多是最朴素的愿望：家人平安、病的能好、明年还能一起看烟花。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:yoimiya', 'character:kamisato-ayaka', 'character:yae-miko'],
      spots: ['spot:inazuma-city', 'spot:inazuma-narukami'],
      cultures: ['culture:inazuma-eternity'],
    },
  },
}
