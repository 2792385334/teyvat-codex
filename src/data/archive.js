// 七国「档案网络」实体注册表（蒙德在本文件内联，其余六国见 ./archive/*.js）。
//
// 每个实体都有统一的 id（`<type>:<slug>`，如 `spot:city` / `culture:knights` / `character:jean`），
// 页面卡片、地图节点、深链 hash（`#spot-city`）和详情层之间的跳转全部只认这一个 id。
//
// 实体字段：
//   type / id / region / slug / name / en / glyph / symbol
//   summary            一句话记忆点（卡片与详情抬头）
//   description        详情层的导语
//   keywords           关键词
//   sections[]         简洁分节介绍 { title, en, body }
//   image / imageAlt / imageCredit / imageSource / focalPoint
//                     封面实景图（缺省时卡片与详情层自动回退到现有 SVG 风物插画）
//   gallery[]          图集 { src, alt, caption, credit, source, focalPoint }
//   relations          关系 { characters: ['character:jean'], spots: [], cultures: [] }
//                      只需写一边：resolve 时会自动补齐反向关系并过滤掉不存在的引用。
import { characters } from './characters.js'
import { liyueEntities } from './archive/liyue.js'
import { inazumaEntities } from './archive/inazuma.js'
import { sumeruEntities } from './archive/sumeru.js'
import { fontaineEntities } from './archive/fontaine.js'
import { natlanEntities } from './archive/natlan.js'
import { snezhnayaEntities } from './archive/snezhnaya.js'

const M = '/assets/archive/mondstadt/'

const CREDIT_GEO = '《原神》官网「蒙德地理志」（米游社转载）'
const CREDIT_INTRO = '《原神》官网「蒙德」区域介绍（米游社转载）'
const CREDIT_WIND = '《原神》官方风花节活动资料 · 米游社原神观测枢'
const CREDIT_KEY = '《原神》官方地区主视觉'

const shot = (file, caption, extra = {}) => ({
  src: M + file,
  alt: `${caption}（《原神》游戏内实景）`,
  caption,
  credit: `${caption} · 《原神》游戏内实景`,
  source: CREDIT_GEO,
  focalPoint: '50% 50%',
  ...extra,
})

