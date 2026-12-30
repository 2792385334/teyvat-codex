// 须弥档案实体（6 处风物地标 + 3 条人文志）
// 图片来源：《原神》官网「须弥地理志（雨林 / 沙漠）」（米游社转载）游戏内实景；须弥城全景取自官网地区主视觉。

const D = '/assets/archive/sumeru/'
const CREDIT_GEO_RAIN = '《原神》官网「须弥地理志（雨林）」（米游社转载）'
const CREDIT_GEO_DESERT = '《原神》官网「须弥地理志（沙漠）」（米游社转载）'
const CREDIT_ART = '《原神》官网地区主视觉'

const shot = (file, caption, extra = {}) => ({
  src: D + file,
  alt: `${caption}（《原神》游戏内实景）`,
  caption,
  credit: `${caption} · 《原神》游戏内实景`,
  source: CREDIT_GEO_RAIN,
  focalPoint: '50% 50%',
  ...extra,
})

export const sumeruEntities = {
  // ── 风物地标（六处） ──
  'spot:sumeru-city': {
    type: 'spot',
    id: 'spot:sumeru-city',
    region: 'sumeru',
    slug: 'sumeru-city',
    name: '须弥城',
    en: 'Sumeru City',
    glyph: '城',
    symbol: 'treecity',
    summary: '建在巨树上的学城，教令院与智慧宫盘踞树冠，大巴扎沿枝干铺开。',
    description:
      '须弥城是「智慧之国」的中心，整座城依着一棵直入云端的巨树而建。树冠上是教令院与智慧宫，树干与枝桠间搭起层叠的屋舍、栈道与商铺，大巴扎的喧闹声顺着枝干一路传上树梢。',
    keywords: ['圣树', '教令院', '大巴扎', '智慧宫'],
    image: D + 'sumeru-city.webp',
    imageAlt: '远眺须弥城，巨树托起整座城郭，翠绿的雨林在山谷间铺开',
    imageCredit: '须弥城与圣树 · 《原神》官网地区主视觉',
    imageSource: CREDIT_ART,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '圣树与巨树之城',
        en: 'THE DIVINE TREE',
        body: '巨大的圣树矗立在须弥城正中，枝干粗得容得下整条街巷。城里的屋舍、栈桥与商铺都依附树干而建，越往上走越安静，也越接近书卷与学者。',
      },
      {
        title: '教令院与智慧宫',
        en: 'AKADEMIYA',
        body: '教令院盘踞在树冠之上，是须弥最高的学府与权力机构；智慧宫收藏着大陆上最庞大的书卷与知识。六大学派的学者在这里追问世界的根底。',
      },
      {
        title: '大巴扎与树梢灯火',
        en: 'GRAND BAZAAR',
        body: '大巴扎在树干下方展开，香料、布料、异国货与叫卖声挤成一片。入夜后灯笼沿着枝干层层亮起，把整棵圣树照成一盏通天的灯。',
      },
    ],
    gallery: [
      shot('sumeru-city.webp', '远眺巨树托起的须弥城', {
        credit: '须弥城与圣树 · 《原神》官网地区主视觉',
        source: CREDIT_ART,
      }),
      shot('sumeru-city-tree.webp', '须弥城的圣树与城区', { focalPoint: '50% 60%' }),
      shot('sumeru-akademiya.webp', '藏身树冠的教令院与智慧宫'),
    ],
    relations: {
      characters: ['character:nahida', 'character:tighnari', 'character:cyno', 'character:alhaitham'],
      spots: ['spot:sumeru-gandharva', 'spot:sumeru-ormos'],
      cultures: ['culture:sumeru-darshans', 'culture:sumeru-akasha'],
    },
  },

  'spot:sumeru-gandharva': {
    type: 'spot',
    id: 'spot:sumeru-gandharva',
    region: 'sumeru',
    slug: 'sumeru-gandharva',
    name: '化城郭',
    en: 'Gandharva Ville',
    glyph: '郭',
    symbol: 'hut',
    summary: '雨林边缘的树屋聚落，巡林官以此为据点，守护道成林的每一寸草木。',
    description:
      '化城郭是进入道成林前的一处树屋聚落，也是巡林官的驻地。粗壮的枝干间搭起木屋、吊桥与观景台，藤蔓与树根把屋子缠得密密实实，过往的旅人常在这里歇脚、问路，再往雨林深处走。',
    keywords: ['树屋', '巡林官', '道成林'],
    image: D + 'sumeru-gandharva.webp',
    imageAlt: '须弥雨林深处的化城郭，木栈道与树屋掩在藤蔓与浓荫之间',
    imageCredit: '化城郭的树屋与栈道 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_RAIN,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '树屋与吊桥',
        en: 'TREE HOUSES',
        body: '化城郭的屋子大多建在树枝之间，以吊桥和木栈道相连。藤蔓垂下来，把屋顶遮成一片凉荫；清晨的雾气还没散，鸟鸣就已经在头顶热闹起来。',
      },
      {
        title: '巡林官的驻地',
        en: 'THE RANGERS',
        body: '巡林官们驻守在这里，负责照看雨林的草木、驱逐越界的魔物、为迷路的旅人指路。巡林见习们先要在这里学会辨认植物、辨识足迹与倾听森林的动静。',
      },
      {
        title: '通往道成林的门',
        en: 'GATE TO THE FOREST',
        body: '出化城郭再往深处走，就是雨林腹地的道成林。路旁长满会发光的蘑菇与巨大的叶片，越安静，越要留心脚下的路。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:tighnari', 'character:collei'],
      spots: ['spot:sumeru-city', 'spot:sumeru-vanarana'],
      cultures: ['culture:sumeru-frontier'],
    },
  },

  'spot:sumeru-vanarana': {
    type: 'spot',
    id: 'spot:sumeru-vanarana',
    region: 'sumeru',
    slug: 'sumeru-vanarana',
    name: '桓那兰那',
    en: 'Vanarana',
    glyph: '梦',
    symbol: 'dream',
    summary: '兰那罗栖居的梦境之地，只有心怀纯真的人才能看见它真正的模样。',
    description:
      '桓那兰那藏在须弥雨林最深处，是「兰那罗」的故乡。外人眼中的它只是一片静得发慌的林中空地；只有真正相信梦的人，才能看见遍地发光的蘑菇、漂浮的光点与欢笑着跑过的兰那罗。',
    keywords: ['兰那罗', '梦境', '雨林深处'],
    image: D + 'sumeru-vanarana.webp',
    imageAlt: '桓那兰那的梦境景象，紫蓝色的林中空地布满发光蘑菇与漂浮的光点',
    imageCredit: '桓那兰那的梦境 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_RAIN,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '兰那罗的故乡',
        en: 'HOME OF THE ARANARA',
        body: '兰那罗是雨林里的小小居民，只有孩子和心怀纯真的人才能看见它们。桓那兰那是它们的家，也是它们守着梦的边界的地方。',
      },
      {
        title: '梦境与现实之间',
        en: 'BETWEEN DREAMS',
        body: '在现实里，这里不过是一片普通的林间空地；当人带着相信的心走进来，四周的蘑菇会亮起光，藏起来的兰那罗也会探出头来。',
      },
      {
        title: '兰那罗的歌',
        en: 'SONGS OF ARANARA',
        body: '兰那罗爱唱歌，歌里留着森林的记忆：谁种下了树，谁在山谷里迷了路，谁又在很久以前许过一个愿望。',
      },
    ],
    gallery: [
      shot('sumeru-vanarana.webp', '梦境里的桓那兰那', { focalPoint: '50% 60%' }),
      shot('sumeru-vanarana-old.webp', '雨林深处的旧日兰那罗聚落', {
        source: CREDIT_GEO_RAIN,
      }),
    ],
    relations: {
      characters: ['character:nahida', 'character:wanderer'],
      spots: ['spot:sumeru-gandharva'],
      cultures: ['culture:sumeru-akasha'],
    },
  },

  'spot:sumeru-mausoleum': {
    type: 'spot',
    id: 'spot:sumeru-mausoleum',
    region: 'sumeru',
    slug: 'sumeru-mausoleum',
    name: '赤王陵',
    en: 'Mausoleum of King Deshret',
    glyph: '陵',
    symbol: 'pyramid',
    summary: '矗立在千壑沙地上的巨大陵墓，赤王的权柄与旧时代的文明一同埋进风沙。',
    description:
      '赤王陵是沙漠中最宏伟的建筑，也是「赤王」德什瑞特的陵寝。巨大的金字塔状陵体从沙海中拔地而起，入口处的巨柱与阶梯通向地底深处的墓室，四周的沙丘里还埋着旧日文明的断壁与机关。',
    keywords: ['赤王', '千壑沙地', '金字塔', '遗迹'],
    image: D + 'sumeru-mausoleum.webp',
    imageAlt: '千壑沙地上的赤王陵，金字塔状的陵体立在沙海与赤色天空之下',
    imageCredit: '赤王陵全景 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_DESERT,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '沙海上的陵体',
        en: 'TOMB IN THE SANDS',
        body: '赤王陵的主体是一座巨大的金字塔，斜面上刻满旧时代的铭文。烈日把石面晒得发白，风沙年复一年地磨着台阶。',
      },
      {
        title: '陵寝与地底',
        en: 'BELOW THE TOMB',
        body: '陵体之下还有更深的墓室与通道，机关、陷阱与守墓的构造体守着赤王的秘密。许多探险者走到了入口，却很少有人在沙暴来临前走出来。',
      },
      {
        title: '赤王的旧梦',
        en: 'THE KING\u2019S DREAM',
        body: '赤王曾想用禁忌的知识把沙漠变成绿洲，最终乐园沦为沙海。陵墓像一个没有说完的句子，提醒着后来者：有些梦的代价，要许多人来还。',
      },
    ],
    gallery: [
      shot('sumeru-mausoleum.webp', '沙海尽头的赤王陵', { source: CREDIT_GEO_DESERT }),
      shot('sumeru-mausoleum-top.webp', '赤王陵上空的沙暴漩涡', {
        source: CREDIT_GEO_DESERT,
      }),
    ],
    relations: {
      characters: ['character:cyno', 'character:dehya', 'character:candace', 'character:nahida'],
      spots: ['spot:sumeru-aaru'],
      cultures: ['culture:sumeru-frontier'],
    },
  },

  'spot:sumeru-ormos': {
    type: 'spot',
    id: 'spot:sumeru-ormos',
    region: 'sumeru',
    slug: 'sumeru-ormos',
    name: '奥摩斯港',
    en: 'Port Ormos',
    glyph: '港',
    symbol: 'sail',
    summary: '雨林与沙漠交界处的港口，商船与驮兽队在此交汇，各国的货物由此上岸。',
    description:
      '奥摩斯港坐落在须弥东南的水岸边，是雨林与沙漠之间的门户。港口里泊着各国商船，码头上堆满货物，驮兽队从沙漠方向赶来，再沿着水路把货送进须弥城与更远的地方。',
    keywords: ['商港', '交汇', '码头', '商路'],
    image: D + 'sumeru-ormos.webp',
    imageAlt: '奥摩斯港的水岸与巨树，泊在河湾里的商船和沿坡而建的城区',
    imageCredit: '奥摩斯港的水岸 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_RAIN,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '雨林与沙漠的门户',
        en: 'THE GATEWAY',
        body: '奥摩斯港是须弥对外通商的口岸，北上的水路通往须弥城，南下的商路通往沙漠。各国的货物与消息都从这里上岸，再沿着河道散开。',
      },
      {
        title: '码头与商栈',
        en: 'THE DOCKS',
        body: '码头沿水岸一字排开，商栈、酒馆与茶摊挤在斜坡上。白天搬运工的号子不断，入夜后灯火落在水里，晃成一片暖黄。',
      },
      {
        title: '大集与驮兽队',
        en: 'CARAVANS',
        body: '每隔几日便有驮兽队从沙漠里赶来，驼铃声老远就能听见。香料、矿石与布匹在这里换手，也从这里换回雨林的茶叶与药材。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:dori', 'character:kaveh'],
      spots: ['spot:sumeru-city', 'spot:sumeru-aaru'],
      cultures: ['culture:sumeru-frontier'],
    },
  },

  'spot:sumeru-aaru': {
    type: 'spot',
    id: 'spot:sumeru-aaru',
    region: 'sumeru',
    slug: 'sumeru-aaru',
    name: '阿如村',
    en: 'Aaru Village',
    glyph: '村',
    symbol: 'dunes',
    summary: '沙海深处的村落，守村人世世代代守护着沙上居民与赤王陵的秘密。',
    description:
      '阿如村建在沙漠深处的红岩峭壁之间，是沙上居民最古老的家园。土色的房屋贴着岩壁层层叠起，凉爽的阴影与蓄水的泉眼养活着村落；守村人世代守在这里，也守着赤王陵与沙漠深处的秘密。',
    keywords: ['沙海村落', '守村人', '红岩'],
    image: D + 'sumeru-aaru.webp',
    imageAlt: '峭壁之间的阿如村，土色房屋沿红岩层层叠起，远处是连绵沙丘',
    imageCredit: '阿如村的红岩与屋舍 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_DESERT,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '岩壁上的家园',
        en: 'CARVED IN STONE',
        body: '阿如村的房屋顺着红岩的褶皱铺开，厚墙与小窗挡住正午的烈日。巷道窄得只容两人并肩，穿过去就是一片被崖壁抱住的阴凉。',
      },
      {
        title: '守村人',
        en: 'THE GUARDIANS',
        body: '守村人世世代代守着阿如村，守着泉眼、粮食与沙上居民的旧俗。他们话不多，却会为迷路的旅人指路，也会在沙暴来临前敲响警钟。',
      },
      {
        title: '沙海的价值',
        en: 'THE DESERT\u2019S WORTH',
        body: '有人说沙漠一无所有，可这里的人看得见沙下的河流、岩缝里的泉水与旧文明的遗痕。阿如村教会每一个来客：在沙海里活下来，本身就是一种学问。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:candace', 'character:dehya', 'character:cyno'],
      spots: ['spot:sumeru-mausoleum'],
      cultures: ['culture:sumeru-frontier'],
    },
  },

  // ── 人文志（三条） ──
  'culture:sumeru-darshans': {
    type: 'culture',
    id: 'culture:sumeru-darshans',
    region: 'sumeru',
    slug: 'sumeru-darshans',
    name: '教令院六大学派',
    en: 'Six Darshans',
    glyph: '学',
    symbol: 'treecity',
    summary: '生论、知论、明论、妙论、素论与因论各司其职，教令院以六大学派求索智慧。',
    description:
      '教令院是须弥最高的学府，下设六大学派：生论、知论、明论、妙论、素论与因论。学者们在智慧宫里研习各自的学问，以论文与答辩争夺认可；对须弥人而言，求知既是荣耀，也是通往贤者之位的路。',
    keywords: ['六大学派', '智慧宫', '贤者', '求知'],
    image: D + 'sumeru-akademiya.webp',
    imageAlt: '藏在巨树树冠里的教令院与智慧宫，层层屋宇从枝叶间探出',
    imageCredit: '树冠上的教令院 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_RAIN,
    focalPoint: '50% 45%',
    sections: [
      {
        title: '六大学派',
        en: 'THE SIX DARSHANS',
        body: '生论掌草木与生灵，知论究语言与典籍，明论观星象与天时，妙论精于营造与机关，素论探元素与物质，因论推因果与律则。六派各守一门，合起来才是须弥的智慧。',
      },
      {
        title: '贤者与答辩',
        en: 'SAGES & DEFENSE',
        body: '教令院的贤者从优秀学者中选出，候选人须拿出足以服众的论文与答辩。台下坐满了同僚与后辈，每一句质疑都要当场回应。',
      },
      {
        title: '求知的分寸',
        en: 'LIMITS OF WISDOM',
        body: '须弥的历史上，对知识不加节制的追问曾带来灾祸。教令院因此定下许多戒律：有些问题可以问，有些东西不该被唤醒。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:nahida', 'character:alhaitham', 'character:faruzan', 'character:layla', 'character:sethos'],
      spots: ['spot:sumeru-city'],
      cultures: ['culture:sumeru-akasha'],
    },
  },

  'culture:sumeru-akasha': {
    type: 'culture',
    id: 'culture:sumeru-akasha',
    region: 'sumeru',
    slug: 'sumeru-akasha',
    name: '虚空与梦境',
    en: 'Akasha & Dreams',
    glyph: '梦',
    symbol: 'dream',
    summary: '虚空系统曾让知识自由流通，却也让人失去了做梦的能力；系统关闭之后，须弥人重新拥有了自己的梦。',
    description:
      '「虚空」曾是须弥人赖以获取知识的系统：人们借助它查询、学习、甚至接受神的启示。可它也悄悄拿走了人们的梦——直到虚空被关闭，须弥人才重新在夜里做起属于自己的梦。',
    keywords: ['虚空', '梦境', '神明罐装知识'],
    image: D + 'sumeru-akasha.webp',
    imageAlt: '雨林上空梦幻的霞光与远山，如同梦境铺展在树海之上',
    imageCredit: '雨林上空的霞光 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_RAIN,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '虚空的便利',
        en: 'THE AKASHA TERMINAL',
        body: '须弥人只需借助虚空的终端，就能查到想要的学问、得到生活的指引。知识仿佛真的被送进了每一个人的手里，须弥也因此成了提瓦特最博学的国度。',
      },
      {
        title: '被借走的梦',
        en: 'THE COST',
        body: '可是虚空在给予的同时，也在收集与利用人们的梦境。人们越来越仰赖系统的答案，不再自己做梦，也不再自己发问。',
      },
      {
        title: '重新做梦',
        en: 'DREAMS RETURN',
        body: '虚空关闭之后，须弥的夜晚重新有了梦。有人梦见童年的屋子，有人梦见还没写出的论文——那些不来自系统的念头，重新属于每一个人。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:nahida', 'character:wanderer'],
      spots: ['spot:sumeru-city', 'spot:sumeru-vanarana'],
      cultures: ['culture:sumeru-darshans'],
    },
  },

  'culture:sumeru-frontier': {
    type: 'culture',
    id: 'culture:sumeru-frontier',
    region: 'sumeru',
    slug: 'sumeru-frontier',
    name: '雨林与沙漠',
    en: 'Rainforest & Desert',
    glyph: '界',
    symbol: 'dunes',
    summary: '雨林与沙漠相隔千年，沙上居民与雨林居民习俗各异，却在往来中重新认识彼此。',
    description:
      '须弥的疆域一半是雨林，一半是沙漠。雨林人以学识与草木为邻，沙上居民守着赤王的旧事与自己的习俗；两边曾彼此误解，也曾断绝往来，直到旅人与学者重新把路走了起来。',
    keywords: ['雨林', '沙漠', '沙上居民', '共存'],
    image: D + 'sumeru-border.webp',
    imageAlt: '雨林与沙漠交界处的红岩峭壁，岩顶的屋舍俯瞰着下方的绿洲',
    imageCredit: '雨林与沙漠的交界 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO_RAIN,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '一半雨林，一半沙海',
        en: 'TWO LANDSCAPES',
        body: '须弥北面是树海与藤蔓，南面是沙丘与红岩。气候、物产与生活方式截然不同，却共同构成了「智慧之国」完整的模样。',
      },
      {
        title: '沙上居民与雨林居民',
        en: 'TWO PEOPLES',
        body: '雨林人依赖教令院与雨林的收成，沙上居民守着绿洲与古老的部族。两边的老人互相叫着对方的旧称，年轻人则在港口与集市上做着买卖。',
      },
      {
        title: '重新认识彼此',
        en: 'MEETING AGAIN',
        body: '教令院的学者走进沙漠调查遗迹，沙上居民也把孩子送进须弥城求学。误解不会一下就消失，但路一旦重新走通，故事就有了新的讲法。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:tighnari', 'character:candace', 'character:dehya', 'character:collei'],
      spots: ['spot:sumeru-mausoleum', 'spot:sumeru-aaru', 'spot:sumeru-ormos'],
      cultures: ['culture:sumeru-darshans'],
    },
  },
}
