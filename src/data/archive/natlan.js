// 纳塔档案实体（6 处风物地标 + 3 条人文志）
// 图片来源：《原神》官网「纳塔地理志」（米游社转载）游戏内实景；纳塔全景取自官网地区主视觉。

const D = '/assets/archive/natlan/'
const CREDIT_GEO = '《原神》官网「纳塔地理志」（米游社转载）'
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

export const natlanEntities = {
  // ── 风物地标（六处） ──
  'spot:natlan-stadium': {
    type: 'spot',
    id: 'spot:natlan-stadium',
    region: 'natlan',
    slug: 'natlan-stadium',
    name: '圣火竞技场',
    en: 'Stadium of the Sacred Flame',
    glyph: '火',
    symbol: 'arena',
    summary: '纳塔的中心，圣火在此长明，各部族的勇士在竞技场中比试，胜者代表纳塔出征。',
    description:
      '圣火竞技场是纳塔的心脏，建在群山环抱的高台上。巨大的环形看台围着长明的圣火，六大部族的旗帜在看台上方猎猎作响；每逢试炼与庆典，纳塔的勇士就在这里比试，胜者将代表部族出征。',
    keywords: ['圣火', '竞技场', '六大部族', '试炼'],
    image: D + 'natlan-stadium.webp',
    imageAlt: '群山之间的圣火竞技场，层叠的看台与彩旗在阳光下铺展开来',
    imageCredit: '圣火竞技场与纳塔城 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '长明的圣火',
        en: 'THE SACRED FLAME',
        body: '圣火在竞技场中央的祭坛上长燃不熄，由燃素供养。纳塔人说，只要圣火还亮着，部族的记忆与勇气就不会熄灭。',
      },
      {
        title: '竞技与试炼',
        en: 'TRIALS',
        body: '竞技场不只是比武的场所，也是勇士接受试炼、证明自己的地方。鼓点一响，看台上的欢呼与歌声就把整个山谷都填满了。',
      },
      {
        title: '六族汇聚之处',
        en: 'WHERE CLANS GATHER',
        body: '每逢盛事，六大部族都会带着自己的旗号与贡品来到竞技场。回声之子的鼓、流泉之众的歌、悬木人的滑索，都在这里汇成一场热闹的集会。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:mavuika', 'character:xilonen', 'character:kachina', 'character:iansan'],
      spots: ['spot:natlan-canopy', 'spot:natlan-springs', 'spot:natlan-echoes'],
      cultures: ['culture:natlan-clans', 'culture:natlan-flame', 'culture:natlan-songs'],
    },
  },

  'spot:natlan-canopy': {
    type: 'spot',
    id: 'spot:natlan-canopy',
    region: 'natlan',
    slug: 'natlan-canopy',
    name: '悬木人',
    en: 'Scions of the Canopy',
    glyph: '木',
    symbol: 'cliff',
    summary: '栖居在巨木与峭壁之间的部族，以滑索代步，消息在他们手中传遍纳塔。',
    description:
      '悬木人的聚落建在峡谷两岸的巨木与绝壁之上，屋顶与树干连成一片，长长的滑索从这一头拉到那一头。他们是纳塔最好的信使与寻路人，山谷里的风与树影就是他们的地图。',
    keywords: ['巨木', '滑索', '峡谷', '信使'],
    image: D + 'natlan-canopy.webp',
    imageAlt: '悬木人的树顶聚落与滑索，彩色的天幕架在巨木与峭壁之间',
    imageCredit: '悬木人的树顶聚落 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '巨木上的屋舍',
        en: 'HOUSES IN THE TREES',
        body: '悬木人的家搭在粗壮的枝干上，木梯、吊桥与绳网把屋子连在一起。清早的雾气从谷底升上来，整片聚落像浮在云上。',
      },
      {
        title: '滑索与风',
        en: 'THE ZIPLINES',
        body: '峡谷之间拉着无数条滑索，孩子们还没学会走路就先学会了抓稳索道。悬木人顺着风与铁索来往，把消息与货物送到纳塔的各个角落。',
      },
      {
        title: '峡谷集与彩旗',
        en: 'THE CANYON FAIR',
        body: '谷底的集市挂着五颜六色的布幔，卖水的、卖果子的、修索道的挤在一处。入夜后篝火亮起，舞蹈与笑声能一直闹到深夜。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:kinich', 'character:kachina'],
      spots: ['spot:natlan-stadium'],
      cultures: ['culture:natlan-clans'],
    },
  },

  'spot:natlan-springs': {
    type: 'spot',
    id: 'spot:natlan-springs',
    region: 'natlan',
    slug: 'natlan-springs',
    name: '流泉之众',
    en: 'People of the Springs',
    glyph: '泉',
    symbol: 'spring',
    summary: '生活在温泉与海边的部族，善歌好客，温泉的雾气一年四季不散。',
    description:
      '流泉之众的聚落沿着温暖的海岸与温泉铺开，水色清亮，白色与蓝色的布篷顺着坡地一路搭到海边。他们善歌好客，来客先泡一场热泉、听一首祝歌，才算真正的到访。',
    keywords: ['温泉', '海湾', '祝歌', '好客'],
    image: D + 'natlan-springs.webp',
    imageAlt: '流泉之众的海岸聚落，清亮的水面、彩色布篷与水上的屋舍',
    imageCredit: '流泉之众的海岸与温泉 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '不散的温泉雾',
        en: 'HOT SPRINGS',
        body: '温泉沿着海岸分成好几处，水温刚好能把一路的疲惫泡散。清晨的雾气贴着水面流过整片聚落，连远处的山都被熏得柔和起来。',
      },
      {
        title: '水边的歌',
        en: 'SONGS BY THE WATER',
        body: '流泉之众相信歌声能把祝福送到远方。渡船出海前要唱，孩子出生时要唱，远客到来时更要围成一圈唱到尽兴。',
      },
      {
        title: '海上的营生',
        en: 'LIFE ON THE TIDE',
        body: '他们采珠、捕鱼、引温泉，也驾着小船在近海穿梭。海浪与歌声陪着一代代人长大，让这片海岸总带着一点松弛的热闹。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:mualani', 'character:ifa'],
      spots: ['spot:natlan-stadium'],
      cultures: ['culture:natlan-clans'],
    },
  },

  'spot:natlan-echoes': {
    type: 'spot',
    id: 'spot:natlan-echoes',
    region: 'natlan',
    slug: 'natlan-echoes',
    name: '回声之子',
    en: 'Children of Echoes',
    glyph: '岩',
    symbol: 'crystal',
    summary: '在峡谷矿脉间劳作的部族，以歌声与鼓点寻找矿石，岩壁回响着他们的节拍。',
    description:
      '回声之子住在纳塔的岩峡与矿脉之间，木架、栈道与悬桥搭在峭壁两侧，夜里矿灯像星星一样挂满峡谷。他们听岩壁的回响寻找矿脉，也用鼓点与歌声给自己打拍子。',
    keywords: ['矿脉', '峡谷', '鼓点', '回声'],
    image: D + 'natlan-echoes.webp',
    imageAlt: '回声之子的峡谷聚落，栈道与屋舍架在幽深的岩壁之间，灯火点点',
    imageCredit: '回声之子的峡谷聚落 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '岩壁间的家',
        en: 'HOMES ON THE CLIFF',
        body: '回声之子把屋子架在峡谷的岩壁上，木栈道与悬桥把高低错落的平台连成一体。夜里灯一亮，整条峡谷就像挂了一串暖色的珠子。',
      },
      {
        title: '听石头说话',
        en: 'LISTENING TO STONE',
        body: '老矿工敲一敲岩壁，听回声的长短就知道里面有没有矿。这份本事一代代传下来，也成了部族里最受敬重的手艺。',
      },
      {
        title: '鼓点与劳作',
        en: 'DRUMS AT WORK',
        body: '回声之子干活时爱敲鼓，鼓点一起，采掘、搬运与修栈道的节奏就整齐了。孩子们围着鼓学打拍子，长大后再把拍子教给更小的孩子。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:xilonen', 'character:iansan'],
      spots: ['spot:natlan-stadium'],
      cultures: ['culture:natlan-clans', 'culture:natlan-flame'],
    },
  },

  'spot:natlan-nightwind': {
    type: 'spot',
    id: 'spot:natlan-nightwind',
    region: 'natlan',
    slug: 'natlan-nightwind',
    name: '烟谜主',
    en: 'Masters of the Night-Wind',
    glyph: '夜',
    symbol: 'smoke',
    summary: '深居山谷的部族，向夜风与夜神问卜，烟雾缭绕的仪式是他们的传统。',
    description:
      '烟谜主栖息在夜色笼罩的山谷里，屋舍顺着岩坡层层升起，紫蓝色的灯火与袅袅的香烟把整片聚落衬得像一场长梦。他们信奉夜神，善于占卜与灵魂的学问，是纳塔最神秘的部族。',
    keywords: ['夜神', '山谷', '占卜', '香烟'],
    image: D + 'natlan-nightwind.webp',
    imageAlt: '烟谜主的夜色聚落，紫蓝色灯火映着山谷里的高台与屋宇',
    imageCredit: '烟谜主的夜色聚落 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '夜色里的谷地',
        en: 'VALLEY OF NIGHT',
        body: '山谷背阴，日头落得早也升得晚。烟谜主的屋宇沿坡铺开，夜里点起紫蓝色的灯，远远望去像一簇不会熄灭的幽火。',
      },
      {
        title: '夜神的信仰',
        en: 'THE NIGHT REALM',
        body: '烟谜主相信死去的灵魂会归于夜神之国。他们在高台上焚香、诵念，与看不见的力量对话，也替人问吉凶。',
      },
      {
        title: '占卜与烟',
        en: 'SMOKE & OMENS',
        body: '升起的香烟是他们解读预兆的方式：烟的直与曲、聚与散，都藏着话。来求问的人坐在台下，安静地等一句答复。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:ororon', 'character:citlali'],
      spots: ['spot:natlan-stadium'],
      cultures: ['culture:natlan-songs'],
    },
  },

  'spot:natlan-flowerfeather': {
    type: 'spot',
    id: 'spot:natlan-flowerfeather',
    region: 'natlan',
    slug: 'natlan-flowerfeather',
    name: '花羽会',
    en: 'Flower-Feather Clan',
    glyph: '羽',
    symbol: 'wing',
    summary: '驾驭绒翼龙的部族，悬崖上的巢居是他们的家，羽翼划过长空是纳塔最自由的风景。',
    description:
      '花羽会驻守在纳塔最高的崖壁上，与绒翼龙比邻而居。他们的屋舍与栖架搭在悬崖边，彩色的热气球与绒翼龙的身影一起升上天空；驾驭飞行的本事，是部族最引以为傲的传统。',
    keywords: ['绒翼龙', '悬崖', '飞行', '热气球'],
    image: D + 'natlan-flowerfeather.webp',
    imageAlt: '花羽会的悬崖聚落，热气球与绒翼龙的巢架悬在高空栈道旁',
    imageCredit: '花羽会的悬崖聚落 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '悬崖上的家',
        en: 'NESTS ON THE CLIFFS',
        body: '花羽会的屋子几乎贴着悬崖边缘修建，栏杆之外就是直落千尺的云海。屋旁搭着绒翼龙的栖架，清晨能听见它们磨翅与啼鸣的声响。',
      },
      {
        title: '与绒翼龙同行',
        en: 'RIDING THE WINGED',
        body: '绒翼龙是花羽会最重要的伙伴，既是坐骑也是家人。族里的孩子从学会站稳开始就接触龙背，长大后在气流里飞行，就像走路一样自然。',
      },
      {
        title: '乘风向远',
        en: 'BEYOND THE CLIFF',
        body: '热气球与绒翼龙载着他们越过山谷、送信、搜寻迷路的旅人。崖顶的风从来不温柔，可花羽会的人说：正是这阵风，把他们带到世界的高处。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:chasca', 'character:ifa'],
      spots: ['spot:natlan-stadium'],
      cultures: ['culture:natlan-clans'],
    },
  },

  // ── 人文志（三条） ──
  'culture:natlan-clans': {
    type: 'culture',
    id: 'culture:natlan-clans',
    region: 'natlan',
    slug: 'natlan-clans',
    name: '六大部族',
    en: 'Six Great Clans',
    glyph: '族',
    symbol: 'arena',
    summary: '回声之子、流泉之众、悬木人、烟谜主、花羽会与沃陆之邦，六族各守山谷与平原，共同组成纳塔。',
    description:
      '纳塔没有大一统的都城，而是由六大部族共同维系的国度：回声之子守矿脉，流泉之众守海湾，悬木人守峡谷，烟谜主守夜谷，花羽会守高崖，沃陆之邦守丰饶的山坡。六族的旗号不同，血脉与信念却连成一体。',
    keywords: ['六大部族', '部族联盟', '纳塔'],
    image: D + 'natlan-clans.webp',
    imageAlt: '纳塔的广袤山地与彩绘绝壁，各部族的聚落散落其间',
    imageCredit: '纳塔的山地与部族聚落 · 《原神》官网地区主视觉',
    imageSource: CREDIT_ART,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '各守一方',
        en: 'SIX TERRITORIES',
        body: '六族各有自己的山地、水岸与矿脉，也各有拿手的本领：听石、驾龙、滑索、占夜、引泉与耕作。彼此的技艺互补，才撑起了纳塔的日常。',
      },
      {
        title: '共同的圣火',
        en: 'ONE SACRED FLAME',
        body: '各部族都把圣火当作共同的象征。每逢盛事，族人们带着旗号来到圣火竞技场，围着同一团火比试、歌唱、交换消息。',
      },
      {
        title: '不分彼此的纳塔',
        en: 'ONE NATION',
        body: '六族之间有过争执，也有过盟约；当外来的威胁逼近时，他们总会放下分歧，站到同一面旗下的。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:mavuika', 'character:kinich', 'character:mualani', 'character:xilonen', 'character:chasca'],
      spots: [
        'spot:natlan-stadium',
        'spot:natlan-canopy',
        'spot:natlan-springs',
        'spot:natlan-echoes',
        'spot:natlan-nightwind',
        'spot:natlan-flowerfeather',
      ],
      cultures: ['culture:natlan-flame', 'culture:natlan-songs'],
    },
  },

  'culture:natlan-flame': {
    type: 'culture',
    id: 'culture:natlan-flame',
    region: 'natlan',
    slug: 'natlan-flame',
    name: '圣火与燃素',
    en: 'Sacred Flame & Phlogiston',
    glyph: '焰',
    symbol: 'arena',
    summary: '燃素是纳塔独有的能量，圣火由它点燃，勇士的试炼与部族的祭祀都围绕圣火展开。',
    description:
      '纳塔的土地里流淌着「燃素」——一种其他国家见不到的能量，能点燃圣火，也能驱动机关与仪式。纳塔人围绕圣火建起竞技场、试炼与祭祀，认为圣火既照见人的勇气，也接引亡者的归途。',
    keywords: ['燃素', '圣火', '试炼', '祭祀'],
    image: D + 'natlan-flame.webp',
    imageAlt: '纳塔炽烈的红色岩柱与火盆，远处是依山而建的部族屋舍',
    imageCredit: '纳塔的红色岩地与火焰 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '燃素之地',
        en: 'PHLOGISTON',
        body: '纳塔的土壤与岩层里蕴含着燃素，喷涌时化作炽热的火与光。部族用它点燃圣火、烧制器物，也用它完成种种只在纳塔行得通的技艺。',
      },
      {
        title: '圣火的仪式',
        en: 'RITES OF THE FLAME',
        body: '点燃圣火、守护圣火、在圣火前宣誓，是纳塔人最重要的仪式。火光照亮的不只是祭坛，也照见每个人心里那点不肯低头的东西。',
      },
      {
        title: '试炼与远行',
        en: 'TRIALS AND VOYAGES',
        body: '想要代表部族出征，就得在圣火前通过试炼。胜者带着部族的旗号远行，身后是圣火与族人的目光。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:mavuika', 'character:xilonen'],
      spots: ['spot:natlan-stadium', 'spot:natlan-echoes'],
      cultures: ['culture:natlan-songs'],
    },
  },

  'culture:natlan-songs': {
    type: 'culture',
    id: 'culture:natlan-songs',
    region: 'natlan',
    slug: 'natlan-songs',
    name: '战歌与夜神',
    en: 'War Songs & Night Kingdom',
    glyph: '歌',
    symbol: 'arena',
    summary: '纳塔人以战歌送别牺牲的勇士，相信他们的灵魂会归于夜神之国，成为守护部族的力量。',
    description:
      '纳塔人不怕谈论死亡：战死的勇士会被唱进战歌，歌声沿着山谷传到夜神之国，让他们的名字不被遗忘。烟谜主掌夜神的祭祀，其他部族也相信，只要歌还在唱，逝去的人就仍在守护着纳塔。',
    keywords: ['战歌', '夜神之国', '送别', '灵魂'],
    image: D + 'natlan-songs.webp',
    imageAlt: '夜间的纳塔祭坛，紫蓝色的火光映着环形石阶与图腾',
    imageCredit: '夜色中的纳塔祭坛 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '为逝者而歌',
        en: 'SONGS FOR THE FALLEN',
        body: '纳塔人用战歌送别倒下的族人。歌声把他们的名字、他们做过的事一遍遍唱出来，让伤痛变成可以继续走下去的力量。',
      },
      {
        title: '夜神之国',
        en: 'THE NIGHT KINGDOM',
        body: '烟谜主相信灵魂会在夜神的国度里安歇。祭坛上的香烟与夜里的火光，是生者与亡者之间仍然相通的路。',
      },
      {
        title: '歌还在继续',
        en: 'THE SONG GOES ON',
        body: '年轻一代接过战歌，把新的名字唱进旧曲子里。对纳塔人来说，只要歌声不停，那些守护过部族的人就没有真正离开。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:mavuika', 'character:citlali', 'character:ororon'],
      spots: ['spot:natlan-stadium', 'spot:natlan-nightwind'],
      cultures: ['culture:natlan-flame'],
    },
  },
}