// 蒙德档案实体（6 处风物地标 + 3 条人文志 + 1 条延伸条目「四风守护」）
const mondstadtEntities = {
  // ── 风物地标（六处） ──
  'spot:city': {
    type: 'spot',
    id: 'spot:city',
    region: 'mondstadt',
    slug: 'city',
    name: '蒙德城',
    en: 'Mondstadt City',
    glyph: '城',
    symbol: 'city',
    summary: '建在果酒湖心岛上的自由之城，风车、城墙与西风大教堂撑起它的天际线。',
    description:
      '蒙德城是蒙德的中心，整座城建在果酒湖心的岛上。风车把风磨成面粉，也把自由磨进每一个寻常日子；石桥、街市、酒馆与教堂在这里层层叠叠，构成提瓦特北境最明亮的一座城。',
    keywords: ['湖心岛城', '风车群', '西风大教堂', '长桥'],
    image: M + 'city.webp',
    imageAlt: '从高空俯瞰果酒湖心的蒙德城，风车、城墙与湖面尽收眼底',
    imageCredit: '蒙德城远景 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '湖心岛与长桥',
        en: 'ISLAND CITY',
        body: '蒙德城四周环水，湖面本身就是天然的护城河。正门经由一座石桥与城外相连，桥的尽头是城门；岛的侧边另有一处小码头，船与货物从那里靠岸。',
      },
      {
        title: '风车与街市',
        en: 'WINDMILLS',
        body: '城门外和城中的风车群是旅人认路最好的地标。走进城门，木筋房屋沿着石阶一路向上，商铺、酒馆与冒险家协会的接待处沿街排开，风里总是混着麦酒与青草的气味。',
      },
      {
        title: '教堂与骑士团',
        en: 'CATHEDRAL',
        body: '全城最高处是西风大教堂，教堂前的广场上立着风神像。西风骑士团总部就设在大教堂旁，团长办公室、可莉的禁闭室与西风图书馆都在其中。',
      },
    ],
    gallery: [
      shot('city.webp', '湖心岛上的蒙德城全景', { source: CREDIT_GEO }),
      shot('city-hero.webp', '从高处俯瞰城墙、长桥与果酒湖', { source: '《原神》官网「世界」展示页' }),
      shot('windblume-street.webp', '风花节时分的蒙德街市', { source: CREDIT_WIND }),
      shot('cathedral.webp', '西风大教堂内景', { source: CREDIT_GEO }),
    ],
    relations: {
      characters: ['character:jean', 'character:amber', 'character:kaeya'],
      spots: ['spot:lake', 'spot:whisper'],
      cultures: ['culture:knights', 'culture:bards', 'culture:festivals'],
    },
  },

  'spot:lake': {
    type: 'spot',
    id: 'spot:lake',
    region: 'mondstadt',
    slug: 'lake',
    name: '果酒湖',
    en: 'Cider Lake',
    glyph: '湖',
    symbol: 'lake',
    summary: '环抱蒙德城的淡水湖，把整座城和它的倒影一起抱在怀里。',
    description:
      '果酒湖环绕蒙德城所在的湖心岛，湖水清澈见底。它既是城里的饮水，也是蒙德美酒的源头；晴日里湖面平静如镜，倒映着整座城与流云的影子。',
    keywords: ['环城淡水湖', '长桥', '酿酒水源'],
    image: M + 'lake.webp',
    imageAlt: '果酒湖宽阔的湖面，远处是蒙德城的轮廓与蓝天白云',
    imageCredit: '果酒湖 · 《原神》游戏内实景',
    imageSource: CREDIT_INTRO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '环城而过的淡水湖',
        en: 'FRESHWATER',
        body: '果酒湖是环绕蒙德城的天然淡水湖，宽广的湖面和粼粼的波光历经千百年不变，水澈见底、入口清冽甘甜。蒙德人的饮水与酿酒都离不开它。',
      },
      {
        title: '湖名与美酒',
        en: 'THE NAME',
        body: '湖名正来自城中最出名的美酒。湖畔的晨曦酒庄与城里的酿酒坊取用湖水，酿出的佳酿风靡整个提瓦特，「果酒湖」也因此成了蒙德的重要标志之一。',
      },
      {
        title: '长桥与天际线',
        en: 'THE BRIDGE',
        body: '进城的石桥横跨湖面，桥头正对城门外转动的风车群。从湖上看过去，城墙、风车与大教堂的尖顶连成一线，是全蒙德最常被画进明信片的风景。',
      },
    ],
    gallery: [
      shot('lake.webp', '果酒湖湖面远眺蒙德城', { source: CREDIT_INTRO }),
      shot('city.webp', '环湖而建的蒙德城', { source: CREDIT_GEO }),
      shot('city-hero.webp', '石桥、城墙与湖面', { source: '《原神》官网「世界」展示页' }),
    ],
    relations: {
      characters: ['character:diluc', 'character:venti'],
      spots: ['spot:city', 'spot:winery'],
      cultures: ['culture:bards', 'culture:festivals'],
    },
  },

  'spot:windrise': {
    type: 'spot',
    id: 'spot:windrise',
    region: 'mondstadt',
    slug: 'windrise',
    name: '风起地',
    en: 'Windrise',
    glyph: '树',
    symbol: 'tree',
    summary: '巨树静静伫立的原野，风在这里放慢脚步，等每一个赶路的人歇一歇。',
    description:
      '风起地是蒙德城外最平坦开阔的一片原野。原野中央的巨树据说由风神亲手栽下，永不止歇的细风洗濯着草木，也把英雄的名字与诗人的歌谣一同带向远方。',
    keywords: ['巨树', '风神像', '英雄的归处'],
    image: M + 'windrise.webp',
    imageAlt: '风起地开阔的原野与中央的巨树，天空湛蓝',
    imageCredit: '风起地 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '巨树与原野',
        en: 'THE GREAT TREE',
        body: '永不止歇的细风洗濯着这片原野，昔日的英雄留下的挺拔巨木在风中轻轻吟籁。这里视野开阔、魔物稀少，是旅人歇脚、冒险者整装的地方。',
      },
      {
        title: '风神像与歌谣',
        en: 'STATUE & SONGS',
        body: '巨树旁立着风神像。树下常能遇见弹琴的吟游诗人，也常能听见歌谣随风散开——在蒙德，诗歌与风从来不分家。',
      },
      {
        title: '英雄的归处',
        en: 'REST OF HEROES',
        body: '传说初代「蒲公英骑士」温妮莎在生命尽头自风起地登上天空岛。蒙德人因此把这里视作纪念英雄的地方，也把风起地写进了四风守护的故事里。',
      },
    ],
    gallery: [
      shot('windrise.webp', '风起地与巨树', { source: CREDIT_GEO }),
      shot('windblume-statue.webp', '风神像 · 巴巴托斯', { source: CREDIT_WIND }),
    ],
    relations: {
      characters: ['character:venti', 'character:jean'],
      spots: ['spot:city', 'spot:stormbearer'],
      cultures: ['culture:fourwinds', 'culture:bards'],
    },
  },

  'spot:stormbearer': {
    type: 'spot',
    id: 'spot:stormbearer',
    region: 'mondstadt',
    slug: 'stormbearer',
    name: '望风山地',
    en: 'Stormbearer Mountains',
    glyph: '山',
    symbol: 'mountain',
    summary: '蒙德北部的高地，长风常年不歇，登顶可以望见整座城邦。',
    description:
      '望风山地位于蒙德城以北，山势陡峭、长风不歇，是城邦北面的天然屏障。旧时这里设有眺望的哨位，山间台地上还散落着千风神殿的遗迹。',
    keywords: ['北部高地', '千风神殿', '望风与守望'],
    image: M + 'temple.webp',
    imageAlt: '望风山地高处的千风神殿遗迹，环形石台与残存的石柱',
    imageCredit: '千风神殿遗迹（望风山地）· 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '北部高地',
        en: 'THE HIGHLANDS',
        body: '望风山地居高临下，登顶可以望见蒙德城与果酒湖。旧时这里设有眺望的哨位，一有风暴或魔物的动静，便点燃烽火提醒城里。',
      },
      {
        title: '千风神殿',
        en: 'TEMPLE OF A THOUSAND WINDS',
        body: '山地高处的台地上散落着千风神殿的遗迹，环形剧场般的石构在风里沉默。石柱上还留着一句古老的格言：「风带来故事的种子，时间使之发芽。」',
      },
      {
        title: '望风的人',
        en: 'THE WATCHERS',
        body: '高地风大路陡，却是守望城邦的制高点。骑士团的巡逻队与冒险者常在此巡查，山风把他们的消息带回城里，也把城里的歌谣带上山来。',
      },
    ],
    gallery: [
      shot('temple.webp', '千风神殿遗迹，望风山地', { source: CREDIT_GEO }),
      shot('city.webp', '从高处俯瞰蒙德城', { source: CREDIT_GEO }),
    ],
    relations: {
      characters: ['character:jean', 'character:amber'],
      spots: ['spot:city', 'spot:whisper'],
      cultures: ['culture:fourwinds', 'culture:knights'],
    },
  },

  'spot:whisper': {
    type: 'spot',
    id: 'spot:whisper',
    region: 'mondstadt',
    slug: 'whisper',
    name: '低语森林',
    en: 'Whispering Woods',
    glyph: '林',
    symbol: 'forest',
    summary: '城外的静谧林野，风穿过枝叶，像有人在耳边低低地说话。',
    description:
      '低语森林就在蒙德城外，是从城门前往清泉镇与风起地时最先经过的一片林子。树叶的沙沙声在风中交相传递，正如它的名字一样，宛若有人在林间轻吟低语。',
    keywords: ['城外的林野', '风声如语', '林间小径'],
    image: M + 'whisper.webp',
    imageAlt: '低语森林的林间光影，玩家实拍：树影与藤蔓之间透出一条林间小径',
    imageCredit: '林间的低语森林 · 米游社@星屑帷幕 游戏内摄影',
    imageSource: '米游社《低语森林里的奇遇｜绮良良摄影》',
    focalPoint: '50% 45%',
    sections: [
      {
        title: '城外的林野',
        en: 'WOODS OUTSIDE THE GATE',
        body: '林野紧邻蒙德城外的大道，进出城门的旅人几乎都会从这里经过。林中树冠交叠、光影斑驳，鸟儿与昆虫的声响此起彼伏。',
      },
      {
        title: '风声如语',
        en: 'WHISPERING LEAVES',
        body: '地名来自林间的风声：枝叶摩挲，像有人压低了声音说话。孩子们相信林子里住着会说话的小精灵，吟游诗人也爱来这儿采风。',
      },
      {
        title: '林间小径',
        en: 'THE PATH',
        body: '小径穿过树林，路旁生着小灯草与甜甜花。对初到蒙德的旅人来说，这里是进城之前最后一段安静的路。',
      },
    ],
    gallery: [
      shot('whisper.webp', '低语森林的林间光影', {
        credit: '林间的低语森林 · 米游社@星屑帷幕 游戏内摄影',
        source: '米游社《低语森林里的奇遇｜绮良良摄影》',
        focalPoint: '50% 45%',
      }),
    ],
    relations: {
      characters: ['character:klee', 'character:venti'],
      spots: ['spot:city', 'spot:lake'],
      cultures: ['culture:bards'],
    },
  },

  'spot:winery': {
    type: 'spot',
    id: 'spot:winery',
    region: 'mondstadt',
    slug: 'winery',
    name: '晨曦酒庄',
    en: 'Dawn Winery',
    glyph: '庄',
    symbol: 'winery',
    summary: '晨雾还没散，葡萄已经把酒香先送来了。',
    description:
      '晨曦酒庄位于蒙德城西南方，是蒙德最大的葡萄酒庄。葡萄园沿缓坡层层铺开，庄园宅邸与酒窖坐落在高处，酒香随晨雾升起，也随商道飘向提瓦特各地。',
    keywords: ['葡萄园', '庄园宅邸', '佳酿'],
    image: M + 'winery.webp',
    imageAlt: '晨曦酒庄的葡萄园与庄园宅邸，远处是蒙德的群山',
    imageCredit: '晨曦酒庄 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '葡萄园与庄园',
        en: 'THE VINEYARD',
        body: '弥漫着葡萄的芬芳与醇厚的酒香，这里是蒙德酒业望族的庄园宅邸。葡萄园沿缓坡铺开，晨雾未散时，酒香已经先飘了出来。',
      },
      {
        title: '佳酿的去处',
        en: 'THE WINE',
        body: '酒庄代代传承蒙德的酿酒工艺：一部分酒运往蒙德城内销售，另一部分经城南商道销往各地。城中酒馆「天使的馈赠」的不少佳酿都出自这里。',
      },
      {
        title: '夜里的灯火',
        en: 'AFTER DARK',
        body: '入夜后庄园安静下来，葡萄垄在月色下延伸到远处，只剩酒窖里还亮着灯。庄园的主人迪卢克，也是蒙德人口中「晨曦的暗面」。',
      },
    ],
    gallery: [
      shot('winery.webp', '白日的葡萄园与庄园', { source: CREDIT_GEO }),
      shot('winery-night.webp', '月夜下的晨曦酒庄', { source: CREDIT_INTRO }),
    ],
    relations: {
      characters: ['character:diluc', 'character:kaeya', 'character:venti'],
      spots: ['spot:lake', 'spot:city'],
      cultures: ['culture:bards', 'culture:festivals'],
    },
  },

  // ── 人文志（三条 + 延伸核心条目「四风守护」） ──
  'culture:knights': {
    type: 'culture',
    id: 'culture:knights',
    region: 'mondstadt',
    slug: 'knights',
    name: '西风骑士团',
    en: 'Knights of Favonius',
    glyph: '守',
    summary: '蒙德的守护者：以自由为信念，维护城邦的秩序与每一个人的日常。',
    description:
      '西风骑士团是蒙德的四风守护当中的「西风之鹰」，以谦虚、诚信、自律的美德治理着蒙德，维护这里的和平、秩序与自由。对蒙德人来说，骑士团既是剑与盾，也是每天清晨照常升起的风车。',
    keywords: ['守护', '四风守护 · 西风之鹰', '西风图书馆', '代理团长'],
    image: M + 'library.webp',
    imageAlt: '西风骑士团总部内的西风图书馆，环形书架、阅览长桌与吊灯',
    imageCredit: '西风图书馆（骑士团总部）· 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '守护蒙德的剑与盾',
        en: 'SWORD AND SHIELD',
        body: '骑士团主要由大团长、副团长与下属的十支小队组成，调查、侦查、游击、后勤、骑兵各有分工。除了清扫荒野的魔物、守护城市与道路安全，最重要的职责是维护蒙德的秩序——节庆、税收与城防都在他们的打理之内。',
      },
      {
        title: '团长的传承',
        en: 'THE GRAND MASTER',
        body: '依照骑士团传统，被授予「狮子」或「狼」之名的骑士，将有一日成为引领众多骑士、竭力守护蒙德的大团长。如今大团长法尔伽率骑士远征在外，代理团长琴留守城中，主持骑士团的日常。',
      },
      {
        title: '总部与西风图书馆',
        en: 'HEADQUARTERS',
        body: '骑士团总部设在西风大教堂旁：二层有审讯大厅与阿贝多的炼金工坊，一层有团长办公室、可莉的禁闭室与图书馆的一部分，地下书库藏着北大陆最多的藏书。',
      },
      {
        title: '骑士团的同伴',
        en: 'THE COMPANIONS',
        body: '图书管理员丽莎负责整理藏书与保障药剂供应；骑兵队长凯亚总带着几分玩世不恭的笑意；「火花骑士」可莉是团里最令人头疼也最受宠爱的正式成员；见习骑士诺艾尔则一直梦想着正式受勋。',
      },
    ],
    gallery: [
      shot('library.webp', '西风图书馆 · 骑士团总部', { source: CREDIT_GEO }),
      shot('cathedral.webp', '西风大教堂内景', { source: CREDIT_GEO }),
      shot('windblume-street.webp', '风花节时分的蒙德街市', { source: CREDIT_WIND }),
    ],
    relations: {
      characters: ['character:jean', 'character:klee', 'character:kaeya'],
      spots: ['spot:city', 'spot:stormbearer'],
      cultures: ['culture:fourwinds', 'culture:festivals'],
    },
  },

  'culture:bards': {
    type: 'culture',
    id: 'culture:bards',
    region: 'mondstadt',
    slug: 'bards',
    name: '吟游诗人与酒馆',
    en: 'Bards & Taverns',
    glyph: '歌',
    summary: '歌谣与麦酒，是蒙德人最平常也最踏实的慰藉。',
    description:
      '在蒙德，诗歌与风从来不分家。吟游诗人抱着琴走街串巷，把英雄与凡人的故事唱给路过的人；而城中的酒馆则收留着歌声、消息与疲惫的旅人——「天使的馈赠」正是其中最有名的一家。',
    keywords: ['歌谣', '麦酒', '天使的馈赠', '竖琴'],
    image: M + 'bard.webp',
    imageAlt: '官方主视觉：吟游诗人温迪拨动竖琴，风与蒲公英在身旁飞舞',
    imageCredit: '蒙德 · 吟游诗人与竖琴主视觉',
    imageSource: CREDIT_KEY,
    focalPoint: '50% 45%',
    sections: [
      {
        title: '歌谣随风',
        en: 'SONGS ON THE WIND',
        body: '风起地的巨树下、教堂广场的风神像旁，都能听见吟游诗人拨动琴弦。风神巴巴托斯自己也常化作吟游诗人行走人间，把故事编进歌里，让它随风吹遍城邦。',
      },
      {
        title: '酒馆与麦酒',
        en: 'TAVERNS',
        body: '城中的「天使的馈赠」是远近闻名的酒馆：商人、骑士、冒险者与吟游诗人在这里交换消息，也在这里把一天的疲惫交给一杯麦酒。不少佳酿来自晨曦酒庄，也离不开果酒湖清冽的湖水。',
      },
      {
        title: '诗歌与传说',
        en: 'LEGENDS',
        body: '从风神与竖琴的传说到风花节上的情诗，诗歌在蒙德不只是消遣，也是人们记住历史的方式：旧蒙德的抗争、骑士团的誓言与英雄的归处，很大一部分都靠歌谣流传至今。',
      },
    ],
    gallery: [
      shot('bard.webp', '吟游诗人与竖琴 · 官方主视觉', { credit: '蒙德地区主视觉', source: CREDIT_KEY }),
      shot('windblume-street.webp', '城中的街市与酒馆', { source: CREDIT_WIND }),
      shot('windblume-statue.webp', '风神像前', { source: CREDIT_WIND }),
    ],
    relations: {
      characters: ['character:venti', 'character:diluc', 'character:kaeya'],
      spots: ['spot:city', 'spot:winery', 'spot:windrise'],
      cultures: ['culture:festivals', 'culture:fourwinds'],
    },
  },

  'culture:festivals': {
    type: 'culture',
    id: 'culture:festivals',
    region: 'mondstadt',
    slug: 'festivals',
    name: '风花节与佳酿节',
    en: 'Windblume & Weinlesefest',
    glyph: '庆',
    summary: '蒙德人用鲜花、微风与美酒庆祝自由与丰收，把日子过成了节庆。',
    description:
      '风花节与佳酿节是蒙德最具代表性的两个节庆：一个在春天把鲜花与情诗献给风神和心上人，一个在秋收后把新酿与歌声摆上长桌。对蒙德人来说，过节就是认真地把自由与丰盛过给彼此看。',
    keywords: ['风花节', '佳酿节', '风之花', '庆典挑战'],
    image: M + 'windblume-street.webp',
    imageAlt: '风花节期间的蒙德城街道，鲜花与彩旗装点着石阶与木筋房屋',
    imageCredit: '风花节街景 · 《原神》游戏内实景',
    imageSource: CREDIT_WIND,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '风花节',
        en: 'WINDBLUME',
        body: '每年春天，蒙德人用鲜花、草木与绸带装点街巷，向风神献上「风之花」，也把花送给心爱或重要的人。这个节日原本是为了纪念为自由抗争的英雄，后来渐渐成为属于自由与爱情的庆典。',
      },
      {
        title: '庆典上的玩法',
        en: 'CELEBRATION',
        body: '风花节期间有「风中万花」「百发百中」「风物之歌」等庆典挑战：有人乘着风之翼接取花球，有人拉弓击破气球，也有人像城里的吟游诗人一样弹奏风物之诗琴。',
      },
      {
        title: '佳酿节',
        en: 'WEINLESEFEST',
        body: '秋收之后，蒙德人以新酿与丰收感谢大地。酒庄打开酒窖，酒馆摆出长桌，歌声、麦酒与烤肉的香气从城里一直飘到湖边——这是属于丰收与感恩的节日。',
      },
    ],
    gallery: [
      shot('windblume-street.webp', '风花节街景', { source: CREDIT_WIND }),
      shot('windblume-statue.webp', '风神像与风花节装饰', { source: CREDIT_WIND }),
      shot('windblume-art.webp', '风花节时节的城市广场（官方插画）', { credit: '风花节主题插画', source: CREDIT_WIND }),
      shot('windblume-flowers.webp', '花丛中的风神像', { source: CREDIT_WIND }),
    ],
    relations: {
      characters: ['character:venti', 'character:jean', 'character:amber'],
      spots: ['spot:city', 'spot:winery', 'spot:windrise'],
      cultures: ['culture:bards', 'culture:knights', 'culture:fourwinds'],
    },
  },

  'culture:fourwinds': {
    type: 'culture',
    id: 'culture:fourwinds',
    region: 'mondstadt',
    slug: 'fourwinds',
    name: '四风守护',
    en: 'The Four Winds',
    glyph: '风',
    summary: '守护蒙德的四位风之眷属：西风之鹰、北风之狼、东风之龙与南风之狮。',
    description:
      '四风守护是蒙德人心中守护城邦的四种力量。它们既是传说里的化身，也各自对应着蒙德真实的守护者：骑士团、奔狼领的狼王、东风之龙特瓦林，以及初代蒲公英骑士温妮莎。',
    keywords: ['西风之鹰', '北风之狼', '东风之龙', '南风之狮'],
    image: M + 'windblume-statue.webp',
    imageAlt: '蒙德城西风大教堂广场上的风神巴巴托斯神像',
    imageCredit: '风神像 · 《原神》游戏内实景',
    imageSource: CREDIT_WIND,
    focalPoint: '50% 45%',
    sections: [
      {
        title: '四风从何而来',
        en: 'ORIGIN',
        body: '蒙德人相信，风神巴巴托斯把守护城邦的责任分给了四位风之眷属。它们分别与骑士团、奔狼领、东风之龙和初代蒲公英骑士相连，被统称为「四风守护」。',
      },
      {
        title: '西风之鹰与南风之狮',
        en: 'EAGLE & LION',
        body: '西风之鹰指西风骑士团——以谦虚、诚信、自律治理蒙德，是城邦的剑与盾。南风之狮则是初代「蒲公英骑士」温妮莎：她曾带领蒙德人推翻旧贵族，建立了西风骑士团。',
      },
      {
        title: '北风之狼与东风之龙',
        en: 'WOLF & DRAGON',
        body: '北风之狼是奔狼领的狼王安德留斯，与狼群一同守着北方的山林。东风之龙是曾与风神并肩的特瓦林——后来被称为「风魔龙」，在灾厄中与蒙德为敌，最终被旅行者与温迪唤醒。',
      },
      {
        title: '风神与四风',
        en: 'THE ANEMO ARCHON',
        body: '四位守护的风，归根到底都来自风神巴巴托斯：是他吹散冰雪、引入暖风，才有了今天的蒙德。教堂广场上的风神像，正是蒙德人献给风与自由的谢意。',
      },
    ],
    gallery: [
      shot('windblume-statue.webp', '风神像与西风大教堂', { source: CREDIT_WIND }),
      shot('cathedral.webp', '西风大教堂内景', { source: CREDIT_GEO }),
      shot('windrise.webp', '风起地的巨树 · 英雄的归处', { source: CREDIT_GEO }),
    ],
    relations: {
      characters: ['character:venti', 'character:jean', 'character:varka'],
      spots: ['spot:windrise', 'spot:city', 'spot:stormbearer'],
      cultures: ['culture:knights', 'culture:bards', 'culture:festivals'],
    },
  },
}

