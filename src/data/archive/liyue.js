// 璃月档案实体（6 处风物地标 + 3 条人文志）
// 图片来源：《原神》官网「璃月地理志」（米游社转载）游戏内实景；群玉阁、海灯节为米游社玩家实拍（已署名）。

const D = '/assets/archive/liyue/'
const CREDIT_GEO = '《原神》官网「璃月地理志」（米游社转载）'
const CREDIT_JADE = '米游社@是风忆压 游戏内摄影'
const CREDIT_LANTERN = '米游社@渊蔷薇 游戏内摄影'
const SRC_JADE = '米游社《原摄 地点：“群玉阁”【百日挑战26】》'
const SRC_LANTERN = '米游社《【原摄】海灯节原摄》'

const shot = (file, caption, extra = {}) => ({
  src: D + file,
  alt: `${caption}（《原神》游戏内实景）`,
  caption,
  credit: `${caption} · 《原神》游戏内实景`,
  source: CREDIT_GEO,
  focalPoint: '50% 50%',
  ...extra,
})

export const liyueEntities = {
  // ── 风物地标（六处） ──
  'spot:liyue-harbor': {
    type: 'spot',
    id: 'spot:liyue-harbor',
    region: 'liyue',
    slug: 'liyue-harbor',
    name: '璃月港',
    en: 'Liyue Harbor',
    glyph: '港',
    symbol: 'harbor',
    summary: '千帆云集的商港，飞檐与灯火沿着码头一路铺到山腰。',
    description:
      '璃月港是提瓦特最繁华的商港，也是岩王帝君与凡人共立契约的起点。依海而建的城区从码头层层叠上，绯云坡的商行、吃虎岩的市井与玉京台的官署，拼成港城最热闹的日常。',
    keywords: ['千帆商港', '绯云坡', '吃虎岩', '霄灯'],
    image: D + 'liyue-harbor.webp',
    imageAlt: '从高处俯瞰璃月港，港湾里泊着帆船，飞檐与山岩层层叠起',
    imageCredit: '璃月港全景 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 55%',
    sections: [
      {
        title: '千帆云集的港湾',
        en: 'THE HARBOR',
        body: '璃月港依海而建，码头从城口一路延伸，商船与画舫在这里靠岸。在无数契约规约之下，百货迭出、宝饷七国，这里是提瓦特商路的交汇点。',
      },
      {
        title: '绯云坡与吃虎岩',
        en: 'THE STREETS',
        body: '绯云坡商行林立、灯火长明，是商会的天下；吃虎岩则是更接地气的市井，饭馆、码头与民居挤在一处，被称作璃月港永远搏动的心脏。',
      },
      {
        title: '玉京台与霄灯',
        en: 'JADE TERRACE',
        body: '地势更高的玉京台倚着天衡山，七星与诸商会首脑在此议事。入夜后万盏霄灯自港城升起，把海面照成一条流动的星河。',
      },
    ],
    gallery: [
      shot('liyue-harbor.webp', '从高处俯瞰璃月港与港湾'),
      shot('liyue-harbor-feiyun.webp', '绯云坡的商街与红桥'),
      shot('liyue-harbor-chihu.webp', '吃虎岩的街市'),
    ],
    relations: {
      characters: ['character:ningguang', 'character:keqing', 'character:zhongli'],
      spots: ['spot:liyue-jade-chamber', 'spot:liyue-guili'],
      cultures: ['culture:liyue-contracts', 'culture:liyue-qixing', 'culture:liyue-lantern'],
    },
  },

  'spot:liyue-jade-chamber': {
    type: 'spot',
    id: 'spot:liyue-jade-chamber',
    region: 'liyue',
    slug: 'liyue-jade-chamber',
    name: '群玉阁',
    en: 'Jade Chamber',
    glyph: '阁',
    symbol: 'pavilion',
    summary: '以仙家机关托举于港城上空的楼阁，天权星的治所。',
    description:
      '群玉阁悬浮在璃月港上空，是七星中「天权」凝光的居所与议事之地。它曾为镇压海中魔神而坠毁，又由凝光重新筑起——再一次悬在云间。',
    keywords: ['浮空楼阁', '天权星', '仙家机关'],
    image: D + 'liyue-jade-chamber.webp',
    imageAlt: '夜色中的群玉阁，飞檐在星空下亮着灯火',
    imageCredit: `群玉阁夜景 · ${CREDIT_JADE}`,
    imageSource: SRC_JADE,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '悬于港城之上',
        en: 'ABOVE THE HARBOR',
        body: '群玉阁以仙家机关托举在半空，从港城抬头就能望见它飞檐层叠的轮廓。它既是天权星凝光的私邸，也是七星商议大事的地方。',
      },
      {
        title: '坠毁与重建',
        en: 'A SECOND CHAMBER',
        body: '为了镇压复起的魔神，凝光亲手将群玉阁砸向海面；风波平息之后，她又许下「大不了再砸一个」的话，把第二座群玉阁重新筑上云端。',
      },
      {
        title: '阁中收藏',
        en: 'TREASURES WITHIN',
        body: '阁中收藏着来自各国的珍奇与机关造物，也藏着凝光对璃月商路与契约的盘算。能登阁一叙，本身就是一种分量。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:ningguang', 'character:keqing', 'character:zhongli'],
      spots: ['spot:liyue-harbor'],
      cultures: ['culture:liyue-contracts', 'culture:liyue-qixing'],
    },
  },

  'spot:liyue-jueyun': {
    type: 'spot',
    id: 'spot:liyue-jueyun',
    region: 'liyue',
    slug: 'liyue-jueyun',
    name: '绝云间',
    en: 'Jueyun Karst',
    glyph: '云',
    symbol: 'peak',
    summary: '云海翻涌的群峰，仙人们的隐居之所。',
    description:
      '绝云间在璃月北部的群山深处，千百石峰与翻腾云霭之间传说有仙家寄寓。凡人难及的峰顶之上，古人立起石龛与望舒，把疑问与敬意都留给了云。',
    keywords: ['仙山', '云海', '石林'],
    image: D + 'liyue-jueyun.webp',
    imageAlt: '云雾翻涌的绝云间群峰，石峰隐在蓝色的云海里',
    imageCredit: '绝云间云海 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '千峰与云海',
        en: 'PEAKS IN THE MIST',
        body: '绝云间的山峰高耸如剑，云海终年在峰腰翻涌。传说仙家寄寓其间，是凡骨之躯难以企及的地方。',
      },
      {
        title: '华光林与南天门',
        en: 'HUAGUANG & NANTIANMEN',
        body: '华光林里石峰如亭阁般耸立，雾海如漩涡般吸引着凡人的目光；更深处还有沐着月光的奇树，根系一直通向地心。',
      },
      {
        title: '仙人与凡人',
        en: 'IMMORTALS & MORTALS',
        body: '古老的仙人们曾与岩王帝君立约守护璃月，后来陆续隐入尘烟。山道上偶尔还能遇到采药的樵夫，他们把仙人故事讲给过往的旅人。',
      },
    ],
    gallery: [
      shot('liyue-jueyun.webp', '绝云间的云海与群峰'),
      shot('liyue-huaguang.webp', '华光林：如亭阁般耸立的石峰'),
    ],
    relations: {
      characters: ['character:xiao', 'character:shenhe', 'character:xianyun'],
      spots: ['spot:liyue-wangshu', 'spot:liyue-chasm'],
      cultures: ['culture:liyue-contracts'],
    },
  },

  'spot:liyue-wangshu': {
    type: 'spot',
    id: 'spot:liyue-wangshu',
    region: 'liyue',
    slug: 'liyue-wangshu',
    name: '望舒客栈',
    en: 'Wangshu Inn',
    glyph: '栈',
    symbol: 'inn',
    summary: '立在荻花洲水泽上的高脚客栈，南来北往的旅人都在此歇脚。',
    description:
      '望舒客栈端坐于荻花洲南端，木楼以高脚支在水泽之上。它是商旅歇脚的地方，也是七星眼线的据点；据说楼阁是恋人共约赏月的胜地，连仙人偶尔也会来此沐浴月光。',
    keywords: ['高脚客栈', '荻花洲', '赏月'],
    image: D + 'liyue-wangshu.webp',
    imageAlt: '水泽之上的望舒客栈，木楼高脚立在芦苇与浅水之间',
    imageCredit: '望舒客栈 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '水泽上的客栈',
        en: 'INN ON THE MARSH',
        body: '客栈立在荻花洲的水泽之上，木栈道一直延伸到芦苇深处。南来北往的商旅在这里歇脚、换马、交换消息。',
      },
      {
        title: '客栈里的眼线',
        en: 'EYES AND EARS',
        body: '望舒客栈表面上做的是酒菜与住宿的生意，实际上也是七星布置在要道上的眼睛。博学的账房、殷勤的伙计，都未必只是账房和伙计。',
      },
      {
        title: '赏月胜处',
        en: 'MOONLIGHT',
        body: '入夜后水泽上只有风与月色，楼阁高处能望见远方的归离原。传说纵然贵为仙人，偶尔也会在这里坐上一夜。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:xiao', 'character:xiangling', 'character:yanfei'],
      spots: ['spot:liyue-guili', 'spot:liyue-jueyun'],
      cultures: ['culture:liyue-contracts', 'culture:liyue-qixing'],
    },
  },

  'spot:liyue-chasm': {
    type: 'spot',
    id: 'spot:liyue-chasm',
    region: 'liyue',
    slug: 'liyue-chasm',
    name: '层岩巨渊',
    en: 'The Chasm',
    glyph: '渊',
    symbol: 'chasm',
    summary: '深不见底的巨大矿坑，岩层之下埋着矿脉与更古老的秘密。',
    description:
      '层岩巨渊是提瓦特最著名的矿坑，也是璃月最重要的矿脉所在。巨大的环状岩层一路向下，地表是矿工们的脚手架，地下则是废弃的矿道与无名遗迹，深处曾有异变让总务司不得不封坑。',
    keywords: ['矿脉', '地下矿区', '无名遗迹'],
    image: D + 'liyue-chasm.webp',
    imageAlt: '层岩巨渊的地表景观：巨大的矿坑、脚手架与岩层',
    imageCredit: '层岩巨渊地面景观 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '巨渊之口',
        en: 'THE MOUTH',
        body: '层岩巨渊的入口被矿工们敬畏地称作「巨渊之口」。矿道沿着岩壁层层向下，钢索与木架在雾气里若隐若现。',
      },
      {
        title: '矿区与矿工',
        en: "MINERS' GROUNDS",
        body: '矿区一度是璃月最热闹的地方之一，琉璃晶砂与各种矿石从这里流向港城。后来地底的晶石异动，总务司下令封坑，许多矿道至今还留着当年的痕迹。',
      },
      {
        title: '地下的无名遗迹',
        en: 'BELOW',
        body: '地表之下藏着远比矿脉更古老的东西：倒悬的古城、无名遗迹与发着幽光的晶石。有人说，那是岩王帝君与若陀龙王死斗留下的旧战场。',
      },
    ],
    gallery: [
      shot('liyue-chasm.webp', '层岩巨渊的地表景观'),
      shot('liyue-chasm-outer.webp', '层岩巨渊外的中转站与矿场设施'),
    ],
    relations: {
      characters: ['character:xiao', 'character:zhongli', 'character:shenhe'],
      spots: ['spot:liyue-jueyun', 'spot:liyue-wangshu'],
      cultures: ['culture:liyue-contracts'],
    },
  },

  'spot:liyue-guili': {
    type: 'spot',
    id: 'spot:liyue-guili',
    region: 'liyue',
    slug: 'liyue-guili',
    name: '归离原',
    en: 'Guili Plains',
    glyph: '离',
    symbol: 'ruins',
    summary: '断壁残垣散落的平原，曾是繁华一时的旧都。',
    description:
      '归离原位于璃月港以西，曾是一座盛开着花、聚满人烟的繁华城集。美梦最终醒转，乐土毁于乱世，归人复离，只留下散落的石柱与残墙，在风里守着旧日的名字。',
    keywords: ['旧都', '遗迹', '石柱'],
    image: D + 'liyue-guili.webp',
    imageAlt: '归离原的开阔草地与散落的旧都遗迹',
    imageCredit: '归离原的旧都遗迹 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '旧都的轮廓',
        en: 'A LOST CAPITAL',
        body: '石柱与残墙沿着草坡铺开，依稀能辨认出城门的走向。曾经盛开着花、商旅云集的城集，如今只剩风穿过废墟的声音。',
      },
      {
        title: '归人与离人',
        en: 'COME AND GO',
        body: '「归离」二字说的是归人复离的旧事。乱世之后，城民四散他乡，只有荒草年复一年把断墙重新盖住。',
      },
      {
        title: '如今的平原',
        en: 'THE PLAINS TODAY',
        body: '现在的归离原是一片开阔的旷野，遗迹之间散着小灯草与野花。从璃月港去往沉玉谷的旅途，常常要穿过这片安静的土地。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:zhongli', 'character:xianyun', 'character:yun-jin'],
      spots: ['spot:liyue-harbor', 'spot:liyue-wangshu'],
      cultures: ['culture:liyue-contracts'],
    },
  },

  // ── 人文志（三条） ──
  'culture:liyue-contracts': {
    type: 'culture',
    id: 'culture:liyue-contracts',
    region: 'liyue',
    slug: 'liyue-contracts',
    name: '岩王帝君与契约',
    en: 'Contracts of the Geo Archon',
    glyph: '约',
    symbol: 'peak',
    summary: '璃月的立国之本：帝君与每一位璃月人立下契约，秩序由此而来。',
    description:
      '岩王帝君掌权三千七百年，以「契约」立国。商港的秩序、商会的规矩、市井的信用，都写在帝君与人立下的契约里；纵使岩王假死隐退，契约仍刻在每个璃月人的心里。',
    keywords: ['契约', '岩王帝君', '玉京台'],
    image: D + 'liyue-contracts.webp',
    imageAlt: '玉京台的宫阙与山石，昔日请仙典仪举行的地方',
    imageCredit: '玉京台 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '契约立国',
        en: 'CITY OF CONTRACTS',
        body: '传说岩王帝君与每一位璃月人立下契约，以契约规定秩序与信用。这份契约不是枷锁，而是璃月人引以为傲的传统——只要契约仍在，商港就能运转。',
      },
      {
        title: '请仙典仪',
        en: 'THE RITE OF DESCENSION',
        body: '每年帝君都会在玉京台赐下神谕，七星依谕治理璃月。仪式庄重而隆重，玉京台的香火与钟鼓是港城最受瞩目的一天。',
      },
      {
        title: '帝君隐退之后',
        en: 'AFTER THE LORD',
        body: '帝君「辞行」之后，璃月第一次不再有神明执政。港城经历了一年的动荡与考验，最终证明契约与人本身才是璃月真正的根基。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:zhongli', 'character:ningguang', 'character:keqing'],
      spots: ['spot:liyue-harbor', 'spot:liyue-guili'],
      cultures: ['culture:liyue-qixing', 'culture:liyue-lantern'],
    },
  },

  'culture:liyue-qixing': {
    type: 'culture',
    id: 'culture:liyue-qixing',
    region: 'liyue',
    slug: 'liyue-qixing',
    name: '七星与千岩军',
    en: 'Liyue Qixing & Millelith',
    glyph: '星',
    symbol: 'harbor',
    summary: '七星掌政务与商贸，千岩军自凡人中招募，以长枪与岩盾守护港城。',
    description:
      '璃月由「七星」共治：天枢、天璇、天玑、天权、玉衡、开阳、摇光各掌一职，分理政务与商贸。千岩军则是守卫港城与归离原的凡人军队，他们在层岩巨渊与魔神残渣前守了几百年。',
    keywords: ['七星', '千岩军', '月海亭'],
    image: D + 'liyue-qixing.webp',
    imageAlt: '绯云坡的商街与阶梯，商行林立、行人往来',
    imageCredit: '绯云坡商街 · 《原神》游戏内实景',
    imageSource: CREDIT_GEO,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '七星共治',
        en: 'THE QIXING',
        body: '天权星凝光掌商路与群玉阁，玉衡星刻晴主变革，其余各星分掌政务、礼典与律法。七星之名与星宿对应，在月海亭议事。',
      },
      {
        title: '千岩军',
        en: 'THE MILLELITH',
        body: '千岩军自凡人中招募，没有神之眼也照样握紧长枪。他们驻守岗哨、押运货物、清剿魔物，在层岩巨渊与归离原都留下过名字。',
      },
      {
        title: '月海亭',
        en: 'YUEHAI PAVILION',
        body: '月海亭设于玉京台，是七星与诸商会首脑议事的地方。璃月港的每一次税改、每一条商路，都在这里写成条款加印。',
      },
    ],
    gallery: [],
    relations: {
      characters: ['character:ningguang', 'character:keqing', 'character:ganyu'],
      spots: ['spot:liyue-harbor', 'spot:liyue-chasm'],
      cultures: ['culture:liyue-contracts'],
    },
  },

  'culture:liyue-lantern': {
    type: 'culture',
    id: 'culture:liyue-lantern',
    region: 'liyue',
    slug: 'liyue-lantern',
    name: '海灯节',
    en: 'Lantern Rite',
    glyph: '灯',
    symbol: 'harbor',
    summary: '以霄灯书写心愿放上夜空，纪念为守护璃月付出牺牲的英雄。',
    description:
      '每逢海灯节，璃月人都会制作霄灯，把心愿写在灯上放上夜空。灯火自港城升起，照亮的既是先人的名字，也是来年的祈愿——这一夜，所有归人与离人都在抬头。',
    keywords: ['霄灯', '灯会', '愿望'],
    image: D + 'liyue-lantern.webp',
    imageAlt: '海灯节夜的璃月港，灯火与明霄灯映亮山城',
    imageCredit: `海灯节灯火 · ${CREDIT_LANTERN}`,
    imageSource: SRC_LANTERN,
    focalPoint: '50% 50%',
    sections: [
      {
        title: '霄灯升空',
        en: 'LANTERNS AT NIGHT',
        body: '海灯节期间，璃月港的街巷与码头挂满灯火，人们把写着心愿的霄灯放上夜空。明霄灯立在广场中央，是整座港城最亮的一点。',
      },
      {
        title: '纪念与祈愿',
        en: 'REMEMBRANCE',
        body: '海灯节原本是为了纪念守护璃月的英雄，后来也成了活着的人互道祝福的节日。舞狮、灯谜与灯会，让整座港城接连热闹好几天。',
      },
      {
        title: '归乡的灯',
        en: 'A LIGHT FOR THE WAY HOME',
        body: '对远行的旅人来说，海灯节是一年里最想回港城的日子。只要抬头看见霄灯，就知道有人还在等你回来。',
      },
    ],
    gallery: [
      shot('liyue-lantern.webp', '海灯节夜的璃月港与明霄灯', {
        credit: `海灯节灯火 · ${CREDIT_LANTERN}`,
        source: SRC_LANTERN,
      }),
      shot('liyue-lantern-street.webp', '灯火里的街巷与舞狮', {
        credit: `海灯节街市 · ${CREDIT_LANTERN}`,
        source: SRC_LANTERN,
      }),
    ],
    relations: {
      characters: ['character:ningguang', 'character:xiangling', 'character:hutao', 'character:yaoyao'],
      spots: ['spot:liyue-harbor', 'spot:liyue-guili'],
      cultures: ['culture:liyue-contracts'],
    },
  },
}
