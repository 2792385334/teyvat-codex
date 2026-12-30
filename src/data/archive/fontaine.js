// 枫丹档案实体（6 处风物地标 + 3 条人文志）
// 图片来源：《原神》官网「枫丹地理志」（米游社转载）游戏内实景；海露港为官网地区主视觉。

const D = '/assets/archive/fontaine/'
const CREDIT_GEO = '《原神》官网「枫丹地理志」（米游社转载）'
const CREDIT_HARBOR = '米游社@梓月夜 游戏内摄影'
const SRC_HARBOR = '米游社《【原摄】海露港港口夜景&日出》'

const shot = (file, caption, extra = {}) => ({
  src: D + file,
  alt: `${caption}（《原神》游戏内实景）`,
  caption,
  credit: `${caption} · 《原神》游戏内实景`,
  source: CREDIT_GEO,
  focalPoint: '50% 50%',
  ...extra,
})

export const fontaineEntities = {
  // ── 风物地标（六处） ──
  'spot:fontaine-court': {
    type: 'spot',
    id: 'spot:fontaine-court',
    region: 'fontaine',
    slug: 'fontaine-court',
    name: '枫丹廷',
    en: 'Court of Fontaine',
    glyph: '廷',
    symbol: 'palace',
    summary: '枫丹的首都，沫芒宫与露景泉广场沿水岸铺开，机关与齿轮在湿润的空气中运转。',
    description:
      '枫丹廷是枫丹的政治与水路中枢，整座城建在层层抬高的石台与水渠之上。城中的瓦萨里回廊、露景泉广场与沫芒宫构成最热闹的一线，巡轨船沿着水道把旅人送往城邦各处。',
    keywords: ['瓦萨里回廊', '沫芒宫', '水都', '巡轨船'],
    image: D + 'fontaine-court.webp',
    imageAlt: '枫丹廷的广场与喷泉，弧形石阶与铜蓝色建筑在晴空下层叠展开',
    imageCredit: '枫丹廷广场与巡轨船轨道 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '水上的都城',
        en: 'CITY ON THE WATER',
        body: '枫丹廷的街道被水渠与石阶分成好几层，建筑多用浅色石材与铜蓝色的金属装饰。水声、汽笛与咏叹调混在一起，是这座城最日常的背景音。',
      },
      {
        title: '瓦萨里回廊与沫芒宫',
        en: 'VASARI & PALAIS',
        body: '瓦萨里回廊是城中最热闹的街区，商铺与剧场沿街排开；沫芒宫则坐落在高处的广场尽头，是水神与枫丹最高机构的所在。',
      },
      {
        title: '巡轨船与水道',
        en: 'AQUABUSES',
        body: '巡轨船沿着架高的水道在城邦间往来，串起枫丹廷、歌剧院与周边区域。乘坐巡轨船看城，是旅人最容易记住枫丹的方式。',
      },
    ],
    gallery: [
      shot('fontaine-court.webp', '枫丹廷广场的喷泉与街景'),
      shot('fontaine-court-fleuve.webp', '枫丹廷地下的灰河，潜藏在澈光之下的浊影'),
    ],
    relations: {
      characters: ['character:furina', 'character:neuvillette', 'character:navia', 'character:charlotte'],
      spots: ['spot:fontaine-fountain', 'spot:fontaine-opera', 'spot:fontaine-meropide'],
      cultures: ['culture:fontaine-trials', 'culture:fontaine-prophecy'],
    },
  },

  'spot:fontaine-opera': {
    type: 'spot',
    id: 'spot:fontaine-opera',
    region: 'fontaine',
    slug: 'fontaine-opera',
    name: '欧庇克莱歌剧院',
    en: 'Opera Epiclese',
    glyph: '院',
    symbol: 'opera',
    summary: '审判与歌剧共用同一座舞台，台上的每一场审判都是一出剧目，全城的目光都聚焦于此。',
    description:
      '欧庇克莱歌剧院坐落在伊黎耶地区的湖畔，是枫丹最宏伟的建筑。穹顶之下，歌剧与审判共享同一座舞台：谕示裁定枢机在台后聆听，原告、被告、陪审与观众一同见证裁决。',
    keywords: ['歌剧院', '审判', '谕示裁定枢机', '舞台'],
    image: D + 'fontaine-opera.webp',
    imageAlt: '欧庇克莱歌剧院内部，拱顶与看台环绕着灯火通明的舞台',
    imageCredit: '欧庇克莱歌剧院内景 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '审判即戏剧',
        en: 'TRIAL AS THEATRE',
        body: '在枫丹，审判是最受瞩目的演出。检控、辩护与证词都带着舞台式的抑扬，台下坐满旁听的观众，而裁决由谕示裁定枢机在众目睽睽下给出。',
      },
      {
        title: '歌剧的舞台',
        en: 'THE STAGE',
        body: '不审案的日子，歌剧院上演歌剧与音乐剧。华丽的布景、机关与灯光把舞台托得如同幻境，能在这里登台是枫丹演员一生的梦想。',
      },
      {
        title: '谕示裁定枢机',
        en: 'ORATRICE MECHANIQUE D\u2019ANALYSE CARDINALE',
        body: '这台巨大的机关是枫丹审判的象征，据说它承载着水神的权柄与民众的信念。它给出的每一次「有罪」与「无罪」，都牵动着整座城邦的神经。',
      },
    ],
    gallery: [
      shot('fontaine-opera.webp', '欧庇克莱歌剧院的舞台与拱顶'),
      shot('fontaine-trials.webp', '审判席上方的穹顶与彩窗'),
    ],
    relations: {
      characters: ['character:furina', 'character:neuvillette', 'character:lyney', 'character:lynette'],
      spots: ['spot:fontaine-court'],
      cultures: ['culture:fontaine-trials', 'culture:fontaine-prophecy'],
    },
  },

  'spot:fontaine-fountain': {
    type: 'spot',
    id: 'spot:fontaine-fountain',
    region: 'fontaine',
    slug: 'fontaine-fountain',
    name: '露景泉',
    en: 'Fountain of Lucine',
    glyph: '泉',
    symbol: 'fountain',
    summary: '位于枫丹廷的喷泉，传说汇聚着水神的热爱与人们的愿望，人们在水边许愿、聆听。',
    description:
      '露景泉立在沫芒宫前的广场上，是枫丹廷的心脏。泉水从层层石盘中淌下，在阳光下泛着清蓝的光；人们相信泉水中汇集着水神对人们的爱，也汇集着人们许下的愿望，所以在水边投下硬币、低声祈愿。',
    keywords: ['喷泉', '许愿', '沫芒宫', '广场'],
    image: D + 'fontaine-lucine.webp',
    imageAlt: '沫芒宫前的露景泉广场，宏伟的浅色宫殿在晴空下展开',
    imageCredit: '露景泉与沫芒宫 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '城中的心泉',
        en: 'HEART OF THE COURT',
        body: '露景泉坐落在枫丹廷的广场中央，四周是商铺、长椅与来来往往的行人。不论早晚，泉边总有人驻足，投一枚硬币，或只是坐着听水声。',
      },
      {
        title: '许愿的习俗',
        en: 'WISHES IN THE WATER',
        body: '枫丹人说，露景泉会记住每一个愿望。孩子们踮着脚往水里丢硬币，大人则闭上眼把心事说给泉水听。',
      },
      {
        title: '泉与沫芒宫',
        en: 'BESIDE PALAIS MERMONIA',
        body: '广场尽头就是沫芒宫，水神的居所与枫丹的最高机构。泉水的流光与宫门的灯火在夜里接成一线，是枫丹廷最标志性的景色。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:furina', 'character:neuvillette', 'character:navia'],
      spots: ['spot:fontaine-court', 'spot:fontaine-opera'],
      cultures: ['culture:fontaine-prophecy'],
    },
  },

  'spot:fontaine-meropide': {
    type: 'spot',
    id: 'spot:fontaine-meropide',
    region: 'fontaine',
    slug: 'fontaine-meropide',
    name: '梅洛彼得堡',
    en: 'Fortress of Meropide',
    glyph: '堡',
    symbol: 'fortress',
    summary: '建在水下的要塞兼监狱，齿轮终日转动，犯人在此劳作，也在此生活。',
    description:
      '梅洛彼得堡是一座沉在海底的要塞，也是枫丹流放犯人的地方。巨大的穹顶把海水挡在外面，里面有自己的工坊、食堂、工厂与规矩；齿轮昼夜转动，日子久了，这里的人自有一套活法。',
    keywords: ['水下要塞', '监狱', '齿轮', '流放'],
    image: D + 'fontaine-meropide.webp',
    imageAlt: '梅洛彼得堡的穹顶大厅，厚重的铁梁与齿轮环绕着暖色灯光',
    imageCredit: '梅洛彼得堡的穹顶大厅 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '海底的要塞',
        en: 'UNDER THE SEA',
        body: '梅洛彼得堡沉在海底，厚重的穹顶与闸门把它与海水隔开。昏暗的走廊里布着管道与铁架，随时能听见齿轮转动的闷响。',
      },
      {
        title: '自己的规矩',
        en: 'ITS OWN LAWS',
        body: '在这里，犯人靠信用点换取生活所需，工坊里的劳作能攒下点数。狱方的规矩只有几条，剩下的事大多由堡内的「管理人」自己料理。',
      },
      {
        title: '齿轮与工厂',
        en: 'THE FOUNDRY',
        body: '堡垒深处是规模庞大的工厂，生产的零件与机关供给整个枫丹。有人说，枫丹城里的发条之所以日夜不停，有一半是这里的功劳。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:wriothesley', 'character:sigewinne', 'character:clorinde'],
      spots: ['spot:fontaine-court'],
      cultures: ['culture:fontaine-clockwork'],
    },
  },

  'spot:fontaine-institute': {
    type: 'spot',
    id: 'spot:fontaine-institute',
    region: 'fontaine',
    slug: 'fontaine-institute',
    name: '枫丹科学院',
    en: 'Fontaine Research Institute',
    glyph: '院',
    symbol: 'gear',
    summary: '研究动能与机关的科学机构，曾因一场事故被托上高空，废址如今成了被遗忘的实验场。',
    description:
      '枫丹动能工程科学研究院曾聚集了枫丹最聪明的头脑，专心研究动能、机关与能源。一场失控的实验把整片院区撕开、抛向半空，如今断壁残垣仍漂浮在云上，只有风与浮空机关守着一地的旧装置。',
    keywords: ['动能研究', '实验事故', '浮空废墟', '机关'],
    image: D + 'fontaine-institute.webp',
    imageAlt: '漂浮在云海之上的枫丹科学院废墟，断裂的建筑与管道悬在半空',
    imageCredit: '浮在云上的研究院废墟 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '动能的学问',
        en: 'THE SCIENCE OF MOTION',
        body: '科学院研究的是「如何让机关转起来、让机械动起来」：齿轮、发条、蒸气管与未知的能源核心。城里巡轨船与升降机的图纸，许多都出自这里。',
      },
      {
        title: '失控的事故',
        en: 'THE ACCIDENT',
        body: '一场实验没能被控制住，院区被撕成碎块抛上高空。事故之后，研究院被封闭，剩下的装置还在自己转动，仿佛仍在执行当天的实验。',
      },
      {
        title: '云上废址',
        en: 'RUINS ABOVE THE CLOUDS',
        body: '如今去往院址，只能看见悬空的断桥、歪斜的塔楼与缠成一团的管道。风穿过空荡荡的实验室，吹得纸张与指示牌哗哗作响。',
      },
    ],
    gallery: [
      shot('fontaine-institute.webp', '悬在云海之上的研究院废墟'),
      shot('fontaine-institute-ruin.webp', '断裂的建筑与浮在空中的实验装置'),
    ],
    relations: {
      characters: ['character:chevreuse', 'character:emilie'],
      spots: ['spot:fontaine-court'],
      cultures: ['culture:fontaine-clockwork'],
    },
  },

  'spot:fontaine-romaritime': {
    type: 'spot',
    id: 'spot:fontaine-romaritime',
    region: 'fontaine',
    slug: 'fontaine-romaritime',
    name: '海露港',
    en: 'Romaritime Harbor',
    glyph: '港',
    symbol: 'lift',
    summary: '枫丹对外的门户，升降梯与水道把旅人送往枫丹廷，海风里带着水汽与汽笛声。',
    description:
      '海露港是枫丹面向外海的门户，坐落在水边的岩岬与闸桥之间。远道而来的旅人在此下船，换乘升降梯与巡轨船前往枫丹廷；港口昼夜有汽笛与潮声，灯塔的光在夜里一直亮着。',
    keywords: ['门户', '升降梯', '灯塔', '汽笛'],
    image: D + 'fontaine-romaritime.webp',
    imageAlt: '晨光里的海露港，港口设施与高塔立在泛着金光的水面旁',
    imageCredit: `晨光中的海露港 · ${CREDIT_HARBOR}`,
    imageSource: SRC_HARBOR,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '水路的门户',
        en: 'THE GATEWAY',
        body: '从枫丹以外的地方来，最先抵达的往往就是海露港。船泊在栈桥边，货卸在码头上，旅人穿过闸口，才算真正踏进枫丹。',
      },
      {
        title: '升降梯与巡轨船',
        en: 'LIFTS & AQUABUSES',
        body: '港口高低落差极大，升降梯与巡轨船把旅客从码头送到高处的水道。第一次来的人常被这层层叠起的交通惊到——站内竟能同时看见码头、铁轨与云。',
      },
      {
        title: '海雾与灯塔',
        en: 'LIGHTHOUSE IN THE MIST',
        body: '入夜后灯塔的光在海面扫过，汽笛声从雾里传来。对晚归的船来说，那道光是回家路上最后也最安稳的一句话。',
      },
    ],
    gallery: [
      shot('fontaine-romaritime.webp', '晨光里的海露港', {
        credit: `晨光中的海露港 · ${CREDIT_HARBOR}`,
        source: SRC_HARBOR,
      }),
      shot('fontaine-romaritime-night.webp', '夜雾中的海露港灯塔', {
        credit: `夜色中的海露港 · ${CREDIT_HARBOR}`,
        source: SRC_HARBOR,
      }),
    ],
    relations: {
      characters: ['character:charlotte', 'character:freminet'],
      spots: ['spot:fontaine-court'],
      cultures: ['culture:fontaine-clockwork'],
    },
  },

  // ── 人文志（三条） ──
  'culture:fontaine-trials': {
    type: 'culture',
    id: 'culture:fontaine-trials',
    region: 'fontaine',
    slug: 'fontaine-trials',
    name: '审判与歌剧',
    en: 'Trials & Opera',
    glyph: '审',
    symbol: 'opera',
    summary: '在枫丹，审判即是最高形式的戏剧。歌剧院里，原被告、陪审与观众一同见证裁决。',
    description:
      '枫丹以「正义」为信条，审判被搬进了歌剧院。检控与辩护在台上唇枪舌剑，观众席上的旁听者也是演出的一部分；而谕示裁定枢机在最后给出裁决，让正义兼具仪式与表演。',
    keywords: ['审判', '歌剧', '旁听', '正义'],
    image: D + 'fontaine-trials.webp',
    imageAlt: '歌剧院的审判席与穹顶，彩窗投下肃穆的光',
    imageCredit: '审判席上方的穹顶 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '审判如戏',
        en: 'JUSTICE AS PERFORMANCE',
        body: '枫丹的审判开放旁听，市民以看戏的心情走进歌剧院。检控官、辩护人与证人在台上各有姿态，而真相就在这一场场对峙里被抽丝剥茧。',
      },
      {
        title: '谕示裁定枢机',
        en: 'THE ORATRICE',
        body: '这台巨大的机关被视为水神权柄的延伸，负责给出最终的「有罪」或「无罪」。枫丹人相信它不会出错，也依赖它带来的确定。',
      },
      {
        title: '正义的追问',
        en: 'WHAT IS JUSTICE',
        body: '当裁决与人心相违时，枫丹人开始追问：机关给出的结果，真的就是正义吗？这份追问，比任何一场审判都更接近枫丹的真心。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:furina', 'character:neuvillette', 'character:clorinde', 'character:wriothesley'],
      spots: ['spot:fontaine-opera', 'spot:fontaine-court'],
      cultures: ['culture:fontaine-prophecy'],
    },
  },

  'culture:fontaine-prophecy': {
    type: 'culture',
    id: 'culture:fontaine-prophecy',
    region: 'fontaine',
    slug: 'fontaine-prophecy',
    name: '水神与预言',
    en: 'Hydro Archon & Prophecy',
    glyph: '谕',
    symbol: 'fountain',
    summary: '水神以「正义」为理念守护枫丹，古老的预言与洪水的阴影曾长久笼罩这座水上之国。',
    description:
      '枫丹人相信水神芙卡洛斯守护着这个国度，也相信古老的预言：终有一日，海水将漫过大地，所有人都会被溶解、被审判。数百年来，每一代水神都在寻找让枫丹人渡过那场洪水的办法。',
    keywords: ['水神', '芙卡洛斯', '预言', '洪水'],
    image: D + 'fontaine-prophecy.webp',
    imageAlt: '沫芒宫与露景泉广场，水神的居所在晴空下庄严矗立',
    imageCredit: '沫芒宫与露景泉广场 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '水与正义',
        en: 'HYDRO & JUSTICE',
        body: '水神以「正义」为理念治理枫丹，水也贯穿了枫丹人的信仰与生活。泉水、审判与歌剧，都是同一种「清澈」的隐喻。',
      },
      {
        title: '古老的预言',
        en: 'THE PROPHECY',
        body: '预言说，枫丹人将迎来一场淹没一切的洪水，所有人都会在水中溶解。预言像悬在城邦头顶的阴影，让每一代执权者都惴惴不安。',
      },
      {
        title: '神的赌注',
        en: 'THE GOD\u2019S WAGER',
        body: '为了改写预言，水神将数百年的谋划押在一个人与一座剧院上。当洪水真的来临，枫丹人第一次用自己的眼睛去看：预言之外，还有没有别的路。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:furina', 'character:neuvillette', 'character:navia', 'character:clorinde'],
      spots: ['spot:fontaine-fountain', 'spot:fontaine-court', 'spot:fontaine-opera'],
      cultures: ['culture:fontaine-trials'],
    },
  },

  'culture:fontaine-clockwork': {
    type: 'culture',
    id: 'culture:fontaine-clockwork',
    region: 'fontaine',
    slug: 'fontaine-clockwork',
    name: '发条与机关',
    en: 'Clockwork & Automata',
    glyph: '机',
    symbol: 'gear',
    summary: '枫丹的街头遍布自动机关与发条装置，从升降梯到剧场布景，机械的轻响是日常的背景音。',
    description:
      '枫丹是提瓦特机关术最发达的国度。齿轮、发条与蒸汽驱动着巡轨船、升降梯与街头的自动机关，连剧场的布景都能自行换台；机械运转的轻响，几乎成了这座水都的呼吸。',
    keywords: ['发条', '机关术', '自动人形', '动能'],
    image: D + 'fontaine-clockwork.webp',
    imageAlt: '原野上行走的巨型发条机关，金属躯干与齿轮在草地间格外醒目',
    imageCredit: '原野上的发条机关 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '齿轮之城',
        en: 'CITY OF GEARS',
        body: '巡轨船沿着高架水道滑行，升降梯把行人送上高处的街区，街角的报时钟到点便奏起曲子。枫丹人早已习惯了身边总有齿轮在转。',
      },
      {
        title: '自动机关与人形',
        en: 'AUTOMATA',
        body: '枫丹的机关不止会动，有的还被做成会走路、会干活的人形。它们承担搬运、守卫与表演的工作，也让人忍不住问：它们算不算有「心」？',
      },
      {
        title: '科学与代价',
        en: 'THE PRICE OF SCIENCE',
        body: '动能研究曾是科学院的骄傲，直到那场失控的实验把院区抛上云天。枫丹人开始明白，让齿轮不停转动之前，得先想清楚要把它指向哪里。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:lyney', 'character:lynette', 'character:freminet', 'character:chevreuse'],
      spots: ['spot:fontaine-institute', 'spot:fontaine-romaritime'],
      cultures: ['culture:fontaine-trials'],
    },
  },
}