/** 七国全部档案实体：蒙德内联 + 其余六国各自成表 */
export const archiveEntities = {
  ...mondstadtEntities,
  ...liyueEntities,
  ...inazumaEntities,
  ...sumeruEntities,
  ...fontaineEntities,
  ...natlanEntities,
  ...snezhnayaEntities,
}

// ── 解析与关系图 ────────────────────────────────────────────────────────────

export const ARCHIVE_TYPES = {
  spot: { label: '风物地标', en: 'LANDMARK' },
  culture: { label: '人文志', en: 'CULTURE' },
  character: { label: '角色', en: 'CHARACTER' },
}

const charBySlug = new Map(characters.map((c) => [c.slug, c]))
const RELATION_KEYS = [
  ['characters', 'character'],
  ['spots', 'spot'],
  ['cultures', 'culture'],
]

/** 由 slug 取角色对象；不存在时返回 null（调用方据此安全跳过） */
export function findCharacter(slug) {
  return (slug && charBySlug.get(slug)) || null
}

/** `character:jean` → 'jean'；非角色 id 返回 '' */
export function characterSlugOf(id) {
  return typeof id === 'string' && id.startsWith('character:') ? id.slice(10) : ''
}

/** 统一 id → 深链 hash：`spot:city` → '#spot-city' */
export function hashOfEntityId(id) {
  return id ? `#${String(id).replace(':', '-')}` : ''
}

/** 深链 hash → 统一 id：'#culture-knights' → 'culture:knights'；不认识返回 '' */
export function entityIdFromHash(hash) {
  const raw = String(hash || '').replace(/^#/, '')
  const m = /^(spot|culture|character)-(.+)$/.exec(raw)
  if (!m) return ''
  try {
    return `${m[1]}:${decodeURIComponent(m[2])}`
  } catch {
    return `${m[1]}:${m[2]}`
  }
}

/** 某个 id 是否指向一个真实存在的档案对象（实体或角色） */
export function isKnownArchiveId(id) {
  if (!id) return false
  const slug = characterSlugOf(id)
  if (slug) return Boolean(findCharacter(slug))
  return Boolean(archiveEntities[id])
}

/** 按 id 取实体；未知 id 安全返回 null */
export function resolveArchiveEntity(id) {
  return (id && archiveEntities[id]) || null
}

/** 取某实体的原始关系（缺省为空数组） */
function explicitRelations(entity, type) {
  const list = entity?.relations?.[type]
  return Array.isArray(list) ? list : []
}

// 补全双向关系：A 的关系里写了 B，B 也会自动出现 A；同时过滤掉不存在的引用。
function buildGraph(entities) {
  const outgoing = new Map()
  for (const [id, entity] of Object.entries(entities)) {
    const sets = {}
    for (const [key, prefix] of RELATION_KEYS) {
      const valid = explicitRelations(entity, key).filter((ref) => {
        if (typeof ref !== 'string' || !ref.startsWith(prefix + ':')) return false
        return prefix === 'character' ? Boolean(findCharacter(characterSlugOf(ref))) : Boolean(entities[ref])
      })
      sets[key] = new Set(valid)
    }
    outgoing.set(id, sets)
  }
  // 反向补全：如果 B 的关系里提到 A，则 A 的关系里也一定出现 B。
  // 回边写进「按 A 自己的类型」对应的那一栏：地标 → spots，人文志 → cultures，角色不回边。
  for (const [id, sets] of outgoing) {
    const selfType = id.split(':')[0]
    const backKey = selfType === 'spot' ? 'spots' : selfType === 'culture' ? 'cultures' : ''
    if (!backKey) continue
    for (const [key, prefix] of RELATION_KEYS) {
      if (prefix === 'character') continue
      for (const ref of sets[key]) {
        const other = outgoing.get(ref)
        if (other) other[backKey].add(id)
      }
    }
  }
  return outgoing
}

let graphCache = null
function graph() {
  if (!graphCache) graphCache = buildGraph(archiveEntities)
  return graphCache
}

/** 两个方向的合并关系（只含存在的引用）。返回统一 id 数组 */
export function relatedIdsOf(id, key, entities = archiveEntities) {
  const g = entities === archiveEntities ? graph() : buildGraph(entities)
  const sets = g.get(id)
  if (!sets || !sets[key]) return []
  return [...sets[key]]
}

/**
 * 详情层直接消费的关联列表：全部解析成可渲染对象，未知引用被静默过滤（不抛错）。
 * 返回 { characters: [...], spots: [...], cultures: [...] }
 */
export function linksForEntity(entity, entities = archiveEntities) {
  const out = { characters: [], spots: [], cultures: [] }
  if (!entity || !entity.id) return out
  for (const [key, prefix] of RELATION_KEYS) {
    for (const ref of relatedIdsOf(entity.id, key, entities)) {
      if (prefix === 'character') {
        const character = findCharacter(characterSlugOf(ref))
        if (!character) continue
        out.characters.push({
          id: ref,
          slug: character.slug,
          name: character.name,
          en: character.en,
          sub: character.title || character.role || '',
          character,
        })
      } else {
        const target = entities[ref]
        if (!target) continue
        out[key].push({
          id: target.id,
          type: target.type,
          name: target.name,
          en: target.en,
          glyph: target.glyph || '',
          image: target.image || '',
          sub: target.type === 'spot' ? '风物地标' : '人文志',
        })
      }
    }
  }
  return out
}

/** 数据自检：列出指向不存在对象的引用（供开发/校验脚本使用） */
export function auditArchiveRelations(entities = archiveEntities) {
  const missing = []
  for (const [id, entity] of Object.entries(entities)) {
    for (const [key, prefix] of RELATION_KEYS) {
      for (const ref of explicitRelations(entity, key)) {
        const ok = prefix === 'character' ? Boolean(findCharacter(characterSlugOf(ref))) : Boolean(entities[ref])
        if (!ok) missing.push(`${id} → ${ref}`)
      }
    }
  }
  return missing
}

/** 实体的全部图集（没有 gallery 但有封面时，退回成单张封面） */
export function galleryOf(entity) {
  if (!entity) return []
  if (Array.isArray(entity.gallery) && entity.gallery.length) return entity.gallery
  if (!entity.image) return []
  return [
    {
      src: entity.image,
      alt: entity.imageAlt || entity.name,
      caption: entity.name,
      credit: entity.imageCredit || '',
      source: entity.imageSource || '',
      focalPoint: entity.focalPoint || '50% 50%',
    },
  ]
}
