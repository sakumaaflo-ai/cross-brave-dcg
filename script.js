
const startButton = document.getElementById("start-button");

// キャラクターカードの共通データ。
// カードリストに記載されたカードを、ここへ追加していく。
const characterCardData = {
  reijiSpiral: {
    type: "character",
    name: "レイジ・スパイラル",
    groups: ["人間", "マイナ", "魔導士(A級)", "世界連盟", "魔導士協会"],
    health: 4,
    attack: 800,
    defense: 600,
    resources: { magic: 8 },
    effects: [{
      name: "氷結連弾",
      condition: "攻撃時",
      effectId: "damageAllEnemies1",
      cost: { magic: 2 },
      description: "敵全員に1ダメージを与える。"
    }]
  },
  murefaBergerne: {
    type: "character",
    name: "ムレファ・ベルジェーン",
    groups: ["エルフ", "魔導士(刻銘)", "魔道具技師", "魔導士協会"],
    health: 5,
    attack: 1000,
    defense: 900,
    resources: { magic: 9 },
    effects: [{
      name: "現代最強の魔導士",
      condition: "自分のメインフェイズ時",
      effectId: "searchMagicToolSkill",
      searchGroups: ["魔法", "魔道具"],
      description: "デッキから【魔法／魔道具】のスキル1枚を手札に加える。このターンこのキャラがそのスキルを使う場合、消費魔力を−1する。"
    }]
  },
  urmaloSaku: {
    type: "character",
    name: "ウルマロ・サク",
    groups: ["エルフ", "魔導士(A級)", "教師", "魔導士協会"],
    health: 4,
    attack: 500,
    defense: 600,
    resources: { magic: 6 },
    effects: [{
      name: "召喚のスペシャリスト",
      condition: "参戦時",
      search: {
        zones: ["deck", "retire"],
        nameIncludes: "召喚",
        heading: "デッキ・リタイアから手札に加えるカードを選択してください。"
      },
      description: "デッキ・リタイアから『召喚』1枚を手札に加える。"
    }]
  },
  nouzNome: {
    type: "character",
    name: "ノウズ・ノーム",
    groups: ["エルフ", "魔導士(刻銘)", "教師", "魔導士協会"],
    health: 5,
    attack: 1100,
    defense: 700,
    resources: { magic: 11 },
    effects: [{
      name: "千年の魔導士",
      condition: "自分のメインフェイズ時",
      search: {
        categories: [
          { cardType: "character", groups: ["魔導士協会"] },
          { cardType: "skill", groups: ["魔法"] }
        ],
        heading: "デッキから手札に加えるカードを選択してください。"
      },
      description: "デッキから【魔導士協会】のキャラ1体か【魔法】のスキル1枚を手札に加える。ベースが《私立マジポリア魔法学園》なら、どちらも手札に加えることができる。"
    }]
  },
  digramLao: {
    type: "character",
    name: "ディグラム・ラオ",
    groups: ["ヴァンプ", "魔導士(B級)", "教師", "魔導士協会"],
    health: 3,
    attack: 400,
    defense: 600,
    resources: { magic: 5 },
    effects: [
      {
        name: "魔法生物の研究",
        condition: "参戦時",
        search: { zones: ["deck"], cardType: "character", groups: ["魔法生物"], heading: "デッキから手札に加えるキャラを選択してください。" },
        description: "デッキから【魔法生物】のキャラ1体を手札に加える。"
      },
      {
        name: "再生能力",
        condition: "自分のメインフェイズ時",
        cost: { magic: 1 },
        description: "このキャラの体力を1回復する。"
      }
    ]
  },
  zuadLee: {
    type: "character",
    name: "ズアド・リー",
    groups: ["獣人", "学生", "魔導士", "魔導士協会"],
    health: 3,
    attack: 700,
    defense: 400,
    resources: { magic: 4 },
    effects: []
  },
  fusio: {
    type: "character",
    name: "フシオ",
    groups: ["ヴァンプ", "シナン", "アルケス", "クローン", "学生", "超能力者", "魔導士", "魔導士協会"],
    health: 4,
    attack: 800,
    defense: 600,
    resources: { magic: 4, heaven: 3 },
    effects: [{
      name: "危険な悪ガキ",
      effectId: "fusioDangerousBrat",
      condition: "自分のメインフェイズ時",
      cost: { magic: 1, heaven: 1 },
      description: "敵1体に2ダメージを与える。"
    }]
  },
  quiltLanzel: {
    type: "character",
    name: "キルト・ランゼル",
    groups: ["エルフ", "竜人", "チノイ", "学生", "魔導士", "魔導士協会"],
    health: 3,
    attack: 500,
    defense: 500,
    resources: { magic: 5 },
    effects: [{
      name: "恋する魔女っ子ギャル",
      condition: "参戦時",
      cost: { magic: 1 },
      search: { zones: ["deck"], cardType: "character", names: ["ウルマロ・サク"], heading: "デッキから手札に加えるキャラを選択してください。" },
      description: "デッキから『ウルマロ・サク』1体を手札に加える。"
    }]
  },
  minoaJarkis: {
    type: "character",
    name: "ミノア・ジャーキス",
    groups: ["エルフ", "レッカ", "マイナ", "セレーネ", "学生", "魔導士", "魔導士協会"],
    health: 4,
    attack: 1000,
    defense: 700,
    resources: { magic: 7 },
    effects: [{
      name: "気弱な天才",
      condition: "自分のメインフェイズ時",
      cost: { magic: 1 },
      search: { zones: ["deck"], cardType: "skill", groups: ["魔法"], heading: "デッキから手札に加えるスキルを選択してください。" },
      description: "デッキから【魔法】のスキル1枚を手札に加える。"
    }]
  },
  showSpiral: {
    type: "character",
    name: "ショウ・スパイラル",
    groups: ["人間", "レッカ", "マイナ", "学生", "魔導士", "魔道具技師", "魔導士協会"],
    health: 3,
    attack: 400,
    defense: 500,
    resources: { magic: 5 },
    effects: [{
      name: "真面目な秀才",
      condition: "参戦時",
      cost: { magic: 1 },
      search: { zones: ["deck", "retire"], cardType: "skill", groups: ["魔道具"], heading: "デッキ・リタイアから手札に加えるスキルを選択してください。" },
      description: "デッキ・リタイアから【魔道具】のスキル1枚を手札に加える。"
    }]
  },
  duesDreadnought: {
    type: "character",
    name: "ドゥーズ・ドレッドノート",
    groups: ["人間", "シュウ", "学生", "魔導士", "魔導士協会"],
    health: 5,
    attack: 400,
    defense: 700,
    resources: { magic: 2 },
    effects: [{
      name: "苛烈な学級長",
      condition: "自分のメインフェイズ時",
      cost: { magic: 1 },
      search: { zones: ["deck"], cardType: "character", allGroups: ["学生", "魔導士協会"], heading: "デッキから手札に加えるキャラを選択してください。" },
      description: "デッキから【学生】+【魔導士協会】のキャラ1体を手札に加える。"
    }]
  },
  blueCarbuncle: {
    type: "character",
    name: "青い宝石のカーバンクル",
    groups: ["魔法生物"],
    health: 2,
    attack: 100,
    defense: 100,
    resources: { magic: 6 },
    effects: [
      {
        name: "カーバンクルライト",
        condition: "自分のメインフェイズ時",
        cost: { magic: 1 },
        description: "自キャラ1体の体力を1回復する。"
      },
      {
        name: "奇跡の宝石",
        condition: "リタイア時",
        description: "自キャラ全員の魔力を2回復する。"
      }
    ]
  },
  sleepySheep: {
    type: "character",
    name: "ネムリヒツジ",
    groups: ["魔法生物"],
    health: 3,
    attack: 0,
    defense: 1200,
    resources: { magic: 4 },
    effects: [{
      name: "無限の眠り",
      condition: "自分のメインフェイズ時",
      description: "このキャラの体力を2回復する。"
    }]
  },
  secondContractorDarkArm: {
    type: "character",
    name: "第二の契約者ダークアーム",
    groups: ["使い魔"],
    health: 6,
    attack: 2200,
    defense: 1500,
    resources: {},
    entryCondition: "《使い魔の召喚》で魔力を3消費",
    effects: []
  },
  thirdContractorHammerGiant: {
    type: "character",
    name: "第三の契約者ハンマージャイアント",
    groups: ["使い魔"],
    health: 4,
    attack: 1800,
    defense: 500,
    resources: {},
    entryCondition: "《使い魔の召喚》で魔力を2消費",
    effects: []
  },
  tenthContractorDisasterBlaster: {
    type: "character",
    name: "第十の契約者ディザスターブラスター",
    groups: ["使い魔", "人間"],
    health: 5,
    attack: 2600,
    defense: 1000,
    resources: {},
    entryCondition: "《使い魔の召喚》で魔力を5消費",
    effects: []
  },

  "carda5afe863": {
    "type": "character",
    "name": "勇者メルト",
    "groups": [
      "風船族",
      "剣士",
      "メルト一行"
    ],
    "health": 3,
    "attack": 500,
    "defense": 500,
    "resources": {},
    "effects": [
      {
        "name": "勇者の旅立ち",
        "condition": "参戦時",
        "description": "デッキから【メルト一行】のキャラ1体を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**勇者メルト**\n\n【風船族／剣士／メルト一行】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**勇者の旅立ち**\n\n条件：参戦時\n\n効果：デッキから【メルト一行】のキャラ1体を手札に加える。\n\n**攻500 防500**"
  },
  "card87bee882": {
    "type": "character",
    "name": "勇者メルト-魔力覚醒-",
    "groups": [
      "風船族",
      "剣士",
      "メルト一行"
    ],
    "health": 5,
    "attack": 1200,
    "defense": 800,
    "resources": {
      "magic": 3
    },
    "growthCondition": "自キャラに『カガリ・スパイラル』がいる時、《勇者メルト》の上に重ねる。",
    "effects": [
      {
        "name": "魔力飛翔",
        "effectId": "meltMagicFlight",
        "condition": "自分のメインフェイズ時",
        "cost": { "magic": 1 },
        "costText": "魔力1",
        "description": "このターンこのキャラは2回攻撃できる。"
      }
    ],
    "sourceText": "grow up character\n\n**勇者メルト-魔力覚醒-**\n\n【風船族／剣士／メルト一行】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：自キャラに『カガリ・スパイラル』がいる時、《勇者メルト》の上に重ねる。\n\n**魔力飛翔**\n\n条件：自分のメインフェイズ時\n\n消費：魔力1\n\n効果：このターンこのキャラは2回攻撃できる。\n\n**攻1200 防800 魔力3**"
  },
  "card3fb1476e": {
    "type": "character",
    "name": "勇者メルト-完成態-",
    "groups": [
      "風船族",
      "魔獣",
      "天使",
      "剣士",
      "メルト一行"
    ],
    "health": 8,
    "attack": 3000,
    "defense": 2000,
    "resources": {
      "magic": 5,
      "heaven": 5,
      "nether": 5
    },
    "growthCondition": "体力2以下の《勇者メルト-魔力覚醒-》に重ねる。",
    "effects": [
      {
        "name": "融け合いし力",
        "effectId": "meltUltimatePower",
        "condition": "自分のメインフェイズ時",
        "cost": { "magic": 3, "heaven": 3, "nether": 3 },
        "costText": "魔力3／天力3／冥力3",
        "description": "敵を3体まで選んでリタイアさせる。"
      }
    ],
    "sourceText": "grow up character\n\n**勇者メルト-完成態-**\n\n【風船族／魔獣／天使／剣士／メルト一行】\n\n体力●●●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：体力2以下の《勇者メルト-魔力覚醒-》に重ねる。\n\n**融け合いし力**\n\n条件：自分のメインフェイズ時\n\n消費：魔力3／天力3／冥力3\n\n効果：敵を3体まで選んでリタイアさせる。\n\n**攻3000 防2000 魔力5 天力5 冥力5**"
  },
  "card995ce90d": {
    "type": "character",
    "name": "カガリ・スパイラル",
    "groups": [
      "人間",
      "レッカ",
      "世界連盟",
      "メルト一行",
      "紅炎流"
    ],
    "health": 6,
    "attack": 1300,
    "defense": 800,
    "resources": {
      "magic": 7
    },
    "effects": [
      {
        "name": "激烈紅蓮拳",
        "condition": "攻撃時",
        "effectId": "statModifier",
        "statChanges": [{ "target": "self", "stat": "attack", "amount": 500 }],
        "duration": "turn",
        "cost": { "magic": 1 },
        "costText": "魔力1",
        "description": "このターンこのキャラの攻撃力を+500する。"
      }
    ],
    "sourceText": "character\n\n**カガリ・スパイラル**\n\n【人間／レッカ／世界連盟／メルト一行／紅炎流】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n**激烈紅蓮拳**\n\n条件：攻撃時\n\n消費：魔力1\n\n効果：このターンこのキャラの攻撃力を+500する。\n\n**攻1300 防800 魔力7**"
  },
  "card84e528ac": {
    "type": "character",
    "name": "カガリ・スパイラル-真なる紅蓮-",
    "groups": [
      "人間",
      "レッカ",
      "世界連盟",
      "メルト一行",
      "紅炎流"
    ],
    "health": 7,
    "attack": 2800,
    "defense": 1900,
    "resources": {
      "magic": 10
    },
    "growthCondition": "魔力5以下の《カガリ・スパイラル》に重ねる。",
    "effects": [
      {
        "name": "真なる紅蓮拳",
        "condition": "攻撃時",
        "costText": "魔力4",
        "description": "その攻撃で与えるダメージが3倍になる。"
      }
    ],
    "sourceText": "grow up character\n\n**カガリ・スパイラル-真なる紅蓮-**\n\n【人間／レッカ／世界連盟／メルト一行／紅炎流】\n\n体力●●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：魔力5以下の《カガリ・スパイラル》に重ねる。\n\n**真なる紅蓮拳**\n\n条件：攻撃時\n\n消費：魔力4\n\n効果：その攻撃で与えるダメージが3倍になる。\n\n**攻2800 防1900 魔力10**"
  },
  "card5c79b559": {
    "type": "character",
    "name": "ハルクス・ジェン・フートラッド",
    "groups": [
      "人間",
      "アイドル",
      "メルト一行"
    ],
    "health": 5,
    "attack": 800,
    "defense": 700,
    "resources": {},
    "effects": [
      {
        "name": "謎の情報網",
        "effectId": "drawOneOnEntry",
        "condition": "参戦時",
        "description": "自分は1枚ドローする。"
      },
      {
        "name": "筋肉アイドル",
        "condition": "常時",
        "effectId": "continuousHulkLock",
        "description": "このキャラがいる限り、敵は防御力700以下の他の自キャラを攻撃できない。"
      }
    ],
    "sourceText": "character\n\n**ハルクス・ジェン・フートラッド**\n\n【人間／アイドル／メルト一行】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**謎の情報網**\n\n条件：参戦時\n\n効果：自分は1枚ドローする。\n\n**筋肉アイドル**\n\n条件：常時\n\n効果：このキャラがいる限り、敵は防御力700以下の他の自キャラを攻撃できない。\n\n**攻800 防700**"
  },
  "cardac312739": {
    "type": "character",
    "name": "アダー",
    "groups": [
      "人間",
      "ラプラス",
      "メルト一行"
    ],
    "health": 3,
    "attack": 200,
    "defense": 200,
    "resources": {
      "imagination": 8
    },
    "effects": [
      {
        "name": "夢想の絵筆",
        "condition": "自分のメインフェイズ時",
        "costText": "想像力2",
        "description": "自キャラ1体を選び、デッキからそのキャラが使用可能なスキル1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**アダー**\n\n【人間／ラプラス／メルト一行】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**夢想の絵筆**\n\n条件：自分のメインフェイズ時\n\n消費：想像力2\n\n効果：自キャラ1体を選び、デッキからそのキャラが使用可能なスキル1枚を手札に加える。\n\n**攻200 防200 想像力8**"
  },
  "carda2aba418": {
    "type": "character",
    "name": "クツミカ",
    "groups": [
      "竜人",
      "チノイ",
      "メルト一行"
    ],
    "health": 5,
    "attack": 1000,
    "defense": 500,
    "resources": {
      "magic": 6
    },
    "effects": [
      {
        "name": "竜憑依-竜の肉体",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力1",
        "description": "次のターン終了時までこのキャラの攻撃力と防御力を+1000する。"
      },
      {
        "name": "竜憑共鳴",
        "condition": "「竜憑依-竜の肉体」を使用したターン",
        "costText": "魔力4",
        "description": "次のターン終了時まで他の自キャラ全員の攻撃力と防御力を+500する。"
      }
    ],
    "sourceText": "character\n\n**クツミカ**\n\n【竜人／チノイ／メルト一行】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**竜憑依-竜の肉体**\n\n条件：自分のメインフェイズ時\n\n消費：魔力1\n\n効果：次のターン終了時までこのキャラの攻撃力と防御力を+1000する。\n\n**竜憑共鳴**\n\n条件：「竜憑依-竜の肉体」を使用したターン\n\n消費：魔力4\n\n効果：次のターン終了時まで他の自キャラ全員の攻撃力と防御力を+500する。\n\n**攻1000 防500 魔力6**"
  },
  "card3b717596": {
    "type": "character",
    "name": "ヴェルミリア・グランヴェーテ",
    "groups": [
      "ヴァンプ",
      "シナン",
      "夜の騎士団",
      "メルト一行"
    ],
    "health": 5,
    "attack": 600,
    "defense": 1000,
    "resources": {},
    "effects": [
      {
        "name": "再生能力",
        "condition": "自分のメインフェイズ時",
        "description": "このキャラの体力を3回復する。"
      },
      {
        "name": "変身能力",
        "condition": "自分のメインフェイズ時",
        "costText": "体力1",
        "description": "デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**ヴェルミリア・グランヴェーテ**\n\n【ヴァンプ／シナン／夜の騎士団／メルト一行】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**再生能力**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラの体力を3回復する。\n\n**変身能力**\n\n条件：自分のメインフェイズ時\n\n消費：体力1\n\n効果：デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。\n\n**攻600 防1000**"
  },
  "cardfbfb7dfa": {
    "type": "character",
    "name": "ライザー",
    "groups": [
      "魔人",
      "獣人",
      "巨人",
      "ルイン",
      "魔獄軍"
    ],
    "health": 10,
    "attack": 3000,
    "defense": 2200,
    "resources": {
      "magic": 50
    },
    "entryCondition": "リタイア・冥府に【魔獄軍】の自キャラが7体以上いる時",
    "effects": [
      {
        "name": "魔力光線",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力5",
        "description": "敵1体をリタイアさせる。"
      }
    ],
    "sourceText": "character\n\n**ライザー**\n\n【魔人／獣人／巨人／ルイン／魔獄軍】\n\n体力●●●●●●●●●●\n\nイラスト（正方形のフレーム）\n\n参戦条件：リタイア・冥府に【魔獄軍】の自キャラが7体以上いる時\n\n**魔力光線**\n\n条件：自分のメインフェイズ時\n\n消費：魔力5\n\n効果：敵1体をリタイアさせる。\n\n**攻3000 防2200 魔力50**"
  },
  "cardedd4115": {
    "type": "character",
    "name": "B2",
    "groups": [
      "魔獣",
      "双魔統",
      "魔獄軍"
    ],
    "health": 6,
    "attack": 1500,
    "defense": 700,
    "resources": {
      "magic": 8
    },
    "entryCondition": "リタイア・冥府に【魔獄軍】の自キャラが3体以上いる時",
    "effects": [
      {
        "name": "黒き鉄槌",
        "condition": "攻撃時",
        "costText": "魔力2",
        "description": "このターンこのキャラの攻撃力を+800する。"
      },
      {
        "name": "半身の憑依",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力5",
        "description": "敵1体の指揮権を得る。このターンこのキャラは攻撃できない。"
      }
    ],
    "sourceText": "character\n\n**B2**\n\n【魔獣／双魔統／魔獄軍】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n参戦条件:リタイア・冥府に【魔獄軍】の自キャラが3体以上いる時\n\n**黒き鉄槌**\n\n条件：攻撃時\n\n消費：魔力2\n\n効果：このターンこのキャラの攻撃力を+800する。\n\n**半身の憑依**\n\n条件：自分のメインフェイズ時\n\n消費：魔力5\n\n効果：敵1体の指揮権を得る。このターンこのキャラは攻撃できない。\n\n**攻1500 防700 魔力8**"
  },
  "carde6873a5e": {
    "type": "character",
    "name": "ダークファイア",
    "groups": [
      "魔人",
      "ヴァンプ",
      "シナン",
      "双魔統",
      "魔獄軍"
    ],
    "health": 7,
    "attack": 1600,
    "defense": 1000,
    "resources": {
      "magic": 8
    },
    "entryCondition": "リタイア・冥府に【魔獄軍】の自キャラが3体以上いる時",
    "effects": [
      {
        "name": "再生能力",
        "condition": "自分のメインフェイズ時",
        "description": "このキャラの体力を3回復する。"
      },
      {
        "name": "変身能力",
        "condition": "自分のメインフェイズ時",
        "costText": "体力1",
        "description": "デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**ダークファイア**\n\n【魔人／ヴァンプ／シナン／双魔統／魔獄軍】\n\n体力●●●●●●●\n\nイラスト（正方形のフレーム）\n\n参戦条件:リタイア・冥府に【魔獄軍】の自キャラが3体以上いる時\n\n**再生能力**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラの体力を3回復する。\n\n**変身能力**\n\n条件：自分のメインフェイズ時\n\n消費：体力1\n\n効果：デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。\n\n**攻1600 防1000 魔力8**"
  },
  "card2e1ea052": {
    "type": "character",
    "name": "バレット",
    "groups": [
      "魔人",
      "人間",
      "シュウ",
      "七落閻",
      "魔獄軍"
    ],
    "health": 6,
    "attack": 1800,
    "defense": 1800,
    "resources": {
      "magic": 7
    },
    "effects": [],
    "sourceText": "character\n\n**バレット**\n\n【魔人／人間／シュウ／七落閻／魔獄軍】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n**攻1800 防1800 魔力7**"
  },
  "carda59fe5": {
    "type": "character",
    "name": "インフェルノ",
    "groups": [
      "魔人",
      "人間",
      "マイナ",
      "魔導士",
      "七落閻",
      "魔獄軍"
    ],
    "health": 5,
    "attack": 1200,
    "defense": 600,
    "resources": {
      "magic": 7
    },
    "effects": [
      {
        "name": "瞬間移動",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力2",
        "description": "敵ベースに1ダメージを与える。このターンこのキャラは攻撃できない。"
      }
    ],
    "sourceText": "character\n\n**インフェルノ**\n\n【魔人／人間／マイナ／魔導士／七落閻／魔獄軍】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**瞬間移動**\n\n条件：自分のメインフェイズ時\n\n消費：魔力2\n\n効果：敵ベースに1ダメージを与える。このターンこのキャラは攻撃できない。\n\n**攻1200 防600 魔力7**"
  },
  "cardc53a09d": {
    "type": "character",
    "name": "ポンダー",
    "groups": [
      "魔人",
      "人間",
      "魔導士",
      "七落閻",
      "魔獄軍"
    ],
    "health": 5,
    "attack": 800,
    "defense": 800,
    "resources": {
      "magic": 9
    },
    "effects": [
      {
        "name": "魔獄軍の参謀",
        "condition": "参戦時",
        "description": "デッキから【魔獄軍】のカード1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**ポンダー**\n\n【魔人／人間／魔導士／七落閻／魔獄軍】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**魔獄軍の参謀**\n\n条件：参戦時\n\n効果：デッキから【魔獄軍】のカード1枚を手札に加える。\n\n**攻800 防800 魔力9**"
  },
  "cardfa16286b": {
    "type": "character",
    "name": "キュート",
    "groups": [
      "魔人",
      "人間",
      "アイドル",
      "七落閻",
      "魔獄軍"
    ],
    "health": 3,
    "attack": 1000,
    "defense": 600,
    "resources": {
      "magic": 7
    },
    "effects": [
      {
        "name": "魔ーきゅん突撃！",
        "effectId": "cuteSacrificeBeasts",
        "condition": "自分のメインフェイズ時",
        "cost": { "magic": 1 },
        "costText": "魔力1",
        "description": "【魔獣】の自キャラを任意の数だけリタイアさせる。リタイアさせた数だけ敵1体にダメージを与える。"
      },
      {
        "name": "炎のライブ",
        "effectId": "statModifier",
        "statChanges": [{ "target": "allAllies", "stat": "attack", "amount": 200 }],
        "duration": "turn",
        "condition": "攻撃時",
        "cost": { "magic": 2 },
        "costText": "魔力2",
        "description": "このターン自キャラ全員の攻撃力を+200する。"
      }
    ],
    "sourceText": "character\n\n**キュート**\n\n【魔人／人間／アイドル／七落閻／魔獄軍】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**魔ーきゅん突撃！**\n\n条件：自分のメインフェイズ時\n\n消費:魔力1\n\n効果：【魔獣】の自キャラを任意の数だけリタイアさせる。リタイアさせた数だけ敵1体にダメージを与える。\n\n**炎のライブ**\n\n条件：攻撃時\n\n消費：魔力2\n\n効果：このターン自キャラ全員の攻撃力を+200する。\n\n**攻1000 防600 魔力7**"
  },
  "cardd5008574": {
    "type": "character",
    "name": "チェイン",
    "groups": [
      "魔人",
      "獣人",
      "七落閻",
      "三牙鬼",
      "魔獄軍"
    ],
    "health": 4,
    "attack": 900,
    "defense": 500,
    "resources": {
      "magic": 8
    },
    "effects": [
      {
        "name": "妖艶なる鎖鎌",
        "condition": "攻撃時",
        "costText": "魔力1",
        "description": "このターン攻撃対象の防御力を−300する。"
      }
    ],
    "sourceText": "character\n\n**チェイン**\n\n【魔人／獣人／七落閻／三牙鬼／魔獄軍】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**妖艶なる鎖鎌**\n\n条件：攻撃時\n\n消費：魔力1\n\n効果：このターン攻撃対象の防御力を−300する。\n\n**攻900 防500 魔力8**"
  },
  "cardb3b0fb91": {
    "type": "character",
    "name": "トマホーク",
    "groups": [
      "魔人",
      "人間",
      "七落閻",
      "三牙鬼",
      "魔獄軍"
    ],
    "health": 5,
    "attack": 1400,
    "defense": 700,
    "resources": {
      "magic": 8
    },
    "effects": [
      {
        "name": "投げ斧の乱舞",
        "effectId": "tomahawkAllEnemies",
        "condition": "自分のメインフェイズ時",
        "cost": { "magic": 4 },
        "costText": "魔力4",
        "description": "このターンこのキャラは敵全員に1回ずつ攻撃できる。このターンこのキャラはスキルを使えない。"
      }
    ],
    "sourceText": "character\n\n**トマホーク**\n\n【魔人／人間／七落閻／三牙鬼／魔獄軍】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**投げ斧の乱舞**\n\n条件：自分のメインフェイズ時\n\n消費：魔力4\n\n効果：このターンこのキャラは敵全員に1回ずつ攻撃できる。このターンこのキャラはスキルを使えない。\n\n**攻1400 防700 魔力8**"
  },
  "cardb35986b2": {
    "type": "character",
    "name": "ダイザン",
    "groups": [
      "魔人",
      "巨人",
      "七落閻",
      "魔獄軍",
      "四鎋戦犯"
    ],
    "health": 7,
    "attack": 1300,
    "defense": 500,
    "resources": {
      "magic": 4
    },
    "effects": [
      {
        "name": "再生の呪い",
        "condition": "自分のメインフェイズ時",
        "description": "このキャラの体力を全回復する。"
      }
    ],
    "sourceText": "character\n\n**ダイザン**\n\n【魔人／巨人／七落閻／魔獄軍／四鎋戦犯】\n\n体力●●●●●●●\n\nイラスト（正方形のフレーム）\n\n**再生の呪い**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラの体力を全回復する。\n\n**攻1300 防500 魔力4**"
  },
  "cardf51a2051": {
    "type": "character",
    "name": "マヒア",
    "groups": [
      "魔人",
      "人間",
      "アルケス",
      "クローン",
      "超能力者",
      "魔獄軍"
    ],
    "health": 5,
    "attack": 1000,
    "defense": 900,
    "resources": {},
    "effects": [
      {
        "name": "周到な侵撃",
        "condition": "参戦時",
        "description": "デッキから【魔獣】のキャラ1体を手札に加える。"
      },
      {
        "name": "魔を纏う超能力",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力2／天力2",
        "description": "敵1体に3ダメージを与える。"
      }
    ],
    "sourceText": "character\n\n**マヒア**\n\n【魔人／人間／アルケス／クローン／超能力者／魔獄軍】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**周到な侵撃**\n\n条件：参戦時\n\n効果：デッキから【魔獣】のキャラ1体を手札に加える。\n\n**魔を纏う超能力**\n\n条件：自分のメインフェイズ時\n\n消費：魔力2／天力2\n\n効果：敵1体に3ダメージを与える。\n\n**攻1000 防900**"
  },
  "cardbdca79cb": {
    "type": "character",
    "name": "パンチャー",
    "groups": [
      "魔人",
      "人間",
      "魔獄軍"
    ],
    "health": 4,
    "attack": 700,
    "defense": 500,
    "resources": {
      "magic": 4
    },
    "effects": [
      {
        "name": "バレットへの忠誠",
        "condition": "自キャラに『バレット』がいる常時",
        "effectId": "continuousPuncherBuff",
        "description": "このキャラの攻撃力を+300する。"
      },
      {
        "name": "不可視の飛拳",
        "condition": "攻撃時",
        "costText": "魔力1",
        "description": "敵1体に1ダメージを与える。"
      }
    ],
    "sourceText": "character\n\n**パンチャー**\n\n【魔人／人間／魔獄軍】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**バレットへの忠誠**\n\n条件：自キャラに『バレット』がいる常時\n\n効果：このキャラの攻撃力を+300する。\n\n**不可視の飛拳**\n\n条件：攻撃時\n\n消費：魔力1\n\n効果：敵1体に1ダメージを与える。\n\n**攻700 防500 魔力4**"
  },
  "card5b8e39d5": {
    "type": "character",
    "name": "ヨハン・デッドリー",
    "groups": [
      "ヴァンプ",
      "シナン",
      "夜の騎士団"
    ],
    "health": 6,
    "attack": 1200,
    "defense": 500,
    "resources": {},
    "effects": [
      {
        "name": "再生能力",
        "condition": "自分のメインフェイズ時",
        "description": "このキャラの体力を2回復する。"
      },
      {
        "name": "団長権限",
        "condition": "『ヨハン・デッドリー』以外の【夜の騎士団】の自キャラがいる時",
        "description": "デッキから《ブラッドジュース》1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**ヨハン・デッドリー**\n\n【ヴァンプ／シナン／夜の騎士団】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n**再生能力**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラの体力を2回復する。\n\n**団長権限**\n\n条件：『ヨハン・デッドリー』以外の【夜の騎士団】の自キャラがいる時\n\n効果：デッキから《ブラッドジュース》1枚を手札に加える。\n\n**攻1200 防500**"
  },
  "card4331aedf": {
    "type": "character",
    "name": "ダリア・アンダーソン",
    "groups": [
      "ヴァンプ",
      "シナン",
      "夜の騎士団"
    ],
    "health": 4,
    "attack": 1000,
    "defense": 800,
    "resources": {},
    "effects": [
      {
        "name": "再生能力",
        "condition": "自分のメインフェイズ時",
        "description": "このキャラの体力を2回復する。"
      },
      {
        "name": "変身能力",
        "condition": "自分のメインフェイズ時",
        "costText": "体力1",
        "description": "デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**ダリア・アンダーソン**\n\n【ヴァンプ／シナン／夜の騎士団】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**再生能力**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラの体力を2回復する。\n\n**変身能力**\n\n条件：自分のメインフェイズ時\n\n消費：体力1\n\n効果：デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。\n\n**攻1000 防800**"
  },
  "card6820493f": {
    "type": "character",
    "name": "ピレッタ",
    "groups": [
      "天使",
      "人間",
      "剣士",
      "神兵隊"
    ],
    "health": 4,
    "attack": 1000,
    "defense": 500,
    "resources": {
      "heaven": 5
    },
    "effects": [
      {
        "name": "全力の断撃",
        "condition": "参戦時",
        "costText": "天力3",
        "description": "敵1体に2ダメージを与える。"
      }
    ],
    "sourceText": "character\n\n**ピレッタ**\n\n【天使／人間／剣士／神兵隊】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**全力の断撃**\n\n条件：参戦時\n\n消費：天力3\n\n効果：敵1体に2ダメージを与える。\n\n**攻1000 防500 天力5**"
  },
  "card3f8138e1": {
    "type": "character",
    "name": "ピレッタ-救世の覚悟-",
    "groups": [
      "天使",
      "人間",
      "剣士",
      "神兵隊"
    ],
    "health": 6,
    "attack": 2100,
    "defense": 1700,
    "resources": {
      "heaven": 9
    },
    "growthCondition": "敵1体以上を攻撃でリタイアさせた状態の《ピレッタ》に重ねる。",
    "effects": [
      {
        "name": "開花した才",
        "condition": "自分のメインフェイズ時",
        "costText": "天力1",
        "description": "デッキから【天技】のスキル1枚を手札に加える。"
      },
      {
        "name": "救世の聖剣",
        "condition": "攻撃時",
        "costText": "天力2",
        "description": "このターンこのキャラの攻撃力を+500する。攻撃対象が【魔人／魔獣】のキャラなら、さらに+1000する。"
      }
    ],
    "sourceText": "grow up character\n\n**ピレッタ-救世の覚悟-**\n\n【天使／人間／剣士／神兵隊】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：敵1体以上を攻撃でリタイアさせた状態の《ピレッタ》に重ねる。\n\n**開花した才**\n\n条件：自分のメインフェイズ時\n\n消費：天力1\n\n効果：デッキから【天技】のスキル1枚を手札に加える。\n\n**救世の聖剣**\n\n条件：攻撃時\n\n消費：天力2\n\n効果：このターンこのキャラの攻撃力を+500する。攻撃対象が【魔人／魔獣】のキャラなら、さらに+1000する。\n\n**攻2100 防1700 天力9**"
  },
  "card4d788028": {
    "type": "character",
    "name": "知の神グノウ",
    "groups": [
      "天使",
      "人間",
      "六柱神"
    ],
    "health": 4,
    "attack": 500,
    "defense": 600,
    "resources": {
      "heaven": 5
    },
    "effects": [
      {
        "name": "知恵の象徴",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから【神兵隊／神官】のキャラ1体を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**知の神グノウ**\n\n【天使／人間／六柱神】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**知恵の象徴**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから【神兵隊／神官】のキャラ1体を手札に加える。\n\n**攻500 防600 天力5**"
  },
  "cardade848a9": {
    "type": "character",
    "name": "知の神官ファイブル",
    "groups": [
      "天使",
      "エルフ",
      "セレーネ",
      "剣士",
      "神官"
    ],
    "health": 6,
    "attack": 1100,
    "defense": 600,
    "resources": {
      "heaven": 8
    },
    "effects": [
      {
        "name": "神兵の指揮",
        "condition": "自分のメインフェイズ時",
        "costText": "天力2",
        "description": "このターン【神兵隊】の自キャラの攻撃力を+300する。"
      }
    ],
    "sourceText": "character\n\n**知の神官ファイブル**\n\n【天使／エルフ／セレーネ／剣士／神官】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n**神兵の指揮**\n\n条件：自分のメインフェイズ時\n\n消費：天力2\n\n効果：このターン【神兵隊】の自キャラの攻撃力を+300する。\n\n**攻1100 防600 天力8**"
  },
  "card8253f18b": {
    "type": "character",
    "name": "ロット",
    "groups": [
      "天使",
      "人間",
      "剣士",
      "神兵隊"
    ],
    "health": 5,
    "attack": 800,
    "defense": 700,
    "resources": {
      "heaven": 6
    },
    "effects": [
      {
        "name": "熟練の剣技",
        "condition": "防御時",
        "effectId": "reduceIncomingDamage1",
        "damageReduction": 1,
        "description": "その攻撃で受けるダメージを−1する。"
      }
    ],
    "sourceText": "character\n\n**ロット**\n\n【天使／人間／剣士／神兵隊】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**熟練の剣技**\n\n条件：防御時\n\n効果：その攻撃で受けるダメージを−1する。\n\n**攻800 防700 天力6**"
  },
  "cardf19613cc": {
    "type": "character",
    "name": "武の神ビア",
    "groups": [
      "天使",
      "エルフ",
      "セレーネ",
      "剣士",
      "六柱神"
    ],
    "health": 6,
    "attack": 2000,
    "defense": 1000,
    "resources": {
      "heaven": 10
    },
    "effects": [
      {
        "name": "武の極意",
        "condition": "【天技】のスキル使用時",
        "description": "消費する天力を−1する。"
      }
    ],
    "sourceText": "character\n\n**武の神ビア**\n\n【天使／エルフ／セレーネ／剣士／六柱神】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n**武の極意**\n\n条件：【天技】のスキル使用時\n\n効果：消費する天力を−1する。\n\n**攻2000 防1000 天力10**"
  },
  "card3ddee480": {
    "type": "character",
    "name": "環の神ピュシス",
    "groups": [
      "天使",
      "人間",
      "ディミウリア",
      "六柱神"
    ],
    "health": 5,
    "attack": 300,
    "defense": 900,
    "resources": {
      "heaven": 9
    },
    "effects": [
      {
        "name": "母なる自然",
        "condition": "自分のメインフェイズ時",
        "costText": "天力2",
        "description": "自キャラ1体の体力を2回復する。"
      }
    ],
    "sourceText": "character\n\n**環の神ピュシス**\n\n【天使／人間／ディミウリア／六柱神】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**母なる自然**\n\n条件：自分のメインフェイズ時\n\n消費：天力2\n\n効果：自キャラ1体の体力を2回復する。\n\n**攻300 防900 天力9**"
  },
  "card4f6971e3": {
    "type": "character",
    "name": "大神官ミゼロル",
    "groups": [
      "天使",
      "人間",
      "神官"
    ],
    "health": 5,
    "attack": 1300,
    "defense": 900,
    "resources": {
      "heaven": 10
    },
    "effects": [
      {
        "name": "創星神への忠誠",
        "condition": "《創星神》がいる時",
        "description": "次のターン終了時まで、このキャラの攻撃力と防御力を+500し、敵は《創星神》を攻撃できない。"
      }
    ],
    "sourceText": "character\n\n**大神官ミゼロル**\n\n【天使／人間／神官】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**創星神への忠誠**\n\n条件：《創星神》がいる時\n\n効果：次のターン終了時まで、このキャラの攻撃力と防御力を+500し、敵は《創星神》を攻撃できない。\n\n**攻1300 防900 天力10**"
  },
  "card485d10f9": {
    "type": "character",
    "name": "創星神",
    "groups": [
      "天使",
      "人間"
    ],
    "health": 3,
    "attack": 4000,
    "defense": 1000,
    "resources": {
      "heaven": 30
    },
    "entryCondition": "ベースの耐久値が2以下の時",
    "effects": [
      {
        "name": "神の結界",
        "condition": "参戦時",
        "costText": "天力10",
        "description": "次のターン敵は攻撃できない。このターンこのキャラは攻撃できない。"
      },
      {
        "name": "浄化",
        "condition": "自分のメインフェイズ時",
        "costText": "天力20・体力2",
        "description": "【魔人／魔獣】の敵全員を冥府に送る。このターンこのキャラは攻撃できない。"
      }
    ],
    "sourceText": "character\n\n**創星神**\n\n【天使／人間】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n参戦条件：ベースの耐久値が2以下の時\n\n**神の結界**\n\n条件：参戦時\n\n消費：天力10\n\n効果：次のターン敵は攻撃できない。このターンこのキャラは攻撃できない。\n\n**浄化**\n\n条件：自分のメインフェイズ時\n\n消費：天力20・体力2\n\n効果：【魔人／魔獣】の敵全員を冥府に送る。このターンこのキャラは攻撃できない。\n\n**攻4000 防1000 天力30**"
  },
  "cardb53d65de": {
    "type": "character",
    "name": "サイガ・ジャーキス",
    "groups": [
      "エルフ",
      "レッカ",
      "マイナ",
      "セレーネ",
      "剣士"
    ],
    "health": 4,
    "attack": 700,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "狂乱の狩人",
        "condition": "敵が自キャラより多い時",
        "description": "敵2体に1ダメージを与える。"
      }
    ],
    "sourceText": "character\n\n**サイガ・ジャーキス**\n\n【エルフ／レッカ／マイナ／セレーネ／剣士】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**狂乱の狩人**\n\n条件：敵が自キャラより多い時\n\n効果：敵2体に1ダメージを与える。\n\n**攻700 防400**"
  },
  "cardcd78910c": {
    "type": "character",
    "name": "サイガ・ジャーキス-魔導剣士-",
    "groups": [
      "エルフ",
      "レッカ",
      "マイナ",
      "セレーネ",
      "剣士",
      "魔導士(A級)"
    ],
    "health": 7,
    "attack": 1500,
    "defense": 1000,
    "resources": {
      "magic": 9
    },
    "growthCondition": "体力3以下の《サイガ・ジャーキス》に重ねる。",
    "effects": [
      {
        "name": "魔力を纏いし剣技",
        "condition": "攻撃時",
        "costText": "魔力1",
        "description": "このターンこのキャラの攻撃力を+500する。"
      }
    ],
    "sourceText": "grow up character\n\n**サイガ・ジャーキス-魔導剣士-**\n\n【エルフ／レッカ／マイナ／セレーネ／剣士／魔導士(A級)】\n\n体力●●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：体力3以下の《サイガ・ジャーキス》に重ねる。\n\n**魔力を纏いし剣技**\n\n条件：攻撃時\n\n消費：魔力1\n\n効果：このターンこのキャラの攻撃力を+500する。\n\n**攻1500 防1000 魔力9**"
  },
  "card73b2c103": {
    "type": "character",
    "name": "サイガ・ジャーキス-紅蓮の魔導剣士-",
    "groups": [
      "エルフ",
      "レッカ",
      "マイナ",
      "セレーネ",
      "剣士",
      "魔導士(A級)",
      "紫炎流"
    ],
    "health": 8,
    "attack": 2400,
    "defense": 1900,
    "resources": {
      "magic": 10
    },
    "growthCondition": "体力4以下の《サイガ・ジャーキス-魔導剣士-》に重ねる。",
    "effects": [
      {
        "name": "紅蓮剣・紫炎",
        "condition": "攻撃時",
        "costText": "魔力2",
        "description": "敵全員に3ダメージを与える。フィールドに『カイ・ルプス』がいるなら4ダメージになる。"
      }
    ],
    "sourceText": "grow up character\n\n**サイガ・ジャーキス-紅蓮の魔導剣士-**\n\n【エルフ／レッカ／マイナ／セレーネ／剣士／魔導士(A級)／紫炎流】\n\n体力●●●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：体力4以下の《サイガ・ジャーキス-魔導剣士-》に重ねる。\n\n**紅蓮剣・紫炎**\n\n条件：攻撃時\n\n消費：魔力2\n\n効果：敵全員に3ダメージを与える。フィールドに『カイ・ルプス』がいるなら4ダメージになる。\n\n**攻2400 防1900 魔力10**"
  },
  "card8d9dccec": {
    "type": "character",
    "name": "カイ・ルプス",
    "groups": [
      "エルフ",
      "セレーネ",
      "剣士"
    ],
    "health": 5,
    "attack": 1000,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "歪んだ友情",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから『サイガ・ジャーキス』1体を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**カイ・ルプス**\n\n【エルフ／セレーネ／剣士】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**歪んだ友情**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから『サイガ・ジャーキス』1体を手札に加える。\n\n**攻1000 防400**"
  },
  "carda52e1f24": {
    "type": "character",
    "name": "カイ・ルプス-魔人化-",
    "groups": [
      "魔人",
      "エルフ",
      "セレーネ",
      "剣士",
      "マウトの一団"
    ],
    "health": 6,
    "attack": 1600,
    "defense": 600,
    "resources": {
      "magic": 8
    },
    "growthCondition": "《悪魔の囁き》の効果で《カイ・ルプス》に重ねる。",
    "effects": [
      {
        "name": "魔力推進",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力1",
        "description": "このターン2回攻撃できる。"
      }
    ],
    "sourceText": "grow up character\n\n**カイ・ルプス-魔人化-**\n\n【魔人／エルフ／セレーネ／剣士／マウトの一団】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：《悪魔の囁き》の効果で《カイ・ルプス》に重ねる。\n\n**魔力推進**\n\n条件：自分のメインフェイズ時\n\n消費：魔力1\n\n効果：このターン2回攻撃できる。\n\n**攻1600 防600 魔力8**"
  },
  "card57362384": {
    "type": "character",
    "name": "カイ・ルプス-三日月の魔人-",
    "groups": [
      "魔人",
      "エルフ",
      "セレーネ",
      "剣士",
      "魔導士"
    ],
    "health": 7,
    "attack": 2200,
    "defense": 1500,
    "resources": {
      "magic": 10
    },
    "growthCondition": "フィールドの自キャラが1体の時、《カイ・ルプス-魔人化-》に重ねる。",
    "effects": [
      {
        "name": "魔法の体得",
        "condition": "成長時",
        "description": "デッキから【魔法】のスキル1枚を手札に加える。"
      },
      {
        "name": "蒼い三日月",
        "condition": "攻撃時",
        "costText": "魔力2",
        "description": "その攻撃で与えるダメージが3倍になる。"
      }
    ],
    "sourceText": "grow up character\n\n**カイ・ルプス-三日月の魔人-**\n\n【魔人／エルフ／セレーネ／剣士／魔導士】\n\n体力●●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：フィールドの自キャラが1体の時、《カイ・ルプス-魔人化-》に重ねる。\n\n**魔法の体得**\n\n条件：成長時\n\n効果：デッキから【魔法】のスキル1枚を手札に加える。\n\n**蒼い三日月**\n\n条件：攻撃時\n\n消費：魔力2\n\n効果：その攻撃で与えるダメージが3倍になる。\n\n**攻2200 防1500 魔力10**"
  },
  "carde95282ae": {
    "type": "character",
    "name": "レヘン",
    "groups": [
      "人間",
      "アルケス",
      "クローン",
      "超能力者"
    ],
    "health": 6,
    "attack": 1500,
    "defense": 900,
    "resources": {
      "heaven": 7
    },
    "effects": [
      {
        "name": "どーん！",
        "condition": "自分のメインフェイズ時",
        "costText": "天力1",
        "description": "敵全員に2ダメージ。このターンこのキャラは攻撃できない。"
      }
    ],
    "sourceText": "character\n\n**レヘン**\n\n【人間／アルケス／クローン／超能力者】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n**どーん！**\n\n条件：自分のメインフェイズ時\n\n消費：天力1\n\n効果：敵全員に2ダメージ。このターンこのキャラは攻撃できない。\n\n**攻1500 防900 天力7**"
  },
  "cardf5509d52": {
    "type": "character",
    "name": "ハク・スパイラル",
    "groups": [
      "人間",
      "レッカ",
      "マイナ",
      "魔導士(B級)",
      "白炎流"
    ],
    "health": 7,
    "attack": 2400,
    "defense": 1600,
    "resources": {
      "magic": 10
    },
    "entryCondition": "攻撃力1500以上の敵がいる時",
    "effects": [
      {
        "name": "地上最強の男",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから【レッカ】のスキルか《白の世界の最果て》1枚を手札に加える。"
      },
      {
        "name": "白炎流",
        "condition": "【レッカ】のスキル使用時",
        "description": "そのスキルで与えるダメージを+1する。"
      }
    ],
    "sourceText": "character\n\n**ハク・スパイラル**\n\n【人間／レッカ／マイナ／魔導士(B級)／白炎流】\n\n体力●●●●●●●\n\nイラスト（正方形のフレーム）\n\n参戦条件：攻撃力1500以上の敵がいる時\n\n**地上最強の男**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから【レッカ】のスキルか《白の世界の最果て》1枚を手札に加える。\n\n**白炎流**\n\n条件：【レッカ】のスキル使用時\n\n効果：そのスキルで与えるダメージを+1する。\n\n**攻2400 防1600 魔力10**"
  },
  "carddcb31915": {
    "type": "character",
    "name": "マリカ・マウト",
    "groups": [
      "人間",
      "マウトの一団"
    ],
    "health": 8,
    "attack": 2800,
    "defense": 1900,
    "resources": {
      "magic": 25,
      "nether": 10
    },
    "entryCondition": "ベースの耐久値が2以下の時",
    "effects": [
      {
        "name": "神出鬼没",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力5",
        "description": "このキャラを手札に戻す。"
      }
    ],
    "sourceText": "character\n\n**マリカ・マウト**\n\n【人間／マウトの一団】\n\n体力●●●●●●●●\n\nイラスト（正方形のフレーム）\n\n参戦条件：ベースの耐久値が2以下の時\n\n**神出鬼没**\n\n条件：自分のメインフェイズ時\n\n消費：魔力5\n\n効果：このキャラを手札に戻す。\n\n**攻2800 防1900 魔力25 冥力10**"
  },
  "cardddf66990": {
    "type": "character",
    "name": "レイボン・ラルバル",
    "groups": [
      "小人",
      "芸術家",
      "X-TUBER",
      "マウトの一団"
    ],
    "health": 4,
    "attack": 600,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "過激な活動者-ボンたむ",
        "condition": "攻撃時",
        "description": "敵全員に1ダメージを与える。"
      },
      {
        "name": "爆発こそ芸術だ",
        "condition": "自キャラ・敵のスキル使用時",
        "description": "そのスキルが【爆弾】なら、このキャラの攻撃力を+200する。【爆弾】以外なら、このキャラの防御力を+200する。"
      }
    ],
    "sourceText": "character\n\n**レイボン・ラルバル**\n\n【小人／芸術家／X-TUBER／マウトの一団】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**過激な活動者-ボンたむ**\n\n条件：攻撃時\n\n効果：敵全員に1ダメージを与える。\n\n**爆発こそ芸術だ**\n\n条件：自キャラ・敵のスキル使用時\n\n効果：そのスキルが【爆弾】なら、このキャラの攻撃力を+200する。【爆弾】以外なら、このキャラの防御力を+200する。\n\n**攻600 防400**"
  },
  "carda924c345": {
    "type": "character",
    "name": "フロン・ミデュアール",
    "groups": [
      "小人",
      "ヴァンプ",
      "シナン"
    ],
    "health": 2,
    "attack": 100,
    "defense": 300,
    "resources": {},
    "effects": [
      {
        "name": "ボンたむの助手",
        "condition": "自キャラに『レイボン・ラルバル』がいる時",
        "description": "手札からこのキャラを参戦させる。その後、デッキから【爆弾】のスキル1枚を手札に加えることができる。"
      },
      {
        "name": "二重人格",
        "condition": "リタイア時",
        "description": "手札・デッキ・リタイアから《リヴァス・ミデュアール》1体を参戦させる。"
      }
    ],
    "sourceText": "character\n\n**フロン・ミデュアール**\n\n【小人／ヴァンプ／シナン】\n\n体力●●\n\nイラスト（正方形のフレーム）\n\n**ボンたむの助手**\n\n条件：自キャラに『レイボン・ラルバル』がいる時\n\n効果：手札からこのキャラを参戦させる。その後、デッキから【爆弾】のスキル1枚を手札に加えることができる。\n\n**二重人格**\n\n条件：リタイア時\n\n効果：手札・デッキ・リタイアから《リヴァス・ミデュアール》1体を参戦させる。\n\n**攻100 防300**"
  },
  "card960f8de6": {
    "type": "character",
    "name": "リヴァス・ミデュアール",
    "groups": [
      "小人",
      "ヴァンプ",
      "シナン",
      "マウトの一団"
    ],
    "health": 5,
    "attack": 800,
    "defense": 500,
    "resources": {},
    "effects": [
      {
        "name": "再生能力",
        "condition": "自分のメインフェイズ時",
        "description": "このキャラの体力を3回復する。"
      },
      {
        "name": "変身能力",
        "condition": "自分のメインフェイズ時",
        "costText": "体力1",
        "description": "デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**リヴァス・ミデュアール**\n\n【小人／ヴァンプ／シナン／マウトの一団】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**再生能力**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラの体力を3回復する。\n\n**変身能力**\n\n条件：自分のメインフェイズ時\n\n消費：体力1\n\n効果：デッキ・リタイアから、このキャラが使用可能なスキル1枚を手札に加える。\n\n**攻800 防500**"
  },
  "card2153a919": {
    "type": "character",
    "name": "ズゥル・アドリー",
    "groups": [
      "獣人",
      "魔導士",
      "殺し屋",
      "裏社会"
    ],
    "health": 6,
    "attack": 1200,
    "defense": 600,
    "resources": {
      "magic": 6
    },
    "growthCondition": "《ズアド・リー》に重ねる。",
    "effects": [
      {
        "name": "優等生の本性",
        "condition": "成長時",
        "description": "敵全員に2ダメージを与える。"
      },
      {
        "name": "電光石火",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力2",
        "description": "このターンこのキャラは3回攻撃できる。"
      }
    ],
    "sourceText": "character\n\n**ズゥル・アドリー**\n\n【獣人／魔導士／殺し屋／裏社会】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：《ズアド・リー》に重ねる。\n\n**優等生の本性**\n\n条件：成長時\n\n効果：敵全員に2ダメージを与える。\n\n**電光石火**\n\n条件：自分のメインフェイズ時\n\n消費：魔力2\n\n効果：このターンこのキャラは3回攻撃できる。\n\n**攻1200 防600 魔力6**"
  },
  "cardef3ba049": {
    "type": "character",
    "name": "レオザーク・キング",
    "groups": [
      "獣人",
      "ヤクザ",
      "娑卍那組",
      "裏社会"
    ],
    "health": 5,
    "attack": 900,
    "defense": 700,
    "resources": {},
    "effects": [
      {
        "name": "優しいヤクザ",
        "condition": "常時",
        "effectId": "continuousYakuzaLock",
        "description": "このキャラがいる限り、敵は攻撃力500以下の自キャラを攻撃できない。"
      },
      {
        "name": "百戦錬磨",
        "condition": "体力2以下での防御時",
        "description": "その攻撃で受けるダメージを−1する。"
      }
    ],
    "sourceText": "character\n\n**レオザーク・キング**\n\n【獣人／ヤクザ／娑卍那組／裏社会】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**優しいヤクザ**\n\n条件：常時\n\n効果：このキャラがいる限り、敵は攻撃力500以下の自キャラを攻撃できない。\n\n**百戦錬磨**\n\n条件：体力2以下での防御時\n\n効果：その攻撃で受けるダメージを−1する。\n\n**攻900 防700**"
  },
  "card2e289149": {
    "type": "character",
    "name": "クロス・アンブラム",
    "groups": [
      "獣人",
      "ヤクザ",
      "娑卍那組",
      "裏社会"
    ],
    "health": 4,
    "attack": 500,
    "defense": 500,
    "resources": {},
    "effects": [
      {
        "name": "レオザークの右腕",
        "condition": "自キャラに『クロス・アンブラム』がおらず、『レオザーク・キング』がいる時",
        "description": "このキャラを参戦させる。"
      }
    ],
    "sourceText": "character\n\n**クロス・アンブラム**\n\n【獣人／ヤクザ／娑卍那組／裏社会】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**レオザークの右腕**\n\n条件：自キャラに『クロス・アンブラム』がおらず、『レオザーク・キング』がいる時\n\n効果：このキャラを参戦させる。\n\n**攻500 防500**"
  },
  "card7e5a918c": {
    "type": "character",
    "name": "クロス・アンブラム-護るための力-",
    "groups": [
      "獣人",
      "ヤクザ",
      "超能力者",
      "娑卍那組",
      "裏社会"
    ],
    "health": 6,
    "attack": 2300,
    "defense": 1400,
    "resources": {
      "heaven": 4
    },
    "growthCondition": "自キャラに『ドルード・ザキエフ』がいる時、《クロス・アンブラム》に重ねる。",
    "effects": [
      {
        "name": "優しいヤクザ",
        "condition": "常時",
        "effectId": "continuousYakuzaLock",
        "description": "このキャラがいる限り、敵は攻撃力500以下の自キャラを攻撃できない。"
      },
      {
        "name": "天力強化",
        "condition": "自分のメインフェイズ時",
        "costText": "天力1",
        "description": "このターンこのキャラの攻撃力を+500し、2回攻撃できる。"
      }
    ],
    "sourceText": "grow up character\n\n**クロス・アンブラム-護るための力-**\n\n【獣人／ヤクザ／超能力者／娑卍那組／裏社会】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：自キャラに『ドルード・ザキエフ』がいる時、《クロス・アンブラム》に重ねる。\n\n**優しいヤクザ**\n\n条件：常時\n\n効果：このキャラがいる限り、敵は攻撃力500以下の自キャラを攻撃できない。\n\n**天力強化**\n\n条件：自分のメインフェイズ時\n\n消費：天力1\n\n効果：このターンこのキャラの攻撃力を+500し、2回攻撃できる。\n\n**攻2300 防1400 天力4**"
  },
  "card93fccce1": {
    "type": "character",
    "name": "チウス・ラキール",
    "groups": [
      "獣人",
      "ヤクザ",
      "娑卍那組",
      "裏社会"
    ],
    "health": 3,
    "attack": 400,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "金魚のフンの片割れ",
        "condition": "参戦時",
        "description": "デッキから『ラビオ・ハピーズ』1体を手札に加える。"
      },
      {
        "name": "高速で拘束",
        "condition": "自分のメインフェイズ時",
        "description": "次のターン終了時まで敵1体の攻撃力と防御力を−200する。"
      }
    ],
    "sourceText": "character\n\n**チウス・ラキール**\n\n【獣人／ヤクザ／娑卍那組／裏社会】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**金魚のフンの片割れ**\n\n条件：参戦時\n\n効果：デッキから『ラビオ・ハピーズ』1体を手札に加える。\n\n**高速で拘束**\n\n条件：自分のメインフェイズ時\n\n効果：次のターン終了時まで敵1体の攻撃力と防御力を−200する。\n\n**攻400 防400**"
  },
  "card9510a65f": {
    "type": "character",
    "name": "ラビオ・ハピーズ",
    "groups": [
      "獣人",
      "ヤクザ",
      "娑卍那組",
      "裏社会"
    ],
    "health": 3,
    "attack": 400,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "金魚のフンの片割れ",
        "condition": "参戦時",
        "description": "デッキから『チウス・ラキール』1体を手札に加える。"
      },
      {
        "name": "集音索敵",
        "condition": "自分のメインフェイズ時",
        "description": "相手の手札をランダムに1枚見る。"
      }
    ],
    "sourceText": "character\n\n**ラビオ・ハピーズ**\n\n【獣人／ヤクザ／娑卍那組／裏社会】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**金魚のフンの片割れ**\n\n条件：参戦時\n\n効果：デッキから『チウス・ラキール』1体を手札に加える。\n\n**集音索敵**\n\n条件：自分のメインフェイズ時\n\n効果：相手の手札をランダムに1枚見る。\n\n**攻400 防400**"
  },
  "cardd43591d1": {
    "type": "character",
    "name": "ドルード・ザキエフ",
    "groups": [
      "人間",
      "情報屋",
      "科学者",
      "裏社会"
    ],
    "health": 3,
    "attack": 100,
    "defense": 300,
    "resources": {},
    "effects": [
      {
        "name": "とっておきの情報",
        "condition": "自分のメインフェイズ時",
        "description": "デッキの上から5枚を見て、1枚を手札に加える。残りはそのまま戻す。"
      }
    ],
    "sourceText": "character\n\n**ドルード・ザキエフ**\n\n【人間／情報屋／科学者／裏社会】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**とっておきの情報**\n\n条件：自分のメインフェイズ時\n\n効果：デッキの上から5枚を見て、1枚を手札に加える。残りはそのまま戻す。\n\n**攻100 防300**"
  },
  "cardd3f00f23": {
    "type": "character",
    "name": "ドルード・ザキエフ-原初の創星神-",
    "groups": [
      "天使",
      "人間",
      "情報屋",
      "科学者",
      "裏社会"
    ],
    "health": 5,
    "attack": 4000,
    "defense": 2000,
    "resources": {
      "heaven": 40
    },
    "growthCondition": "《神格簒奪システム》の効果で《ドルード・ザキエフ》に重ねる。",
    "effects": [
      {
        "name": "世界の崩壊",
        "condition": "自分のメインフェイズ時",
        "costText": "天力35",
        "description": "このキャラ以外のキャラ全員をリタイアさせ、その数だけ敵ベースにダメージを与える。"
      }
    ],
    "sourceText": "grow up character\n\n**ドルード・ザキエフ-原初の創星神-**\n\n【天使／人間／情報屋／科学者／裏社会】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：《神格簒奪システム》の効果で《ドルード・ザキエフ》に重ねる。\n\n**世界の崩壊**\n\n条件：自分のメインフェイズ時\n\n消費：天力35\n\n効果：このキャラ以外のキャラ全員をリタイアさせ、その数だけ敵ベースにダメージを与える。\n\n**攻4000 防2000 天力40**"
  },
  "cardcbb587bc": {
    "type": "character",
    "name": "Dr.ケイコ・スルー",
    "groups": [
      "人間",
      "医者",
      "裏社会"
    ],
    "health": 2,
    "attack": 100,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "闇医者の治療",
        "condition": "自分のメインフェイズ時",
        "description": "【裏社会】の自キャラ1体の体力を3回復する。"
      }
    ],
    "sourceText": "character\n\n**Dr.ケイコ・スルー**\n\n【人間／医者／裏社会】\n\n体力●●\n\nイラスト（正方形のフレーム）\n\n**闇医者の治療**\n\n条件：自分のメインフェイズ時\n\n効果：【裏社会】の自キャラ1体の体力を3回復する。\n\n**攻100 防400**\n\n---\n\n---"
  },
  "card42296f3d": {
    "type": "character",
    "name": "ミシュリー・ヤマダ",
    "groups": [
      "人間",
      "セレーネ",
      "花屋"
    ],
    "health": 2,
    "attack": 0,
    "defense": 200,
    "resources": {},
    "effects": [
      {
        "name": "フラワーショップヤマダ",
        "condition": "自キャラに『花の妖精』がいる時",
        "description": "デッキから《聖剣アネモネ》1枚を手札に加える。"
      }
    ],
    "sourceText": "character\n\n**ミシュリー・ヤマダ**\n\n【人間／セレーネ／花屋】\n\n体力●●\n\nイラスト（正方形のフレーム）\n\n**フラワーショップヤマダ**\n\n条件：自キャラに『花の妖精』がいる時\n\n効果：デッキから《聖剣アネモネ》1枚を手札に加える。\n\n**攻0 防200**"
  },
  "cardc2c6bc40": {
    "type": "character",
    "name": "ミシュリー・ヤマダ-聖剣を継ぐ者-",
    "groups": [
      "人間",
      "セレーネ",
      "花屋",
      "剣士"
    ],
    "health": 6,
    "attack": 1000,
    "defense": 700,
    "resources": {},
    "growthCondition": "《聖剣アネモネ》の効果で《ミシュリー・ヤマダ》に重ねる。",
    "effects": [
      {
        "name": "崩れざる平和",
        "condition": "参戦時",
        "description": "体力3以下の敵を3体までリタイアさせる。"
      },
      {
        "name": "聖剣の継承",
        "condition": "リタイア時",
        "description": "【セレーネ】の自キャラ1体の攻撃力を+1000する。"
      }
    ],
    "sourceText": "grow up character\n\n**ミシュリー・ヤマダ-聖剣を継ぐ者-**\n\n【人間／セレーネ／花屋／剣士】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：《聖剣アネモネ》の効果で《ミシュリー・ヤマダ》に重ねる。\n\n**崩れざる平和**\n\n条件：参戦時\n\n効果：体力3以下の敵を3体までリタイアさせる。\n\n**聖剣の継承**\n\n条件：リタイア時\n\n効果：【セレーネ】の自キャラ1体の攻撃力を+1000する。\n\n**攻1000 防700**"
  },
  "card5ce16dba": {
    "type": "character",
    "name": "花の妖精",
    "groups": [
      "妖魔"
    ],
    "health": 2,
    "attack": 0,
    "defense": 300,
    "resources": {},
    "effects": [
      {
        "name": "花の魔力",
        "condition": "参戦時",
        "description": "自キャラ1体の魔力を2回復する。"
      },
      {
        "name": "聖剣との融合",
        "condition": "自分のメインフェイズ時",
        "description": "このキャラを冥府に送り、自キャラの《ミシュリー・ヤマダ-聖剣を継ぐ者-》1体の攻撃力を+1000する。"
      }
    ],
    "sourceText": "character\n\n【妖魔】\n\n体力●●\n\nイラスト（正方形のフレーム）\n\n**花の魔力**\n\n条件：参戦時\n\n効果：自キャラ1体の魔力を2回復する。\n\n**聖剣との融合**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラを冥府に送り、自キャラの《ミシュリー・ヤマダ-聖剣を継ぐ者-》1体の攻撃力を+1000する。\n\n**攻0 防300**"
  },
  "cardd77b9d21": {
    "type": "character",
    "name": "アラン・バトビエ",
    "groups": [
      "人間",
      "ヒーロー"
    ],
    "health": 4,
    "attack": 400,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "ヒーローへの憧れ",
        "condition": "自分のメインフェイズ時",
        "effectId": "statModifier",
        "statChanges": [
          { "target": "self", "stat": "attack", "amount": 200 },
          { "target": "self", "stat": "defense", "amount": 200 }
        ],
        "duration": "permanent",
        "description": "このキャラの攻撃力と防御力を+200する。"
      }
    ],
    "sourceText": "character\n\n**アラン・バトビエ**\n\n【人間／ヒーロー】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**ヒーローへの憧れ**\n\n条件：自分のメインフェイズ時\n\n効果：このキャラの攻撃力と防御力を+200する。\n\n**攻400 防400**"
  },
  "cardac570e3a": {
    "type": "character",
    "name": "アラン・バトビエ-引き出されし力-",
    "groups": [
      "人間",
      "ヒーロー"
    ],
    "health": 6,
    "attack": 900,
    "defense": 800,
    "resources": {},
    "growthCondition": "自キャラに『バカルタス』がいる時、《アラン・バトビエ》に重ねる。",
    "effects": [
      {
        "name": "本物のヒーロー",
        "condition": "常時",
        "effectId": "continuousHeroLock",
        "description": "このキャラがいる限り、敵は他の自キャラを攻撃できない。"
      }
    ],
    "sourceText": "grow up character\n\n**アラン・バトビエ-引き出されし力-**\n\n【人間／ヒーロー】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n成長条件：自キャラに『バカルタス』がいる時、《アラン・バトビエ》に重ねる。\n\n**本物のヒーロー**\n\n条件：常時\n\n効果：このキャラがいる限り、敵は他の自キャラを攻撃できない。\n\n**攻900 防800**"
  },
  "card82a9d095": {
    "type": "character",
    "name": "バカルタス",
    "groups": [
      "人間",
      "アルケス",
      "クローン",
      "超能力者"
    ],
    "health": 5,
    "attack": 900,
    "defense": 700,
    "resources": {
      "heaven": 7
    },
    "effects": [
      {
        "name": "潜在能力の解放",
        "condition": "自分のメインフェイズ時",
        "costText": "天力1",
        "description": "他の自キャラ1体の攻撃力を+200する。"
      },
      {
        "name": "超能力",
        "condition": "攻撃時",
        "costText": "天力1",
        "description": "敵1体に1ダメージを与える。"
      }
    ],
    "sourceText": "character\n\n**バカルタス**\n\n【人間／アルケス／クローン／超能力者】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**潜在能力の解放**\n\n条件：自分のメインフェイズ時\n\n消費：天力1\n\n効果：他の自キャラ1体の攻撃力を+200する。\n\n**超能力**\n\n条件：攻撃時\n\n消費：天力1\n\n効果：敵1体に1ダメージを与える。\n\n**攻900 防700 天力7**"
  },
  "card70178c8b": {
    "type": "character",
    "name": "ルルナ・バトビエ",
    "groups": [
      "魔人",
      "人間"
    ],
    "health": 5,
    "attack": 1100,
    "defense": 500,
    "resources": {
      "magic": 10
    },
    "effects": [
      {
        "name": "空間歪曲",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力5／体力3",
        "description": "フィールドの他のキャラ全員に4ダメージを与える。このターンこのキャラは攻撃できない。"
      }
    ],
    "sourceText": "character\n\n**ルルナ・バトビエ**\n\n【魔人／人間】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**空間歪曲**\n\n条件：自分のメインフェイズ時\n\n消費：魔力5／体力3\n\n効果：フィールドの他のキャラ全員に4ダメージを与える。このターンこのキャラは攻撃できない。\n\n**攻1100 防500 魔力10**"
  },
  "card1b514f3": {
    "type": "character",
    "name": "ティーレ・フェアリ",
    "groups": [
      "魔人",
      "人間"
    ],
    "health": 5,
    "attack": 900,
    "defense": 500,
    "resources": {
      "magic": 8
    },
    "effects": [
      {
        "name": "狂魔症",
        "condition": "攻撃時",
        "costText": "魔力3／体力1",
        "description": "このターンこのキャラの攻撃力を+1000する。"
      },
      {
        "name": "異空間への逃亡",
        "condition": "体力2以下の防御時",
        "costText": "魔力3",
        "description": "このキャラをリタイアさせる。その後、自キャラに『アラン・バトビエ』がいるなら、手札・デッキから《ルルナ・バトビエ》1体を参戦させることができる。"
      }
    ],
    "sourceText": "character\n\n**ティーレ・フェアリ**\n\n【魔人／人間】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**狂魔症**\n\n条件：攻撃時\n\n消費：魔力3／体力1\n\n効果：このターンこのキャラの攻撃力を+1000する。\n\n**異空間への逃亡**\n\n条件：体力2以下の防御時\n\n消費：魔力3\n\n効果：このキャラをリタイアさせる。その後、自キャラに『アラン・バトビエ』がいるなら、手札・デッキから《ルルナ・バトビエ》1体を参戦させることができる。\n\n**攻900 防500 魔力8**"
  },
  "card6a021166": {
    "type": "character",
    "name": "小型魔獣",
    "groups": [
      "魔獣"
    ],
    "health": 2,
    "attack": 400,
    "defense": 300,
    "resources": {},
    "effects": [
      {
        "name": "魔力に群がる",
        "condition": "【魔人】の自キャラがいる時",
        "costText": "【魔人】の自キャラの魔力1",
        "description": "手札からこのキャラを参戦させる。"
      }
    ],
    "sourceText": "character\n\n**小型魔獣**\n\n【魔獣】\n\n体力●●\n\nイラスト（正方形のフレーム）\n\n**魔力に群がる**\n\n条件：【魔人】の自キャラがいる時\n\n消費：【魔人】の自キャラの魔力1\n\n効果：手札からこのキャラを参戦させる。\n\n**攻400 防300**"
  },
  "card272980c": {
    "type": "character",
    "name": "中型魔獣",
    "groups": [
      "魔獣"
    ],
    "health": 3,
    "attack": 600,
    "defense": 400,
    "resources": {},
    "effects": [
      {
        "name": "魔力に群がる",
        "condition": "【魔人】の自キャラがいる時",
        "costText": "【魔人】の自キャラの魔力2",
        "description": "手札からこのキャラを参戦させる。"
      }
    ],
    "sourceText": "character\n\n**中型魔獣**\n\n【魔獣】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**魔力に群がる**\n\n条件：【魔人】の自キャラがいる時\n\n消費：【魔人】の自キャラの魔力2\n\n効果：手札からこのキャラを参戦させる。\n\n**攻600 防400**"
  },
  "cardb6be12ce": {
    "type": "character",
    "name": "大型魔獣",
    "groups": [
      "魔獣"
    ],
    "health": 4,
    "attack": 800,
    "defense": 500,
    "resources": {},
    "effects": [
      {
        "name": "魔力に群がる",
        "condition": "【魔人】の自キャラがいる時",
        "costText": "【魔人】の自キャラの魔力3",
        "description": "手札からこのキャラを参戦させる。"
      }
    ],
    "sourceText": "character\n\n**大型魔獣**\n\n【魔獣】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**魔力に群がる**\n\n条件：【魔人】の自キャラがいる時\n\n消費：【魔人】の自キャラの魔力3\n\n効果：手札からこのキャラを参戦させる。\n\n**攻800 防500**"
  },
  "card7abbdbd8": {
    "type": "character",
    "name": "マリス",
    "groups": [
      "魔人",
      "エルフ",
      "セレーネ",
      "剣士",
      "魔導士",
      "三牙鬼",
      "魔獄軍"
    ],
    "health": 4,
    "attack": 800,
    "defense": 600,
    "resources": {
      "magic": 5
    },
    "effects": [
      {
        "name": "生への執着",
        "condition": "体力2以下の時",
        "description": "このキャラを手札に戻す。"
      },
      {
        "name": "鎌鼬",
        "condition": "攻撃時",
        "costText": "魔力1",
        "description": "敵1体に1ダメージを与える。"
      }
    ],
    "sourceText": "character\n\n**マリス**\n\n【魔人／エルフ／セレーネ／剣士／魔導士／三牙鬼／魔獄軍】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**生への執着**\n\n条件：体力2以下の時\n\n効果：このキャラを手札に戻す。\n\n**鎌鼬**\n\n条件：攻撃時\n\n消費：魔力1\n\n効果：敵1体に1ダメージを与える。\n\n**攻800 防600 魔力5**"
  },
  "carda8b7edfd": {
    "type": "character",
    "name": "パペティア",
    "groups": [
      "魔人",
      "人間",
      "レッカ",
      "マイナ",
      "魔導士",
      "魔獄軍",
      "紫炎流"
    ],
    "health": 5,
    "attack": 1500,
    "defense": 700,
    "resources": {
      "magic": 8
    },
    "effects": [
      {
        "name": "踊り続ける死体人形",
        "condition": "リタイア時",
        "description": "このキャラを体力2で参戦させる。この効果で参戦したこのキャラがリタイアする場合、冥府に送られる。"
      }
    ],
    "sourceText": "character\n\n**パペティア**\n\n【魔人／人間／レッカ／マイナ／魔導士／魔獄軍／紫炎流】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**踊り続ける死体人形**\n\n条件：リタイア時\n\n効果：このキャラを体力2で参戦させる。この効果で参戦したこのキャラがリタイアする場合、冥府に送られる。\n\n**攻1500 防700 魔力8**"
  },
  "carda0ca49ce": {
    "type": "character",
    "name": "クラウン",
    "groups": [
      "魔人",
      "魔獣",
      "人間",
      "魔獄軍"
    ],
    "health": 4,
    "attack": 700,
    "defense": 500,
    "resources": {
      "magic": 4
    },
    "effects": [
      {
        "name": "魔獣農場管理人",
        "condition": "参戦時",
        "costText": "魔力1",
        "description": "デッキから【魔獣】のキャラ1体を手札に加える。"
      },
      {
        "name": "制御を失う強化魔獣",
        "condition": "リタイア・冥府に送られた時",
        "description": "手札から『強化魔獣』を任意の数だけ参戦させる。"
      }
    ],
    "sourceText": "character\n\n**クラウン**\n\n【魔人／魔獣／人間／魔獄軍】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**魔獣農場管理人**\n\n条件：参戦時\n\n消費：魔力1\n\n効果：デッキから【魔獣】のキャラ1体を手札に加える。\n\n**制御を失う強化魔獣**\n\n条件：リタイア・冥府に送られた時\n\n効果：手札から『強化魔獣』を任意の数だけ参戦させる。\n\n**攻700 防500 魔力4**"
  },
  "card855128ed": {
    "type": "character",
    "name": "強化魔獣",
    "groups": [
      "魔獣"
    ],
    "health": 4,
    "attack": 1000,
    "defense": 600,
    "resources": {},
    "effects": [
      {
        "name": "食い破る",
        "condition": "参戦時",
        "description": "このターンこのキャラの攻撃力を+300する。"
      }
    ],
    "sourceText": "character\n\n**強化魔獣**\n\n【魔獣】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**食い破る**\n\n条件：参戦時\n\n効果：このターンこのキャラの攻撃力を+300する。\n\n**攻1000 防600**"
  },
  "cardb3149732": {
    "type": "character",
    "name": "エンプティ",
    "groups": [
      "魔人"
    ],
    "health": 4,
    "attack": 400,
    "defense": 800,
    "resources": {
      "magic": 5
    },
    "effects": [
      {
        "name": "闇に堕ちた皇帝",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力1",
        "description": "手札・デッキから《暗闇に潜む大魔獣》1体を参戦させる。"
      }
    ],
    "sourceText": "character\n\n**エンプティ**\n\n【魔人】\n\n体力●●●●\n\nイラスト（正方形のフレーム）\n\n**闇に堕ちた皇帝**\n\n条件：自分のメインフェイズ時\n\n消費：魔力1\n\n効果：手札・デッキから《暗闇に潜む大魔獣》1体を参戦させる。\n\n**攻400 防800 魔力5**"
  },
  "card64adc4f7": {
    "type": "character",
    "name": "エンペラー",
    "groups": [
      "魔人"
    ],
    "health": 7,
    "attack": 1600,
    "defense": 900,
    "resources": {
      "magic": 15
    },
    "effects": [
      {
        "name": "魔獄を治めし者",
        "condition": "自分のメインフェイズ時",
        "costText": "魔力1",
        "description": "デッキから【魔獄軍】以外の【魔人／魔獣】のキャラ1体を手札に加える。"
      },
      {
        "name": "闇への追放",
        "condition": "リタイア時",
        "description": "手札・デッキから《エンプティ》1体を参戦させる。"
      }
    ],
    "sourceText": "character\n\n**エンペラー**\n\n【魔人】\n\n体力●●●●●●●\n\nイラスト（正方形のフレーム）\n\n**魔獄を治めし者**\n\n条件：自分のメインフェイズ時\n\n消費：魔力1\n\n効果：デッキから【魔獄軍】以外の【魔人／魔獣】のキャラ1体を手札に加える。\n\n**闇への追放**\n\n条件：リタイア時\n\n効果：手札・デッキから《エンプティ》1体を参戦させる。\n\n**攻1600 防900 魔力15**"
  },
  "card2a967b3c": {
    "type": "character",
    "name": "暗闇に潜む大魔獣",
    "groups": [
      "魔獣"
    ],
    "health": 5,
    "attack": 1000,
    "defense": 700,
    "resources": {},
    "effects": [
      {
        "name": "闇よりの襲撃",
        "condition": "魔力を持たない敵への攻撃時",
        "description": "このターン攻撃対象の防御力を−200する。"
      }
    ],
    "sourceText": "character\n\n**暗闇に潜む大魔獣**\n\n【魔獣】\n\n体力●●●●●\n\nイラスト（正方形のフレーム）\n\n**闇よりの襲撃**\n\n条件：魔力を持たない敵への攻撃時\n\n効果：このターン攻撃対象の防御力を−200する。\n\n**攻1000 防700**"
  },
  "card238e7a95": {
    "type": "character",
    "name": "最深部に巣食う巨大魔獣",
    "groups": [
      "魔獣"
    ],
    "health": 6,
    "attack": 1400,
    "defense": 1000,
    "resources": {},
    "effects": [],
    "sourceText": "character\n\n**最深部に巣食う巨大魔獣**\n\n【魔獣】\n\n体力●●●●●●\n\nイラスト（正方形のフレーム）\n\n**攻1400 防1000**"
  },
  "cardc6f9bc5": {
    "type": "character",
    "name": "アカリ・スパイラル",
    "groups": [
      "人間",
      "レッカ",
      "世界連盟"
    ],
    "health": 3,
    "attack": 800,
    "defense": 400,
    "resources": {
      "magic": 5
    },
    "effects": [
      {
        "name": "ツーマンセル",
        "condition": "自キャラに『レイナ・スパイラル』がいない参戦時",
        "description": "手札・デッキから『レイナ・スパイラル』1体を参戦させる。"
      },
      {
        "name": "紅蓮拳",
        "condition": "攻撃時",
        "costText": "魔力2",
        "description": "このターンこのキャラの攻撃力を+300する。"
      }
    ],
    "sourceText": "character\n\n**アカリ・スパイラル**\n\n【人間／レッカ／世界連盟】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**ツーマンセル**\n\n条件：自キャラに『レイナ・スパイラル』がいない参戦時\n\n効果：手札・デッキから『レイナ・スパイラル』1体を参戦させる。\n\n**紅蓮拳**\n\n条件：攻撃時\n\n消費：魔力2\n\n効果：このターンこのキャラの攻撃力を+300する。\n\n**攻800 防400 魔力5**"
  },
  "cardca834c94": {
    "type": "character",
    "name": "レイナ・スパイラル",
    "groups": [
      "人間",
      "マイナ",
      "魔導士(B級)",
      "世界連盟",
      "魔導士協会"
    ],
    "health": 3,
    "attack": 600,
    "defense": 600,
    "resources": {
      "magic": 4
    },
    "effects": [
      {
        "name": "ツーマンセル",
        "condition": "自キャラに『アカリ・スパイラル』がいない参戦時",
        "description": "手札・デッキから『アカリ・スパイラル』1体を参戦させる。"
      },
      {
        "name": "痛み止め",
        "condition": "参戦時",
        "costText": "魔力1",
        "description": "他の自キャラ1体の体力を1回復し、防御力を+100する。"
      }
    ],
    "sourceText": "character\n\n**レイナ・スパイラル**\n\n【人間／マイナ／魔導士(B級)／世界連盟／魔導士協会】\n\n体力●●●\n\nイラスト（正方形のフレーム）\n\n**ツーマンセル**\n\n条件：自キャラに『アカリ・スパイラル』がいない参戦時\n\n効果：手札・デッキから『アカリ・スパイラル』1体を参戦させる。\n\n**痛み止め**\n\n条件：参戦時\n\n消費：魔力1\n\n効果：他の自キャラ1体の体力を1回復し、防御力を+100する。\n\n**攻600 防600 魔力4**"
  }

};

const skillCardData = {
  "card5da5a05": {
    "type": "skill",
    "name": "魔力貫通弾",
    "groups": [
      "武器",
      "魔道具"
    ],
    "condition": "【軍人／夜の騎士団／ヤクザ】",
    "description": "フィールドの【魔人／魔導士】の敵1体に3ダメージを与える。この効果で体力が0になったキャラは冥府に送る。",
    "sourceText": "skill\n\n**魔力貫通弾**\n\n【武器／魔道具】\n\nイラスト（正方形のフレーム）\n\n条件：【軍人／夜の騎士団／ヤクザ】\n\n効果：フィールドの【魔人／魔導士】の敵1体に3ダメージを与える。この効果で体力が0になったキャラは冥府に送る。"
  },
  "cardb41b2151": {
    "type": "skill",
    "name": "スーパーアダーちゃんキャノン",
    "groups": [
      "武器"
    ],
    "condition": "『アダー』",
    "costText": "想像力4",
    "description": "フィールドの敵1体に3ダメージを与える。この効果で敵がリタイアした場合、ベースに1ダメージを与える。",
    "sourceText": "skill\n\n**スーパーアダーちゃんキャノン**\n\n【武器】\n\nイラスト（正方形のフレーム）\n\n条件：『アダー』\n\n消費：想像力4\n\n効果：フィールドの敵1体に3ダメージを与える。この効果で敵がリタイアした場合、ベースに1ダメージを与える。"
  },
  "cardb8ba979e": {
    "type": "skill",
    "name": "爆薬パンチ",
    "groups": [
      "風船族"
    ],
    "condition": "『勇者メルト』",
    "description": "フィールドの敵1体をデッキの上に戻す。",
    "sourceText": "skill\n\n**爆薬パンチ**\n\n【風船族】\n\nイラスト（正方形のフレーム）\n\n条件：『勇者メルト』\n\n効果：フィールドの敵1体をデッキの上に戻す。"
  },
  "card2842e14c": {
    "type": "skill",
    "name": "究極紅蓮拳",
    "groups": [
      "レッカ"
    ],
    "condition": "【紅炎流／紫炎流／白炎流】",
    "costText": "魔力4",
    "description": "このターン使用者の攻撃力を+2000する。",
    "sourceText": "skill\n\n**究極紅蓮拳**\n\n【レッカ】\n\nイラスト（正方形のフレーム）\n\n条件：【紅炎流／紫炎流／白炎流】\n\n消費：魔力4\n\n効果：このターン使用者の攻撃力を+2000する。"
  },
  "card92f296f6": {
    "type": "skill",
    "name": "爆薬魔拳",
    "groups": [
      "風船族"
    ],
    "condition": "『勇者メルト』",
    "costText": "魔力2",
    "description": "フィールドの敵1体に3ダメージを与える。",
    "sourceText": "skill\n\n**爆薬魔拳**\n\n【風船族】\n\nイラスト（正方形のフレーム）\n\n条件：『勇者メルト』\n\n消費：魔力2\n\n効果：フィールドの敵1体に3ダメージを与える。"
  },
  "card4bb4265f": {
    "type": "skill",
    "name": "獣人用改造拳銃",
    "groups": [
      "武器",
      "裏社会"
    ],
    "condition": "【ヤクザ】",
    "description": "敵1体に2ダメージを与える。使用者が【獣人】のキャラでない場合、使用者も1ダメージを受ける。",
    "sourceText": "skill\n\n**獣人用改造拳銃**\n\n【武器／裏社会】\n\nイラスト（正方形のフレーム）\n\n条件：【ヤクザ】\n\n効果：敵1体に2ダメージを与える。使用者が【獣人】のキャラでない場合、使用者も1ダメージを受ける。"
  },
  "carda37f8c82": {
    "type": "skill",
    "name": "聖剣アネモネ",
    "groups": [
      "武器",
      "セレーネ"
    ],
    "condition": "【セレーネ】",
    "description": "使用者の攻撃力を+500し、敵1体に攻撃する。使用者が《ミシュリー・ヤマダ》なら、攻撃する代わりに、手札・デッキから《ミシュリー・ヤマダ-聖剣を継ぐ者-》を重ねることもできる。",
    "sourceText": "skill\n\n**聖剣アネモネ**\n\n【武器／セレーネ】\n\nイラスト（正方形のフレーム）\n\n条件：【セレーネ】\n\n効果：使用者の攻撃力を+500し、敵1体に攻撃する。使用者が《ミシュリー・ヤマダ》なら、攻撃する代わりに、手札・デッキから《ミシュリー・ヤマダ-聖剣を継ぐ者-》を重ねることもできる。"
  },
  "cardc14b5b36": {
    "type": "skill",
    "name": "最強最美の爆弾-零煩",
    "groups": [
      "武器",
      "爆弾"
    ],
    "condition": "自分のメインフェイズ時",
    "costText": "体力2",
    "description": "敵全員に3ダメージを与える。その後、使用者が『レイボン・ラルバル』なら、デッキから《フロン・ミデュアール》か《リヴァス・ミデュアール》1体を手札に加えることができる。",
    "sourceText": "skill\n\n**最強最美の爆弾-零煩**\n\n【武器／爆弾】\n\nイラスト（正方形のフレーム）\n\n条件：自分のメインフェイズ時\n\n消費：体力2\n\n効果：敵全員に3ダメージを与える。その後、使用者が『レイボン・ラルバル』なら、デッキから《フロン・ミデュアール》か《リヴァス・ミデュアール》1体を手札に加えることができる。"
  },
  "card174bd847": {
    "type": "skill",
    "name": "最新型火炎放射器",
    "groups": [
      "武器"
    ],
    "condition": "【軍人／シナン】",
    "description": "【レッカ／マイナ】以外の敵1体に2ダメージを与える。敵が【魔人】なら3ダメージになる。",
    "sourceText": "skill\n\n**最新型火炎放射器**\n\n【武器】\n\nイラスト（正方形のフレーム）\n\n条件：【軍人／シナン】\n\n効果：【レッカ／マイナ】以外の敵1体に2ダメージを与える。敵が【魔人】なら3ダメージになる。"
  },
  "card8e34ee05": {
    "type": "skill",
    "name": "吸血",
    "groups": [
      "ヴァンプ"
    ],
    "condition": "体力2以下の【ヴァンプ】",
    "effectId": "vampireAbsorb",
    "description": "使用者の攻撃力より防御力の低い、自キャラか敵1体に1ダメージを与える。その後、使用者の体力と魔力を全回復する。",
    "sourceText": "skill\n\n**吸血**\n\n【ヴァンプ】\n\nイラスト（正方形のフレーム）\n\n条件：体力2以下の【ヴァンプ】\n\n効果：使用者の攻撃力より防御力の低い、自キャラか敵1体に1ダメージを与える。その後、使用者の体力と魔力を全回復する。"
  },
  "card4cfc336a": {
    "type": "skill",
    "name": "使い魔の召喚",
    "groups": [
      "魔法",
      "使い魔"
    ],
    "condition": "【魔導士】",
    "description": "参戦条件となる魔力を消費し、手札・デッキから【使い魔】のキャラ1体を参戦させる。",
    "sourceText": "skill\n\n**使い魔の召喚**\n\n【魔法／使い魔】\n\nイラスト（正方形のフレーム）\n\n条件：【魔導士】\n\n効果：参戦条件となる魔力を消費し、手札・デッキから【使い魔】のキャラ1体を参戦させる。"
  },
  "cardea4f8c8a": {
    "type": "skill",
    "name": "魔法薬",
    "groups": [
      "魔道具"
    ],
    "condition": "なし",
    "effectId": "magicPotionHeal",
    "description": "使用者の体力を3回復する。",
    "sourceText": "skill\n\n**魔法薬**\n\n【魔道具】\n\nイラスト（正方形のフレーム）\n\n条件：なし\n\n効果：使用者の体力を3回復する。"
  },
  "card84b3fdcb": {
    "type": "skill",
    "name": "霊魂召喚",
    "groups": [
      "魔法"
    ],
    "condition": "【魔導士(A級)／魔導士(刻銘)】",
    "costText": "魔力4",
    "description": "フィールドの【人間】の自キャラ1体をリタイアさせ、冥府から自キャラ1体を参戦させる。",
    "sourceText": "skill\n\n**霊魂召喚**\n\n【魔法】\n\nイラスト（正方形のフレーム）\n\n条件：【魔導士(A級)／魔導士(刻銘)】\n\n消費：魔力4\n\n効果：フィールドの【人間】の自キャラ1体をリタイアさせ、冥府から自キャラ1体を参戦させる。"
  },
  "cardedb07f68": {
    "type": "skill",
    "name": "ブラッドジュース",
    "groups": [
      "道具",
      "ヴァンプ"
    ],
    "condition": "【ヴァンプ】",
    "effectId": "bloodJuice",
    "description": "使用者の体力と魔力を全回復する。",
    "sourceText": "skill\n\n**ブラッドジュース**\n\n【道具／ヴァンプ】\n\nイラスト（正方形のフレーム）\n\n条件：【ヴァンプ】\n\n効果：使用者の体力と魔力を全回復する。"
  },
  "cardf4c6ded1": {
    "type": "skill",
    "name": "魔獄よりの門",
    "groups": [
      "魔人",
      "魔獄軍"
    ],
    "condition": "【魔人】",
    "costText": "魔力2",
    "description": "デッキから【魔人／魔獣】のキャラ1体を手札に加える。体力4以下のキャラを加えた場合、そのまま参戦できる。",
    "sourceText": "skill\n\n**魔獄よりの門**\n\n【魔人／魔獄軍】\n\nイラスト（正方形のフレーム）\n\n条件：【魔人】\n\n消費：魔力2\n\n効果：デッキから【魔人／魔獣】のキャラ1体を手札に加える。体力4以下のキャラを加えた場合、そのまま参戦できる。"
  },
  "card81ac39f2": {
    "type": "skill",
    "name": "死体人形の舞踏会",
    "groups": [
      "魔法"
    ],
    "condition": "『パペティア』",
    "costText": "魔力5",
    "description": "リタイアから自キャラを3体まで参戦させる。",
    "sourceText": "skill\n\n**死体人形の舞踏会**\n\n【魔法】\n\nイラスト（正方形のフレーム）\n\n条件：『パペティア』\n\n消費：魔力5\n\n効果：リタイアから自キャラを3体まで参戦させる。"
  },
  "card2bcc78ec": {
    "type": "skill",
    "name": "全てを断ち切る聖剣",
    "groups": [
      "天技"
    ],
    "condition": "【天使】+【剣士】",
    "costText": "天力3",
    "description": "敵1体に4ダメージを与える。",
    "sourceText": "skill\n\n**全てを断ち切る聖剣**\n\n【天技】\n\nイラスト（正方形のフレーム）\n\n条件：【天使】+【剣士】\n\n消費：天力3\n\n効果：敵1体に4ダメージを与える。"
  },
  "cardfae2e0e6": {
    "type": "skill",
    "name": "槍嵐",
    "groups": [
      "天技"
    ],
    "condition": "【天使】",
    "costText": "天力2",
    "description": "敵2体に1ダメージを与える。このスキルで敵をリタイアさせた数だけ自分はドローできる。",
    "sourceText": "skill\n\n**槍嵐**\n\n【天技】\n\nイラスト（正方形のフレーム）\n\n条件：【天使】\n\n消費：天力2\n\n効果：敵2体に1ダメージを与える。このスキルで敵をリタイアさせた数だけ自分はドローできる。"
  },
  "cardb4b0c928": {
    "type": "skill",
    "name": "咬み千切る光輪",
    "groups": [
      "天技"
    ],
    "condition": "【天使】",
    "costText": "天力3",
    "description": "敵1体に2ダメージを与える。次のターンこのスキルを受けた敵は攻撃できない。",
    "sourceText": "skill\n\n**咬み千切る光輪**\n\n【天技】\n\nイラスト（正方形のフレーム）\n\n条件：【天使】\n\n消費：天力3\n\n効果：敵1体に2ダメージを与える。次のターンこのスキルを受けた敵は攻撃できない。"
  },
  "card4e19f4e6": {
    "type": "skill",
    "name": "天域の開門",
    "groups": [
      "天技"
    ],
    "condition": "【六柱神】",
    "costText": "天力4",
    "description": "デッキからキャラ1体を手札に加える。",
    "sourceText": "skill\n\n**天域の開門**\n\n【天技】\n\nイラスト（正方形のフレーム）\n\n条件：【六柱神】\n\n消費：天力4\n\n効果：デッキからキャラ1体を手札に加える。"
  },
  "card465adcdb": {
    "type": "skill",
    "name": "黄金の星果",
    "groups": [
      "天使"
    ],
    "condition": "【六柱神】",
    "description": "自キャラ1体の体力・魔力・天力・想像力・冥力を全回復する。このカードは使用後冥府に送る。",
    "sourceText": "skill\n\n**黄金の星果**\n\n【天使】\n\nイラスト（正方形のフレーム）\n\n条件：【六柱神】\n\n効果：自キャラ1体の体力・魔力・天力・想像力・冥力を全回復する。このカードは使用後冥府に送る。"
  },
  "card7636165d": {
    "type": "skill",
    "name": "神格簒奪システム",
    "groups": [
      "道具"
    ],
    "condition": "《ドルード・ザキエフ》",
    "description": "フィールドの『創星神』1体をリタイアさせ、使用者に手札から《ドルード・ザキエフ-原初の創星神-》を重ねる。",
    "sourceText": "skill\n\n**神格簒奪システム**\n\n【道具】\n\nイラスト（正方形のフレーム）\n\n条件：《ドルード・ザキエフ》\n\n効果：フィールドの『創星神』1体をリタイアさせ、使用者に手札から《ドルード・ザキエフ-原初の創星神-》を重ねる。"
  },
  "carde11af9f": {
    "type": "skill",
    "name": "白炎流奥義-紅蓮拳・零",
    "groups": [
      "レッカ"
    ],
    "condition": "【白炎流】",
    "costText": "魔力4",
    "description": "敵を3体まで選ぶ。1体なら8ダメージ、2体なら6ダメージ、3体なら4ダメージを与える。",
    "sourceText": "skill\n\n**白炎流奥義-紅蓮拳・零**\n\n【レッカ】\n\nイラスト（正方形のフレーム）\n\n条件：【白炎流】\n\n消費：魔力4\n\n効果：敵を3体まで選ぶ。1体なら8ダメージ、2体なら6ダメージ、3体なら4ダメージを与える。"
  },
  "card6fd081c3": {
    "type": "skill",
    "name": "紅蓮拳・壱",
    "groups": [
      "レッカ"
    ],
    "condition": "【白炎流】",
    "costText": "魔力5",
    "description": "使用者と敵全員に7ダメージを与える。このスキルでリタイアしたキャラは冥府に送る。",
    "sourceText": "skill\n\n**紅蓮拳・壱**\n\n【レッカ】\n\nイラスト（正方形のフレーム）\n\n条件：【白炎流】\n\n消費：魔力5\n\n効果：使用者と敵全員に7ダメージを与える。このスキルでリタイアしたキャラは冥府に送る。"
  },
  "cardcb214c60": {
    "type": "skill",
    "name": "白の世界の最果て",
    "groups": [
      "魔法",
      "決定結界"
    ],
    "condition": "『ハク・スパイラル』",
    "costText": "魔力5",
    "description": "敵1体を冥府に送る。",
    "sourceText": "skill\n\n**白の世界の最果て**\n\n【魔法／決定結界】\n\nイラスト（正方形のフレーム）\n\n条件：『ハク・スパイラル』\n\n消費：魔力5\n\n効果：敵1体を冥府に送る。"
  },
  "card1f780fba": {
    "type": "skill",
    "name": "運命の遊戯",
    "groups": [
      "魔法",
      "決定結界"
    ],
    "condition": "『マリカ・マウト』",
    "costText": "魔力10",
    "description": "自キャラと敵を1体ずつ選び、攻撃力の低い方をリタイアさせる。その後、このスキルでリタイアしたキャラ1体を参戦させることができる。これを任意の数だけ繰り返す（同じキャラは選べない）。",
    "sourceText": "skill\n\n**運命の遊戯**\n\n【魔法／決定結界】\n\nイラスト（正方形のフレーム）\n\n条件：『マリカ・マウト』\n\n消費：魔力10\n\n効果：自キャラと敵を1体ずつ選び、攻撃力の低い方をリタイアさせる。その後、このスキルでリタイアしたキャラ1体を参戦させることができる。これを任意の数だけ繰り返す（同じキャラは選べない）。"
  },
  "carded427b35": {
    "type": "skill",
    "name": "悪魔の囁き",
    "groups": [
      "魔法"
    ],
    "condition": "自分のメインフェイズ時",
    "costText": "魔力15",
    "description": "手札・デッキから、このスキルを成長条件とするキャラを自キャラ1体に重ねる。",
    "sourceText": "skill\n\n**悪魔の囁き**\n\n【魔法】\n\nイラスト（正方形のフレーム）\n\n条件：自分のメインフェイズ時\n\n消費：魔力15\n\n効果：手札・デッキから、このスキルを成長条件とするキャラを自キャラ1体に重ねる。"
  },
  "carda0e9450f": {
    "type": "skill",
    "name": "死霊の進軍",
    "groups": [
      "魔法"
    ],
    "condition": "『マリカ・マウト』",
    "costText": "魔力15 冥力10",
    "description": "リタイア・冥府からキャラを任意の数だけ参戦させる。",
    "sourceText": "skill\n\n**死霊の進軍**\n\n【魔法】\n\nイラスト（正方形のフレーム）\n\n条件：『マリカ・マウト』\n\n消費：魔力15 冥力10\n\n効果：リタイア・冥府からキャラを任意の数だけ参戦させる。\n\n---"
  }
};

// 回復効果は説明文から共通データを付与し、カード個別の処理に依存させない。
Object.values(characterCardData).forEach((card) => {
  (card.effects || []).forEach((effect) => {
    const description = effect.description || "";
    if (effect.name === "痛み止め" || /防御力を\s*\+/.test(description)) return;
    const selfFull = description.match(/このキャラの体力を全回復/);
    const selfHeal = description.match(/このキャラの体力を(\d+)回復/);
    const allyHeal = description.match(/(?:【([^】]+)】の)?(?:他の)?自キャラ1体の体力を(\d+)回復/);
    if (selfFull) {
      effect.effectId = "recoverSelfHealth";
      effect.healFull = true;
    } else if (selfHeal) {
      effect.effectId = "recoverSelfHealth";
      effect.healAmount = Number(selfHeal[1]);
    } else if (allyHeal) {
      effect.effectId = "recoverAllyHealth";
      effect.healAmount = Number(allyHeal[2]);
      effect.healGroup = allyHeal[1] || "";
      effect.excludeSource = /他の自キャラ1体/.test(description);
    }
  });
});

// デッキはカードIDの配列で管理する。同名カードは最大3枚.
const DECK_SIZE = 40;
const MAX_COPIES_PER_CARD = 3;

function buildDeck(cardIds) {
  if (cardIds.length !== DECK_SIZE) {
    throw new Error("メインデッキは40枚にする必要があります。");
  }

  const counts = {};
  cardIds.forEach((id) => {
    const card = characterCardData[id] || skillCardData[id];
    if (!card) {
      throw new Error("未登録のカードIDです：" + id);
    }
    counts[card.name] = (counts[card.name] || 0) + 1;
    if (counts[card.name] > MAX_COPIES_PER_CARD) {
      throw new Error("同名カードは最大3枚までです：" + card.name);
    }
  });

  return [...cardIds];
}

function getSavedDecks() {
  try {
    const savedDecks = JSON.parse(localStorage.getItem("crossBraveDecks") || "null");
    if (Array.isArray(savedDecks)) return savedDecks;
    const legacy = JSON.parse(localStorage.getItem("crossBraveDeck") || "null");
    if (legacy && Array.isArray(legacy.cardIds)) {
      const migrated = [{ id: "deck-main", name: "デッキ1", cardIds: legacy.cardIds, baseId: legacy.baseId || "" }];
      localStorage.setItem("crossBraveDecks", JSON.stringify(migrated));
      return migrated;
    }
  } catch (error) {
    console.warn("保存デッキを読み込めませんでした。", error);
  }
  return [];
}

const PROFILE_STORAGE_KEY = "crossBravePlayerProfile";
function getPlayerProfile() {
  const defaults = { playerName: "PLAYER", level: 1, points: 0, titles: ["", ""], wallpaperCardId: "" };
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return defaults;
    return { ...defaults, ...saved, playerName: typeof saved.playerName === "string" && saved.playerName.length ? saved.playerName.slice(0, 12) : "PLAYER", level: Math.max(1, Math.min(50, Math.floor(Number(saved.level) || 1))), points: Math.max(0, Math.floor(Number(saved.points) || 0)), titles: Array.isArray(saved.titles) ? [saved.titles[0] || "", saved.titles[1] || ""] : ["", ""] };
  } catch { return defaults; }
}
function savePlayerProfile(profile) { localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile)); }
function getPointsForNextLevel(level) { return 20 + Math.max(0, level - 1) * 5; }
function awardMatchPoints(result, turnCount) {
  const profile = getPlayerProfile();
  let earned = result === "win" ? 20 : 10;
  if (result === "surrender") earned = turnCount >= 4 ? 10 : 0;
  if (profile.level >= 50) earned = 0;
  if (earned > 0) {
    profile.points += earned;
    while (profile.level < 50 && profile.points >= getPointsForNextLevel(profile.level)) { profile.points -= getPointsForNextLevel(profile.level); profile.level++; }
    if (profile.level >= 50) profile.points = 0;
    savePlayerProfile(profile);
  }
  return earned;
}
function getProfileWallpaperCard(profile = getPlayerProfile()) {
  const cards = { ...characterCardData, ...skillCardData, ...baseCardData };
  return cards[profile.wallpaperCardId] ? { id: profile.wallpaperCardId, ...cards[profile.wallpaperCardId] } : null;
}
function showPlayerProfile() {
  const game = document.getElementById("game");
  const profile = getPlayerProfile();
  const cards = { ...characterCardData, ...skillCardData, ...baseCardData };
  game.innerHTML = '<div class="menu-screen profile-screen"><div class="profile-wallpaper"><div class="profile-wallpaper-art"></div></div><section class="profile-editor"><h1>プロフィール</h1><label>プレイヤー名（1〜12文字）<input id="profile-player-name" type="text" minlength="1" maxlength="12" required></label><div class="profile-level-summary"><strong>Lv.<span class="profile-level"></span></strong><span class="profile-points"></span></div><div class="profile-exp-track"><span class="profile-exp-fill"></span></div><div class="profile-title-slots"><div>称号 1 <strong>未設定</strong></div><div>称号 2 <strong>未設定</strong></div></div><label>壁紙にするカード<select id="profile-wallpaper-card"><option value="">未選択</option></select></label><p class="profile-note">称号の獲得機能とカードイラストは準備中です。</p><div class="profile-actions"><button type="button" id="save-profile">保存</button><button type="button" id="profile-back">戻る</button></div></section></div>';
  const nameInput = game.querySelector("#profile-player-name");
  const wallpaperSelect = game.querySelector("#profile-wallpaper-card");
  Object.entries(cards).forEach(([id, card]) => { const option = document.createElement("option"); option.value = id; option.textContent = card.name || id; wallpaperSelect.appendChild(option); });
  nameInput.value = profile.playerName;
  nameInput.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); nameInput.blur(); } });
  const closeNameKeyboard = event => { if (!nameInput.contains(event.target) && document.activeElement === nameInput) nameInput.blur(); };
  document.addEventListener("pointerdown", closeNameKeyboard, true);
  wallpaperSelect.value = profile.wallpaperCardId;
  game.querySelector(".profile-level").textContent = profile.level;
  game.querySelector(".profile-points").textContent = profile.level >= 50 ? "MAX LEVEL" : profile.points + " / " + getPointsForNextLevel(profile.level) + " pt";
  game.querySelector(".profile-exp-fill").style.width = profile.level >= 50 ? "100%" : Math.min(100, profile.points / getPointsForNextLevel(profile.level) * 100) + "%";
  const updateWallpaper = () => { const card = getProfileWallpaperCard({ ...profile, wallpaperCardId: wallpaperSelect.value }); const art = game.querySelector(".profile-wallpaper-art"); art.textContent = card && card.image ? "" : (card ? card.name : "WALLPAPER"); if (card && card.image) art.style.backgroundImage = "url(" + card.image + ")"; else art.style.backgroundImage = "none"; };
  wallpaperSelect.addEventListener("change", updateWallpaper); updateWallpaper();
  const leaveProfile = () => { document.removeEventListener("pointerdown", closeNameKeyboard, true); showHomeScreen(); };
  game.querySelector("#save-profile").addEventListener("click", () => { const name = nameInput.value.trim(); if (!name || name.length > 12) { nameInput.setCustomValidity("プレイヤー名は1〜12文字で入力してください。"); nameInput.reportValidity(); return; } nameInput.setCustomValidity(""); profile.playerName = name; profile.wallpaperCardId = wallpaperSelect.value; savePlayerProfile(profile); leaveProfile(); });
  game.querySelector("#profile-back").addEventListener("click", leaveProfile);
}
function showStoryScreen() {
  const game = document.getElementById("game");
  game.innerHTML = '<div class="menu-screen story-screen"><h1>ストーリー</h1><button type="button" id="story-back">戻る</button></div>';
  game.querySelector("#story-back").addEventListener("click", showHomeScreen);
}

function showHomeScreen() {
  const game = document.getElementById("game");
  const profile = getPlayerProfile();
  const wallpaper = getProfileWallpaperCard(profile);
  game.innerHTML = '<div class="menu-screen profile-home-screen"><div class="home-wallpaper"><div class="home-wallpaper-art"></div></div><div class="home-menu-content"><h1>創星のクロスブレイヴ</h1><div class="home-player-summary"><button type="button" class="home-player-name" aria-label="プレイヤー名とプロフィールを編集"></button><span>Lv.<b></b></span></div><div class="menu-button-list"><button type="button" id="online-match">オンライン対戦</button><button type="button" id="cpu-match">トレーニング</button><button type="button" id="open-story">ストーリー</button><button type="button" id="open-decks">デッキ編集</button></div></div></div>';
  const art = game.querySelector(".home-wallpaper-art");
  art.textContent = wallpaper && wallpaper.image ? "" : (wallpaper ? wallpaper.name : "WALLPAPER");
  if (wallpaper && wallpaper.image) art.style.backgroundImage = "url(" + wallpaper.image + ")";
  game.querySelector(".home-player-name").textContent = profile.playerName;
  game.querySelector(".home-player-summary b").textContent = profile.level;
  game.querySelector("#online-match").addEventListener("click", () => showBattleSetup("online"));
  game.querySelector("#cpu-match").addEventListener("click", () => showBattleSetup("cpu"));
  game.querySelector("#open-story").addEventListener("click", showStoryScreen);
  game.querySelector("#open-decks").addEventListener("click", showDeckList);
  game.querySelector(".home-player-summary").addEventListener("click", showPlayerProfile);
}


function getBattleDeckStorageKey(mode) {
  return mode === "online" ? "crossBraveActiveDeckId_online" : "crossBraveActiveDeckId_cpu";
}

function getBattleDeckId(mode) {
  return localStorage.getItem(getBattleDeckStorageKey(mode)) || localStorage.getItem("crossBraveActiveDeckId") || "";
}

function showBattleSetup(mode) {
  const game = document.getElementById("game");
  const decks = getSavedDecks();
  const savedId = getBattleDeckId(mode);
  const selected = decks.find((deck) => deck.id === savedId && Array.isArray(deck.cardIds) && deck.cardIds.length === DECK_SIZE);
  const modeName = mode === "online" ? "オンライン対戦" : "トレーニング";
  game.innerHTML = `
    <div class="menu-screen">
      <h1>${modeName}</h1>
      <p id="battle-setup-deck-name"></p>
      <div class="menu-button-list">
        <button type="button" id="choose-battle-deck">使用デッキ</button>
        <button type="button" id="begin-battle" ${selected ? "" : "disabled"}>開始</button>
        <button type="button" id="battle-setup-back">戻る</button>
      </div>
    </div>`;
  const deckName = game.querySelector("#battle-setup-deck-name");
  deckName.textContent = selected ? "使用デッキ：" + (selected.name || "デッキ") : "使用デッキ：未選択";
  game.querySelector("#choose-battle-deck").addEventListener("click", () => showBattleDeckSelection(mode));
  game.querySelector("#begin-battle").addEventListener("click", () => {
    const currentDecks = getSavedDecks();
    const active = currentDecks.find((deck) => deck.id === getBattleDeckId(mode) && Array.isArray(deck.cardIds) && deck.cardIds.length === DECK_SIZE);
    if (!active) {
      deckName.textContent = "使用デッキ：40枚のデッキを選択してください。";
      return;
    }
    localStorage.setItem("crossBraveBattleMode", mode);
    showBattleScreen();
  });
  game.querySelector("#battle-setup-back").addEventListener("click", showHomeScreen);
}

function showBattleDeckSelection(mode) {
  const game = document.getElementById("game");
  const decks = getSavedDecks();
  const currentId = getBattleDeckId(mode);
  let selectedId = currentId;
  game.innerHTML = `
    <div class="menu-screen deck-list-screen battle-deck-selection-screen">
      <h1>使用デッキ</h1>
      <div class="deck-list-items"></div>
      <div class="menu-button-list">
        <button type="button" id="confirm-battle-deck">選択</button>
        <button type="button" id="cancel-battle-deck">戻る</button>
      </div>
    </div>`;
  const list = game.querySelector(".deck-list-items");
  if (!decks.length) list.innerHTML = '<p class="menu-note">デッキはまだありません。</p>';
  decks.forEach((deck, index) => {
    const count = Array.isArray(deck.cardIds) ? deck.cardIds.length : 0;
    const row = document.createElement("div");
    row.className = "battle-deck-row";
    const label = document.createElement("label");
    label.className = "battle-deck-choice";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = deck.id === selectedId;
    checkbox.disabled = count !== DECK_SIZE;
    checkbox.addEventListener("change", () => {
      selectedId = checkbox.checked ? deck.id : "";
      list.querySelectorAll('input[type="checkbox"]').forEach((other) => {
        if (other !== checkbox) other.checked = false;
      });
    });
    const name = document.createElement("strong");
    name.textContent = deck.name || `デッキ${index + 1}`;
    const amount = document.createElement("span");
    amount.textContent = `${count} / ${DECK_SIZE}枚`;
    label.append(checkbox, name, amount);
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "battle-deck-edit";
    edit.textContent = "編集";
    edit.addEventListener("click", () => showDeckBuilder(deck.id, mode));
    row.append(label, edit);
    list.appendChild(row);
  });
  game.querySelector("#confirm-battle-deck").addEventListener("click", () => {
    const selected = decks.find((deck) => deck.id === selectedId && Array.isArray(deck.cardIds) && deck.cardIds.length === DECK_SIZE);
    if (!selected) {
      let note = game.querySelector(".menu-note");
      if (!note) {
        note = document.createElement("p");
        note.className = "menu-note";
        list.after(note);
      }
      note.textContent = "40枚のデッキを選択してください。";
      return;
    }
    localStorage.setItem(getBattleDeckStorageKey(mode), selected.id);
    showBattleSetup(mode);
  });
  game.querySelector("#cancel-battle-deck").addEventListener("click", () => showBattleSetup(mode));
}

function showDeckList() {
  const game = document.getElementById("game");
  const decks = getSavedDecks();
  game.innerHTML = `
    <div class="menu-screen deck-list-screen">
      <h1>デッキ一覧</h1>
      <div class="deck-list-items"></div>
      <div class="menu-button-list">
        <button type="button" id="create-deck">＋ 新しいデッキ</button>
        <button type="button" id="deck-list-home">ホームへ戻る</button>
      </div>
    </div>`;
  const list = game.querySelector(".deck-list-items");
  if (!decks.length) list.innerHTML = '<p class="menu-note">デッキはまだありません。新しいデッキを作成してください。</p>';
  decks.forEach((deck, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "deck-list-item";
    const count = Array.isArray(deck.cardIds) ? deck.cardIds.length : 0;
    button.innerHTML = '<strong></strong><span></span>';
    button.querySelector("strong").textContent = deck.name || `デッキ${index+1}`;
    button.querySelector("span").textContent = `${count} / ${DECK_SIZE}枚`;
    button.addEventListener("click", () => showDeckBuilder(deck.id));
    list.appendChild(button);
  });
  game.querySelector("#create-deck").addEventListener("click", () => {
    const current = getSavedDecks();
    const id = "deck-" + Date.now();
    const deck = { id, name: "デッキ" + (current.length + 1), cardIds: [], baseId: Object.keys(baseCardData)[0] || "" };
    current.push(deck);
    localStorage.setItem("crossBraveDecks", JSON.stringify(current));
    showDeckBuilder(id);
  });
  game.querySelector("#deck-list-home").addEventListener("click", showHomeScreen);
}

function showMatchMode() {
  const game = document.getElementById("game");
  game.innerHTML = `
    <div class="menu-screen">
      <h1>対戦</h1>
      <div class="menu-button-list">
        <button type="button" id="online-match">オンライン対戦</button>
        <button type="button" id="cpu-match">CPU対戦</button>
        <button type="button" id="match-home">ホームへ戻る</button>
      </div>
    </div>`;
  const start = (mode) => {
    const decks = getSavedDecks();
    const selected = decks.find((deck) => Array.isArray(deck.cardIds) && deck.cardIds.length === DECK_SIZE);
    if (!selected) {
      showDeckList();
      const note = document.createElement("p");
      note.className = "menu-note";
      note.textContent = "対戦するには40枚のデッキを保存してください。";
      document.querySelector(".deck-list-screen .menu-screen, .deck-list-screen")?.prepend(note);
      return;
    }
    localStorage.setItem(getBattleDeckStorageKey(mode), selected.id);
    localStorage.setItem("crossBraveBattleMode", mode);
    showBattleScreen();
  };
  game.querySelector("#online-match").addEventListener("click", () => start("online"));
  game.querySelector("#cpu-match").addEventListener("click", () => start("cpu"));
  game.querySelector("#match-home").addEventListener("click", showHomeScreen);
}

const rubyReadingDictionary = [
  ["氷結連弾", "ガトリングフリーズ"],
  ["刻銘", "ネームド"],
  ["第二の契約者", "セカンドファミリア"],
  ["第三の契約者", "サードファミリア"],
  ["第十の契約者", "クロスファミリア"],
  ["究極紅蓮拳", "きゅうきょくぐれんけん"],
  ["激烈紅蓮拳", "げきれつぐれんけん"],
  ["紅蓮拳", "ぐれんけん"],
  ["天技", "てんぎ"],
  ["蒼い三日月", "クレセントブルー"],
  ["紅炎流", "こうえんりゅう"],
  ["白炎流", "はくえんりゅう"],
  ["X-TUBER", "エックスチューバー"],
  ["筋肉大膨張砲", "スーパーパンプアップ・キャノン"],
  ["零煩", "れいぼん"],
  ["死霊の進軍", "インティファード・アルワーフ"],
  ["霊魂", "スピリット"],
  ["召喚", "サモン"],
  ["黄金の星果", "フォス・クリュソス"],
  ["神の塔", "テオンピルゴス"],
  ["神兵隊", "ストラティオーティス"],
  ["大神官", "メガレシノディア"],
  ["神官", "シノディア"],
  ["娑卍那組", "サバンナぐみ"],
  ["七落閻", "ドミネイトセヴン"],
  ["双魔統", "ツインルーラー"],
  ["四鎋戦犯", "しかつせんぱん"],
  ["五国大戦", "ごこくたいせん"],
  ["三牙鬼", "トライデント"],
  ["神域", "しんいき"],
  ["六柱神", "ヘキサスヒエロス"],
  ["筋肉大膨張号X", "スーパーパンプアップ・エックス"],
  ["神の杖", "ラヴドス"],
  ["星船", "イサルオンツィ"],
  ["魔力吸収角輪", "マジックアブソープションリング"],
  ["自動修復テープ", "オートリペアテープ"],
  ["魔法薬", "ポーション"],
  ["夢想の絵筆", "アメツァレン・ピンツェラ"],
  ["友好の腕輪", "フレンドシップリング"],
  ["封印帯", "シールベルト"],
  ["魔力吸引機", "マジックバキューマー"],
  ["封印黒鎖", "シールチェイン"],
  ["治癒カプセル", "カプスラ・イアーシス"],
  ["千里鏡", "カフレフティス"],
  ["虚像", "イーツァル"],
  ["箱", "ガルツェル"],
  ["槍嵐", "ティエラ"],
  ["反転大鏡", "アンチミラー"],
  ["反射", "ミラー"],
  ["拡大", "エクスパンド"],
  ["複製", "コピー"],
  ["選定", "セレクト"],
  ["遮断", "アイソレイト"],
  ["動力維持", "パワーキープ"],
  ["追尾", "トラック"],
  ["強制睡眠", "フォールアスリープ"],
  ["浮遊", "フロート"],
  ["光縄", "ライトロープ"],
  ["分裂", "ダブル"],
  ["甲空", "エアシールド"],
  ["斬空", "エアブレード"],
  ["魔力遮断壁", "アイソレイトバリア"],
  ["魔獣の召喚", "サモン"],
  ["使い魔", "ファミリア"],
  ["召喚獣", "サーヴァントビースト"],
  ["浮遊移動", "フロートムーヴ"],
  ["超移動", "ちょうムーヴ"],
  ["鎌鼬", "デスゲイル"],
  ["上昇気流", "アップドラフト"],
  ["雷地雷", "サンダーマイン"],
  ["灰燼光", "インシネレイター"],
  ["全てを断ち切る聖剣", "クシフォス・パンテムノン"],
  ["咬み千切る光輪", "ハロス・ダクヌーサ"],
  ["壊乱紅蓮拳", "かいらんぐれんけん"],
  ["起牙丸", "きがまる"],
  ["不可視の拳", "パンチャー"],
  ["竜憑共鳴", "ルナ・モタナー"],
  ["竜憑依", "ルナ・ゴラド"],
  ["悪魔の囁き", "デビルズコール"],
  ["運命の遊戯", "ルアバ・アル・マシール"],
  ["決定結界", "サンクチュアリ"],
  ["浄化", "カタルシス"],
  ["氷結", "フリージング"],
  ["残骸穿荊", "デブリスティンガー"],
  ["甲氷層", "アイスシールド"],
  ["大氷壁", "アイスウォール"],
  ["死体操術", "ネクロマンシー"],
  ["死体人形の舞踏会", "ボール・オブ・ドールズ"],
  ["紫炎流", "しえんりゅう"],
  ["紅蓮壁", "ぐれんへき"],
  ["爆薬魔拳", "ばくやくまけん"],
  ["白の世界の最果て", "ホワイト・エンド"],
  ["叢雲渦", "むらくものうず"],
  ["叢雲雨", "むらくものあめ"],
  ["杭打ち", "イルツェア"],
  ["断罪落刃", "ギロティナ"],
  ["魔力分解", "デセギテ"],
  ["異空検出", "アナザーセンス"],
  ["魔力連結", "マジックコネクト"],
  ["完全追尾", "パーフェクトトラック"],
  ["心肺停止", "ストップオブライフ"],
  ["蒼炎流", "そうえんりゅう"],
  ["纒衣紅蓮拳", "てんいぐれんけん"],
  ["紅蓮白壁", "ぐれんはくへき"],
  ["紅蓮ノ大白蛇", "クリムゾン・ホワイトスネーク"],
  ["叢雲梯子", "むらくものはしご"],
  ["第十使い魔", "クロスファミリア"]
];

function getRubyEntriesForText(value) {
  const source = String(value ?? "");
  return rubyReadingDictionary.filter(([text]) => source.includes(text)).map(([text, reading]) => ({ text, reading }));
}

function fitRubyReadings(root) {
  root.querySelectorAll(".detail-ruby").forEach((ruby) => {
    const base = ruby.querySelector(".detail-ruby-base");
    const reading = ruby.querySelector(".detail-ruby-reading");
    if (!base || !reading) return;
    const baseWidth = base.getBoundingClientRect().width;
    const readingWidth = reading.getBoundingClientRect().width;
    const maxWidth = baseWidth * 0.96;
    const scale = readingWidth > 0 ? Math.min(1, maxWidth / readingWidth) : 1;
    reading.style.transform = `translateX(-50%) scaleX(${scale})`;
  });
}

function showDeckBuilder(deckId, returnBattleMode = null) {
  const game = document.getElementById("game");
  const allCards = [
    ...Object.entries(characterCardData).map(([id, card]) => ({ id, card, category: "character" })),
    ...Object.entries(skillCardData).map(([id, card]) => ({ id, card, category: "skill" }))
  ];
  const bases = Object.entries(baseCardData);
  let deck = [];
  let selectedBase = bases[0]?.[0] || "";
  let filter = "all";
  let keyword = "";

  const savedDeck = getSavedDecks().find((item) => item.id === deckId);
  if (savedDeck && Array.isArray(savedDeck.cardIds)) {
    deck = savedDeck.cardIds.filter((id) => characterCardData[id] || skillCardData[id]).slice(0, DECK_SIZE);
    if (savedDeck.baseId && baseCardData[savedDeck.baseId]) selectedBase = savedDeck.baseId;
  }

  game.innerHTML = `
    <div class="deck-builder">
      <header class="deck-builder-header">
        <div><h2>デッキ構築</h2><p>メインデッキ40枚／同名カード最大3枚</p></div>
        <div class="deck-builder-count"><strong id="deck-count">0</strong><span> / 40枚</span></div>
      </header>
      <div class="deck-builder-main">
        <section class="deck-card-pool">
          <div class="deck-pool-tabs">
            <button id="deck-cards-tab" class="deck-pool-tab active" type="button">デッキカード</button>
            <button id="base-cards-tab" class="deck-pool-tab" type="button">ベースカード</button>
          </div>
          <div class="deck-tools" id="deck-card-tools">
            <input id="card-search" type="search" placeholder="カード名・分類で検索">
            <select id="card-filter">
              <option value="all">すべて</option>
              <option value="character">キャラクター</option>
              <option value="skill">スキル</option>
            </select>
          </div>
          <div id="card-pool-list" class="card-pool-list"></div>
          <div id="base-pool-list" class="card-pool-list" hidden></div>
        </section>
        <section class="deck-current">
          <div class="deck-current-heading"><strong>選択中のデッキ</strong><button id="clear-deck" type="button">全て外す</button></div>
          <div id="deck-selected-list" class="deck-selected-list"></div>
          <div class="base-select-label">選択中のベースカード</div>
          <div id="selected-base-name" class="selected-base-name"></div>
          <p id="deck-message" class="deck-message">カードを選んで40枚のデッキを作ろう。</p>
          <button id="save-deck" class="save-deck-button" type="button">デッキを保存</button>
          <button id="back-title" class="back-title-button" type="button">タイトルへ戻る</button>
        </section>
      </div>
    </div>
  `;

  const countLabel = game.querySelector("#deck-count");
  const pool = game.querySelector("#card-pool-list");
  const selectedList = game.querySelector("#deck-selected-list");
  const message = game.querySelector("#deck-message");
  const search = game.querySelector("#card-search");
  const filterSelect = game.querySelector("#card-filter");
  const basePool = game.querySelector("#base-pool-list");
  const deckCardsTab = game.querySelector("#deck-cards-tab");
  const baseCardsTab = game.querySelector("#base-cards-tab");
  const selectedBaseName = game.querySelector("#selected-base-name");
  let activePoolTab = "deck";

  function showBaseDetail(id, card) {
    const previous = game.querySelector(".card-detail-overlay");
    if (previous) previous.remove();
    const overlay = document.createElement("div");
    overlay.className = "card-detail-overlay";
    const effects = (card.effects || []).map(() => `
      <section class="detail-effect">
        <strong></strong>
        <div class="detail-field"><strong>条件</strong><span></span></div>
        <div class="detail-field"><strong>効果</strong><span></span></div>
      </section>
    `).join("");
    overlay.innerHTML = `
      <div class="card-detail-panel base-deck-detail-panel" role="dialog" aria-modal="true">
        <button type="button" class="card-detail-close">閉じる ×</button>
        <div class="card-detail-layout">
          <div class="card-detail-art-placeholder" aria-hidden="true"></div>
          <div class="card-detail-text">
            <div class="detail-card-type">BASE</div>
            <h2 class="detail-card-name"></h2>
            <div class="detail-field"><strong>耐久値</strong><span class="base-detail-durability"></span></div>
            <div class="base-detail-effects">${effects}</div>
          </div>
        </div>
      </div>
    `;
    const rubyForCard = cardRubyData[id] || {};
    renderDetailText(overlay.querySelector(".detail-card-name"), card.name, rubyForCard.name || getRubyEntriesForText(card.name));
    overlay.querySelector(".base-detail-durability").textContent = "●".repeat(card.durability || 0);
    overlay.querySelectorAll(".detail-effect").forEach((section, index) => {
      const effect = card.effects[index];
      renderDetailText(section.querySelector("strong"), effect.name || "効果", rubyForCard["effects." + index + ".name"] || getRubyEntriesForText(effect.name));
      const fields = section.querySelectorAll(".detail-field span");
      renderDetailText(fields[0], effect.condition || "なし", rubyForCard["effects." + index + ".condition"] || getRubyEntriesForText(effect.condition));
      renderDetailText(fields[1], effect.description || "", rubyForCard["effects." + index + ".description"] || getRubyEntriesForText(effect.description), true);
    });
    overlay.querySelector(".card-detail-close").addEventListener("click", () => overlay.remove());
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) overlay.remove();
    });
    game.appendChild(overlay);
    fitRubyReadings(overlay);
  }

  function switchPoolTab(tab) {
    activePoolTab = tab;
    const showingDeck = tab === "deck";
    deckCardsTab.classList.toggle("active", showingDeck);
    baseCardsTab.classList.toggle("active", !showingDeck);
    game.querySelector("#deck-card-tools").hidden = !showingDeck;
    pool.hidden = !showingDeck;
    basePool.hidden = showingDeck;
  }
  deckCardsTab.addEventListener("click", () => switchPoolTab("deck"));
  baseCardsTab.addEventListener("click", () => switchPoolTab("base"));

  // ルビはカードID・表示箇所ごとに個別登録する。
  // 例: cardRubyData["カードID"] = { "effects.0.description": [{ text: "召喚", reading: "サモン" }] };
  const cardRubyData = {
    // 知の神の塔：カード名の「神の塔」に作品資料の読みを適用。
    "card9377fbe6": {
      name: [{ text: "神の塔", reading: "テオンピルゴス" }]
    },
    // 魔獄よりの門：カード名の「門」はこのカード内だけ「ゲート」と読む。
    "cardf4c6ded1": {
      name: [{ text: "門", reading: "ゲート" }]
    },
    // 紅蓮拳・零／壱：紅蓮拳と数字部分を分けてルビを付け、「・」は本文側だけに表示。
    "carde11af9f": {
      name: [
        { text: "紅蓮拳", reading: "ぐれんけん" },
        { text: "零", reading: "ゼロ" }
      ]
    },
    "card6fd081c3": {
      name: [
        { text: "紅蓮拳", reading: "ぐれんけん" },
        { text: "壱", reading: "イチ" }
      ]
    }
  };

  // 作品資料_v1「2. 用語」で読みが明記された語。曖昧な「召喚」「瞬間移動」などは文脈確認まで登録しない。
  function searchForDetailTerm(term, overlay) {
    filter = "all";
    filterSelect.value = "all";
    keyword = term;
    search.value = term;
    switchPoolTab("deck");
    renderPool();
    renderBasePool();
    pool.scrollTop = 0;
    overlay.remove();
  }

  function renderDetailText(target, value, rubyEntries = [], enableSearchLinks = false, onSearch = null) {
    const source = String(value ?? "");
    const entries = rubyEntries
      .filter((entry) => entry && entry.text && entry.reading)
      .sort((a, b) => b.text.length - a.text.length);
    const appendSearchButton = (label, term) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "detail-search-link";
      button.textContent = label;
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        if (typeof onSearch === "function") {
          onSearch(term);
          return;
        }
        const overlay = target.closest(".card-detail-overlay");
        if (overlay) searchForDetailTerm(term, overlay);
      });
      target.appendChild(button);
    };
    let index = 0;
    while (index < source.length) {
      if (enableSearchLinks && (source[index] === "【" || source[index] === "『" || source[index] === "《")) {
        const open = source[index];
        const close = open === "【" ? "】" : (open === "『" ? "』" : "》");
        const end = source.indexOf(close, index + 1);
        if (end > index + 1) {
          target.appendChild(document.createTextNode(open));
          const content = source.slice(index + 1, end);
          if (open === "【") {
            content.split(/(／|、|,)/).forEach((part) => {
              if (!part) return;
              if (/^(／|、|,)$/.test(part)) target.appendChild(document.createTextNode(part));
              else appendSearchButton(part, part);
            });
          } else {
            appendSearchButton(content, content);
          }
          target.appendChild(document.createTextNode(close));
          index = end + 1;
          continue;
        }
      }
      const match = entries.find((entry) => source.startsWith(entry.text, index));
      if (!match) {
        target.appendChild(document.createTextNode(source[index]));
        index += 1;
        continue;
      }
      const ruby = document.createElement("span");
      ruby.className = "detail-ruby";
      const base = document.createElement("span");
      base.className = "detail-ruby-base";
      base.textContent = match.text;
      const reading = document.createElement("span");
      reading.className = "detail-ruby-reading";
      reading.textContent = match.reading;
      ruby.append(base, reading);
      target.appendChild(ruby);
      index += match.text.length;
    }
  }

  function showCardDetail(id, card) {
    const old = game.querySelector(".card-detail-overlay");
    if (old) old.remove();
    const conditionText = card.growthCondition || card.entryCondition || "";
    const isGrowthCharacter = card.type !== "skill" && /に重ねる/.test(conditionText);
    const category = card.type === "skill" ? "SKILL" : (isGrowthCharacter ? "GROW UP CHARACTER" : "CHARACTER");
    const overlay = document.createElement("div");
    overlay.className = "card-detail-overlay";
    const richValues = {
      name: card.name || "カード",
      groups: (card.groups || []).length ? "【" + card.groups.join("／") + "】" : "",
      health: card.health ? "●".repeat(card.health) : "",
      growthCondition: conditionText,
      condition: card.condition || "",
      cost: (card.costText || "").replace(/\b(magic|heaven|nether|imagination)(?=\d|$)/gi, (key) => ({ magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" }[key.toLowerCase()] || key)),
      description: card.description || "",
      stats: [card.attack != null ? "攻" + card.attack : "", card.defense != null ? "防" + card.defense : "", card.resources ? Object.entries(card.resources).map(([key,value]) => ({ magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" }[key] || key) + value).join(" ") : ""].filter(Boolean).join("　")
    };
    const addField = (label, value, key) => value
      ? `<div class="detail-field"><strong>${label}</strong><span data-ruby-key="${key}"></span></div>`
      : "";
    const effects = Array.isArray(card.effects) ? card.effects : [];
    const effectMarkup = effects.map((effect, index) => {
      const prefix = "effects." + index + ".";
      richValues[prefix + "name"] = effect.name || "効果";
      richValues[prefix + "condition"] = effect.condition || "なし";
      const resourceNames = { magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" };
      const costText = effect.costText || (effect.cost ? Object.entries(effect.cost).map(([key,value]) => (resourceNames[key.toLowerCase()] || key) + value).join("／") : "");
      richValues[prefix + "cost"] = costText.replace(/\b(magic|heaven|nether|imagination)(?=\d|$)/gi, (key) => resourceNames[key.toLowerCase()] || key);
      richValues[prefix + "description"] = effect.description || "";
      return `
        <section class="detail-effect">
          <strong data-ruby-key="${prefix}name"></strong>
          ${addField("条件", richValues[prefix + "condition"], prefix + "condition")}
          ${addField("消費", richValues[prefix + "cost"], prefix + "cost")}
          ${addField("効果", richValues[prefix + "description"], prefix + "description")}
        </section>
      `;
    }).join("");
    overlay.innerHTML = `
      <div class="card-detail-panel" role="dialog" aria-modal="true">
        <button type="button" class="card-detail-close">閉じる ×</button>
        <div class="card-detail-layout">
          <div class="card-detail-art-placeholder" aria-hidden="true"></div>
          <div class="card-detail-text">
            <div class="detail-card-type">${category}</div>
            <h2 class="detail-card-name" data-ruby-key="name"></h2>
            <div class="detail-card-groups" data-ruby-key="groups"></div>
            ${addField("体力", richValues.health, "health")}
            ${addField(isGrowthCharacter ? "成長条件" : "参戦条件", richValues.growthCondition, "growthCondition")}
            ${addField("使用条件", richValues.condition, "condition")}
            ${addField("消費", richValues.cost, "cost")}
            ${addField("効果", richValues.description, "description")}
            ${addField("ステータス", richValues.stats, "stats")}
            ${effectMarkup}
          </div>
        </div>
      </div>
    `;
    const rubyForCard = cardRubyData[id] || {};
    overlay.querySelectorAll("[data-ruby-key]").forEach((element) => {
      const key = element.dataset.rubyKey;
      renderDetailText(element, richValues[key], rubyForCard[key] || getRubyEntriesForText(richValues[key]), ["groups", "growthCondition", "condition", "description"].includes(key) || (key.startsWith("effects.") && (key.endsWith(".condition") || key.endsWith(".description"))));
    });
    overlay.querySelector(".card-detail-close").addEventListener("click", () => overlay.remove());
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) overlay.remove();
    });
    game.appendChild(overlay);
    fitRubyReadings(overlay);
  }
  function cardCount(cardName) {
    return deck.filter((id) => (characterCardData[id] || skillCardData[id])?.name === cardName).length;
  }

  function renderPool() {
    const q = keyword.trim().toLowerCase();
    const visible = allCards.filter(({ card, category }) => {
      const matchesFilter = filter === "all" || category === filter;
      const effectText = (card.effects || []).flatMap((effect) => [effect.condition || "", effect.description || ""]);
      const text = [card.name, ...(card.groups || []), card.condition || "", card.entryCondition || "", card.growthCondition || "", card.description || "", ...effectText].join(" ").toLowerCase();
      return matchesFilter && (!q || text.includes(q));
    });
    pool.innerHTML = "";
    visible.forEach(({ id, card, category }) => {
      const count = cardCount(card.name);
      const item = document.createElement("button");
      item.className = "card-pool-item";
      const conditionText = card.growthCondition || card.entryCondition || "";
      const isGrowthCharacter = card.type !== "skill" && /に重ねる/.test(conditionText);
      const typeLabel = category === "skill" ? "SKILL" : (isGrowthCharacter ? "GROW UP CHARACTER" : "CHARACTER");
      item.innerHTML = `<div class="pool-card-art-placeholder" aria-hidden="true"></div><div class="pool-card-info"><span class="pool-card-type"></span><span class="pool-card-name"></span><span class="pool-card-groups"></span></div><span class="pool-card-count"></span><div class="pool-card-actions"><button type="button" class="pool-detail-button">詳細</button><button type="button" class="pool-add-button">＋</button></div>`;
      item.querySelector(".pool-card-type").textContent = typeLabel;
      item.querySelector(".pool-card-name").textContent = card.name;
      item.querySelector(".pool-card-groups").textContent = (card.groups || []).join("／");
      item.querySelector(".pool-card-count").textContent = count ? count + "/3" : "0/3";
      const addButton = item.querySelector(".pool-add-button");
      addButton.disabled = count >= MAX_COPIES_PER_CARD || deck.length >= DECK_SIZE;
      addButton.addEventListener("click", () => {
        if (deck.length < DECK_SIZE && cardCount(card.name) < MAX_COPIES_PER_CARD) {
          deck.push(id);
          render();
        }
      });
      item.querySelector(".pool-detail-button").addEventListener("click", () => showCardDetail(id, card));

      pool.appendChild(item);
    });
    if (!visible.length) pool.innerHTML = '<p class="deck-empty">該当するカードがありません。</p>';
  }

  function renderBasePool() {
    const q = keyword.trim().toLowerCase();
    basePool.innerHTML = "";
    bases.filter(([id, card]) => !q || card.name.toLowerCase().includes(q)).forEach(([id, card]) => {
      const item = document.createElement("div");
      item.className = "base-pool-item";
      const info = document.createElement("div");
      info.className = "base-pool-info";
      const name = document.createElement("strong");
      name.textContent = card.name;
      const durability = document.createElement("span");
      durability.textContent = "耐久値 " + "●".repeat(card.durability || 0);
      info.append(name, durability);
      const actions = document.createElement("div");
      actions.className = "base-pool-actions";
      const detail = document.createElement("button");
      detail.type = "button";
      detail.textContent = "詳細";
      detail.addEventListener("click", () => showBaseDetail(id, card));
      const choose = document.createElement("button");
      choose.type = "button";
      choose.textContent = selectedBase === id ? "選択中" : "選択";
      choose.classList.toggle("chosen", selectedBase === id);
      choose.addEventListener("click", () => {
        selectedBase = id;
        renderBasePool();
        selectedBaseName.textContent = card.name + "（耐久値 " + "●".repeat(card.durability || 0) + "）";
      });
      actions.append(detail, choose);
      item.append(info, actions);
      basePool.appendChild(item);
    });
    if (!basePool.children.length) basePool.innerHTML = '<p class="deck-empty">該当するベースカードがありません。</p>';
  }

  function renderSelected() {
    selectedList.innerHTML = "";
    deck.forEach((id, index) => {
      const card = characterCardData[id] || skillCardData[id];
      if (!card) return;
      const item = document.createElement("button");
      item.type = "button";
      item.className = "deck-selected-item";
      item.innerHTML = '<span class="selected-index"></span><span class="selected-name"></span><span class="selected-actions"><button type="button" class="selected-detail">詳細</button><button type="button" class="selected-remove">×</button></span>';
      item.querySelector(".selected-index").textContent = String(index + 1).padStart(2, "0");
      item.querySelector(".selected-name").textContent = card.name;
      item.querySelector(".selected-detail").addEventListener("click", (event) => {
        event.stopPropagation();
        showCardDetail(id, card);
      });
      item.querySelector(".selected-remove").addEventListener("click", () => {
        deck.splice(index, 1);
        render();
      });
      selectedList.appendChild(item);
    });
    if (!deck.length) selectedList.innerHTML = '<p class="deck-empty">まだカードが選ばれていません。</p>';
  }

  function render() {
    countLabel.textContent = deck.length;
    countLabel.classList.toggle("complete", deck.length === DECK_SIZE);
    renderPool();
    renderSelected();
    renderBasePool();
    const chosenBase = baseCardData[selectedBase];
    selectedBaseName.textContent = chosenBase
      ? chosenBase.name + "（耐久値 " + "●".repeat(chosenBase.durability || 0) + "）"
      : "未選択";
    message.textContent = deck.length === DECK_SIZE
      ? "40枚そろったよ。ベースを選んで保存できるよ。"
      : "あと " + (DECK_SIZE - deck.length) + " 枚選択してください。";
  }

  search.addEventListener("input", () => {
    keyword = search.value;
    renderPool();
    renderBasePool();
  });
  filterSelect.addEventListener("change", () => {
    filter = filterSelect.value;
    renderPool();
  });
  game.querySelector("#clear-deck").addEventListener("click", () => {
    deck = [];
    render();
  });
  game.querySelector("#save-deck").addEventListener("click", () => {
    try {
      const validDeck = buildDeck(deck);
      const decks = getSavedDecks();
      const target = decks.find((item) => item.id === deckId);
      if (!target) throw new Error("保存先のデッキが見つかりません。");
      target.cardIds = validDeck;
      target.baseId = selectedBase;
      localStorage.setItem("crossBraveDecks", JSON.stringify(decks));
      if (returnBattleMode) showBattleDeckSelection(returnBattleMode);
      else showDeckList();
    } catch (error) {
      message.textContent = error.message;
    }
  });
  game.querySelector("#back-title").textContent = "デッキ一覧へ戻る";
  game.querySelector("#back-title").addEventListener("click", () => {
    if (returnBattleMode) showBattleDeckSelection(returnBattleMode);
    else showDeckList();
  });

  render();
}

function shuffleDeck(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// ベースカードはこのデータを追加するだけで登録できる共通形式
const baseCardData = {
  "worldAllianceHQ": {
    "type": "base",
    "name": "世界連盟本部",
    "durability": 5,
    "effects": [
      {
        "name": "招集命令",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから【世界連盟／魔導士協会】のキャラ1体を手札に加える。"
      }
    ],
    "sourceText": "base\n\n**世界連盟本部**\n\n耐久値●●●●●\n\nイラスト（横長のフレーム）\n\n**招集命令**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから【世界連盟／魔導士協会】のキャラ1体を手札に加える。"
  },
  "card7dbdd0b6": {
    "type": "base",
    "name": "筋肉大膨張号X",
    "durability": 4,
    "effects": [
      {
        "name": "仲間集めの旅路",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから【メルト一行】のキャラ1体を手札に加える。"
      },
      {
        "name": "筋肉大膨張砲",
        "condition": "【メルト一行】の自キャラが3体以上いる時",
        "description": "敵1体に5ダメージを与える。"
      }
    ],
    "sourceText": "base\n\n**筋肉大膨張号X**\n\n耐久値●●●●\n\nイラスト（横長のフレーム）\n\n**仲間集めの旅路**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから【メルト一行】のキャラ1体を手札に加える。\n\n**筋肉大膨張砲**\n\n条件：【メルト一行】の自キャラが3体以上いる時\n\n効果：敵1体に5ダメージを与える。"
  },
  "card85c6aa85": {
    "type": "base",
    "name": "私立マジポリア魔法学園",
    "durability": 4,
    "effects": [
      {
        "name": "魔法の学び舎",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから【魔導士】のキャラ1体を手札に加える。"
      },
      {
        "name": "魔導書館",
        "condition": "【魔導士】のキャラがいる時",
        "description": "デッキから【魔法／魔道具】のスキル1枚を手札に加える。"
      }
    ],
    "sourceText": "base\n\n**私立マジポリア魔法学園**\n\n耐久値●●●●\n\nイラスト（横長のフレーム）\n\n**魔法の学び舎**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから【魔導士】のキャラ1体を手札に加える。\n\n**魔導書館**\n\n条件：【魔導士】のキャラがいる時\n\n効果：デッキから【魔法／魔道具】のスキル1枚を手札に加える。"
  },
  "carddfd7df6b": {
    "type": "base",
    "name": "陥落せしヴァリアール城",
    "durability": 4,
    "effects": [
      {
        "name": "魔獄王の支配",
        "condition": "常時",
        "effectId": "continuousGroupAttack300",
        "targetGroup": "魔獄軍",
        "description": "【魔獄軍】の自キャラの攻撃力を+300する。"
      }
    ],
    "sourceText": "base\n\n**陥落せしヴァリアール城**\n\n耐久値●●●●\n\nイラスト（横長のフレーム）\n\n**魔獄王の支配**\n\n条件：常時\n\n効果：【魔獄軍】の自キャラの攻撃力を+300する。"
  },
  "card737b0277": {
    "type": "base",
    "name": "クロム王国首都ヴァンプシティ",
    "durability": 5,
    "effects": [
      {
        "name": "夜の王国",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから【ヴァンプ】のカード1枚を手札に加える。"
      },
      {
        "name": "国家防衛軍最上位戦闘部隊",
        "condition": "耐久値3以下の時",
        "description": "デッキ・リタイアから【夜の騎士団】の自キャラ1体を参戦させる。"
      }
    ],
    "sourceText": "base\n\n**クロム王国首都ヴァンプシティ**\n\n耐久値●●●●●\n\nイラスト（横長のフレーム）\n\n**夜の王国**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから【ヴァンプ】のカード1枚を手札に加える。\n\n**国家防衛軍最上位戦闘部隊**\n\n条件：耐久値3以下の時\n\n効果：デッキ・リタイアから【夜の騎士団】の自キャラ1体を参戦させる。"
  },
  "card9377fbe6": {
    "type": "base",
    "name": "知の神の塔",
    "durability": 5,
    "effects": [
      {
        "name": "千里鏡",
        "condition": "フィールドの自キャラの数が敵の数以下の時",
        "description": "相手の手札をランダムに1枚見る。それが【魔人／魔獣】のキャラなら、デッキから【神兵隊／神官】のキャラか『知の神グノウ』1体を手札に加える。"
      }
    ],
    "sourceText": "base\n\n**知の神の塔**\n\n耐久値●●●●●\n\nイラスト（横長のフレーム）\n\n**千里鏡**\n\n条件：フィールドの自キャラの数が敵の数以下の時\n\n効果：相手の手札をランダムに1枚見る。それが【魔人／魔獣】のキャラなら、デッキから【神兵隊／神官】のキャラか『知の神グノウ』1体を手札に加える。"
  },
  "cardb3b1fde5": {
    "type": "base",
    "name": "マウトの屋敷",
    "durability": 4,
    "effects": [
      {
        "name": "マウトの水晶玉",
        "condition": "【マウトの一団】のキャラがいる時",
        "description": "デッキから『マリカ・マウト』を手札に加える。"
      }
    ],
    "sourceText": "base\n\n**マウトの屋敷**\n\n耐久値●●●●\n\nイラスト（横長のフレーム）\n\n**マウトの水晶玉**\n\n条件：【マウトの一団】のキャラがいる時\n\n効果：デッキから『マリカ・マウト』を手札に加える。"
  },
  "carde809ecb4": {
    "type": "base",
    "name": "闇の巣食う街ワルチア",
    "durability": 5,
    "effects": [
      {
        "name": "繰り返される抗争",
        "condition": "自分のメインフェイズ時",
        "description": "デッキから【裏社会】のカード1枚を手札に加える。耐久値が3以下なら、さらに手札から【ヤクザ】のキャラ1体を参戦させる。"
      }
    ],
    "sourceText": "base\n\n**闇の巣食う街ワルチア**\n\n耐久値●●●●●\n\nイラスト（横長のフレーム）\n\n**繰り返される抗争**\n\n条件：自分のメインフェイズ時\n\n効果：デッキから【裏社会】のカード1枚を手札に加える。耐久値が3以下なら、さらに手札から【ヤクザ】のキャラ1体を参戦させる。"
  },
  "card446defcb": {
    "type": "base",
    "name": "ヘワギス平和記念公園",
    "durability": 4,
    "effects": [
      {
        "name": "平和祈願",
        "condition": "自分のメインフェイズ時",
        "description": "自キャラ1体の体力を1回復する。"
      }
    ],
    "sourceText": "base\n\n**ヘワギス平和記念公園**\n\n耐久値●●●●\n\nイラスト（横長のフレーム）\n\n**平和祈願**\n\n条件：自分のメインフェイズ時\n\n効果：自キャラ1体の体力を1回復する。"
  },
  "card239f3734": {
    "type": "base",
    "name": "魔獄最下層ボトム",
    "durability": 5,
    "effects": [
      {
        "name": "濃密なる魔力",
        "condition": "常時",
        "effectId": "continuousGroupAttack300",
        "targetGroup": "魔獣",
        "description": "【魔獣】の自キャラの攻撃力を+300する。"
      }
    ],
    "sourceText": "base\n\n**魔獄最下層ボトム**\n\n耐久値●●●●●\n\nイラスト（横長のフレーム）\n\n**濃密なる魔力**\n\n条件：常時\n\n効果：【魔獣】の自キャラの攻撃力を+300する。\n\n---"
  }
};

function showBattleScreen() {
  const game = document.getElementById("game");
  game.innerHTML = `
    <div class="battle-board">
      <div class="side-panel side-left">
        <div class="side-zone opponent-left-zone">
          <div class="opponent-deck">デッキ</div>
          <button type="button" class="opponent-retire graveyard-zone" data-zone-owner="opponent" data-zone-type="retire"><span class="graveyard-label">リタイア</span></button>
        </div>
        <div class="side-zone player-left-zone">
          <button type="button" class="player-nether graveyard-zone" data-zone-owner="player" data-zone-type="nether"><span class="graveyard-label">冥府</span></button>
          <button class="base-zone player-base" data-owner="player" aria-label="自分のベース">
            <span class="base-name"></span>
            <span class="base-durability"></span>
          </button>
        </div>
      </div>

      <div class="battle-center">
        <div class="opponent-hand">
          <div class="hand-card"></div><div class="hand-card"></div>
          <div class="hand-card"></div><div class="hand-card"></div>
          <div class="hand-card"></div>
        </div>
        <div class="opponent-field">
          <div class="card-slot"></div><div class="card-slot"></div>
          <div class="card-slot"></div><div class="card-slot"></div>
          <div class="card-slot"></div>
        </div>
        <div class="player-field">
          <div class="card-slot"></div><div class="card-slot"></div>
          <div class="card-slot"></div><div class="card-slot"></div>
          <div class="card-slot"></div>
        </div>
        <div class="player-hand">
          <div class="hand-card"></div><div class="hand-card"></div>
          <div class="hand-card"></div><div class="hand-card"></div>
          <div class="hand-card"></div>
        </div>
        <div class="battle-status">
          <div class="turn-indicator" data-turn="player">
            <div class="turn-number">TURN 1</div>
            <div class="turn-phase-list"><div class="phase-item" data-phase="draw">ドローフェイズ</div><span class="phase-arrow">▼</span><div class="phase-item active" data-phase="main">メインフェイズ</div><span class="phase-arrow">▼</span><div class="phase-item" data-phase="battle">バトルフェイズ</div><button type="button" class="battle-progress">進行</button></div>
          </div>
          <div class="battle-timer">
            <span>制限時間</span>
            <strong>１：５９</strong>
          </div>
        </div>
      </div>

      <div class="side-panel side-right">
        <div class="side-zone opponent-right-zone">
          <button class="base-zone opponent-base" data-owner="opponent">
            <span>相手ベース</span>
            <span>—</span>
          </button>
          <button type="button" class="opponent-nether graveyard-zone" data-zone-owner="opponent" data-zone-type="nether"><span class="graveyard-label">冥府</span></button>
        </div>
        <div class="side-zone player-right-zone">
          <button type="button" class="player-retire graveyard-zone" data-zone-owner="player" data-zone-type="retire"><span class="graveyard-label">リタイア</span></button>
          <div class="player-deck">デッキ</div>
        </div>
      </div>

      <button class="battle-menu" aria-label="メニュー">≡</button>
      <div class="battle-menu-overlay" hidden>
        <div class="battle-menu-backdrop"></div>
        <section class="battle-menu-panel" role="dialog" aria-modal="true" aria-label="対戦メニュー">
          <div class="battle-menu-heading">
            <h2>MENU</h2>
            <button type="button" class="battle-menu-close" aria-label="メニューを閉じる">×</button>
          </div>
          <div class="battle-menu-items">
            <button type="button" data-menu-action="surrender">降参</button>
            <button type="button" data-menu-action="retry">やり直す</button>
            <button type="button" data-menu-action="deck">使用デッキ確認</button>
            <button type="button" data-menu-action="sound">サウンド設定</button>
          </div>
        </section>
      </div>
      <div class="card-detail-overlay" hidden>
        <div class="card-detail base-detail">
          <button class="card-detail-close">閉じる</button>
          <div class="base-card-preview">
            <div class="base-card-heading">
              <span class="base-type">base</span>
              <strong class="base-card-title"></strong>
              <span class="base-card-durability"></span>
            </div>
            <div class="base-effect-list"></div>
          </div>
          <p class="base-status-message">効果を選択してください。</p>
          <button class="base-activate" disabled>効果処理は未実装</button>
        </div>
      </div>
    </div>
  `;

  const battleMenuButton = game.querySelector(".battle-menu");
  const battleMenuOverlay = game.querySelector(".battle-menu-overlay");
  const surrenderMenuButton = battleMenuOverlay.querySelector('[data-menu-action="surrender"]');
  surrenderMenuButton?.addEventListener("click", () => {
    const confirmOverlay = document.createElement("div");
    confirmOverlay.className = "battle-confirm-overlay battle-menu-confirm";
    confirmOverlay.innerHTML = '<div class="battle-confirm-panel"><p>降参しますか？</p><div><button type="button" class="confirm-yes">はい</button><button type="button" class="confirm-no">いいえ</button></div></div>';
    confirmOverlay.addEventListener("click", (event) => {
      if (event.target === confirmOverlay) confirmOverlay.remove();
      event.stopPropagation();
    });
    confirmOverlay.querySelector(".confirm-no").addEventListener("click", () => confirmOverlay.remove());
    confirmOverlay.querySelector(".confirm-yes").addEventListener("click", () => {
      confirmOverlay.remove();
      battleMenuOverlay.hidden = true;
      finishGame("lose", "降参");
    });
    game.querySelector(".battle-board").appendChild(confirmOverlay);
  });
  const deckMenuButton = battleMenuOverlay.querySelector('[data-menu-action="deck"]');
  deckMenuButton?.addEventListener("click", () => {
    const existing = game.querySelector(".battle-deck-view-overlay");
    if (existing) existing.remove();
    const deckOverlay = document.createElement("div");
    deckOverlay.className = "battle-deck-view-overlay";
    deckOverlay.innerHTML = '<div class="battle-deck-view-backdrop"></div><section class="battle-deck-view-panel" role="dialog" aria-modal="true" aria-label="使用デッキ"><header><h2>使用デッキ</h2><button type="button" class="battle-deck-view-close">閉じる ×</button></header><div class="battle-deck-view-base"></div><p class="battle-deck-view-count"></p><div class="battle-deck-view-list"></div></section>';
    const deckBase = baseCardData[savedDeck?.baseId] || baseCardData.worldAllianceHQ;
    deckOverlay.querySelector(".battle-deck-view-base").textContent = "BASE　" + (deckBase?.name || "未設定");
    const deckIds = Array.isArray(savedDeck?.cardIds) ? savedDeck.cardIds : [];
    deckOverlay.querySelector(".battle-deck-view-count").textContent = "メインデッキ　" + deckIds.length + " / " + DECK_SIZE + "枚";
    const counts = new Map();
    deckIds.forEach((id) => {
      const card = characterCardData[id] || skillCardData[id];
      if (!card) return;
      const key = (card.type === "skill" ? "skill:" : "character:") + card.name;
      const entry = counts.get(key) || { name: card.name, type: card.type, count: 0 };
      entry.count += 1;
      counts.set(key, entry);
    });
    const list = deckOverlay.querySelector(".battle-deck-view-list");
    if (!counts.size) {
      const empty = document.createElement("p");
      empty.textContent = "デッキにカードがありません。";
      list.appendChild(empty);
    } else {
      [...counts.values()].sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name, "ja") : a.type === "character" ? -1 : 1)).forEach((entry) => {
        const row = document.createElement("div");
        row.className = "battle-deck-view-row";
        const type = document.createElement("span");
        type.textContent = entry.type === "skill" ? "SKILL" : "CHARACTER";
        const name = document.createElement("strong");
        name.textContent = entry.name;
        const count = document.createElement("b");
        count.textContent = "×" + entry.count;
        row.append(type, name, count);
        list.appendChild(row);
      });
    }
    const closeDeckView = () => deckOverlay.remove();
    deckOverlay.querySelector(".battle-deck-view-close").addEventListener("click", closeDeckView);
    deckOverlay.querySelector(".battle-deck-view-backdrop").addEventListener("click", closeDeckView);
    game.querySelector(".battle-board").appendChild(deckOverlay);
  });
  const soundMenuButton = battleMenuOverlay.querySelector('[data-menu-action="sound"]');
  soundMenuButton?.addEventListener("click", () => {
    battleMenuOverlay.hidden = true;
    const existing = game.querySelector(".battle-sound-overlay");
    if (existing) existing.remove();
    let settings = { bgm: 70, se: 70, bgmEnabled: true, seEnabled: true };
    try {
      const saved = JSON.parse(localStorage.getItem("crossBraveSoundSettings") || "null");
      if (saved && typeof saved === "object") settings = { ...settings, ...saved };
    } catch {}
    const overlay = document.createElement("div");
    overlay.className = "battle-sound-overlay";
    overlay.innerHTML = '<div class="battle-sound-backdrop"></div><section class="battle-sound-panel" role="dialog" aria-modal="true" aria-label="サウンド設定"><header><h2>サウンド設定</h2><button type="button" class="battle-sound-close">閉じる ×</button></header><div class="battle-sound-setting"><label><input type="checkbox" data-sound-toggle="bgm"> BGM</label><div class="battle-sound-slider"><input type="range" min="0" max="100" step="1" data-sound-volume="bgm"><output data-sound-value="bgm"></output></div></div><div class="battle-sound-setting"><label><input type="checkbox" data-sound-toggle="se"> 効果音</label><div class="battle-sound-slider"><input type="range" min="0" max="100" step="1" data-sound-volume="se"><output data-sound-value="se"></output></div></div><p class="battle-sound-note">音源は未設定です。設定は保存され、音源追加後に反映されます。</p></section>';
    const saveSettings = () => {
      try { localStorage.setItem("crossBraveSoundSettings", JSON.stringify(settings)); } catch {}
    };
    ["bgm", "se"].forEach((kind) => {
      const toggle = overlay.querySelector('[data-sound-toggle="' + kind + '"]');
      const slider = overlay.querySelector('[data-sound-volume="' + kind + '"]');
      const output = overlay.querySelector('[data-sound-value="' + kind + '"]');
      const enabledKey = kind === "bgm" ? "bgmEnabled" : "seEnabled";
      toggle.checked = settings[enabledKey] !== false;
      slider.value = Math.max(0, Math.min(100, Number(settings[kind]) || 0));
      output.textContent = slider.value + "%";
      slider.disabled = !toggle.checked;
      toggle.addEventListener("change", () => {
        settings[enabledKey] = toggle.checked;
        slider.disabled = !toggle.checked;
        saveSettings();
      });
      slider.addEventListener("input", () => {
        settings[kind] = Number(slider.value);
        output.textContent = slider.value + "%";
        saveSettings();
      });
    });
    const close = () => overlay.remove();
    overlay.querySelector(".battle-sound-close").addEventListener("click", close);
    overlay.querySelector(".battle-sound-backdrop").addEventListener("click", close);
    game.querySelector(".battle-board").appendChild(overlay);
    overlay.querySelector(".battle-sound-close").focus({ preventScroll: true });
  });
  const retryMenuButton = battleMenuOverlay.querySelector('[data-menu-action="retry"]');
  if (localStorage.getItem("crossBraveBattleMode") === "online") retryMenuButton?.remove();
  retryMenuButton?.addEventListener("click", () => {
    const confirmOverlay = document.createElement("div");
    confirmOverlay.className = "battle-confirm-overlay battle-menu-confirm";
    confirmOverlay.innerHTML = '<div class="battle-confirm-panel"><p>対戦を最初からやり直しますか？</p><div><button type="button" class="confirm-yes">はい</button><button type="button" class="confirm-no">いいえ</button></div></div>';
    confirmOverlay.addEventListener("click", (event) => {
      if (event.target === confirmOverlay) confirmOverlay.remove();
      event.stopPropagation();
    });
    confirmOverlay.querySelector(".confirm-no").addEventListener("click", () => confirmOverlay.remove());
    confirmOverlay.querySelector(".confirm-yes").addEventListener("click", () => showBattleScreen());
    game.querySelector(".battle-board").appendChild(confirmOverlay);
  });
  const closeBattleMenu = () => {
    battleMenuOverlay.hidden = true;
    battleMenuButton?.focus({ preventScroll: true });
  };
  battleMenuButton?.addEventListener("click", () => {
    battleMenuOverlay.hidden = false;
    battleMenuOverlay.querySelector(".battle-menu-close")?.focus({ preventScroll: true });
  });
  battleMenuOverlay.querySelector(".battle-menu-close")?.addEventListener("click", closeBattleMenu);
  battleMenuOverlay.querySelector(".battle-menu-backdrop")?.addEventListener("click", closeBattleMenu);
  battleMenuOverlay.querySelector(".battle-menu-panel")?.addEventListener("click", (event) => event.stopPropagation());
  const playerBase = game.querySelector(".player-base");
  const decks = getSavedDecks();
  const battleMode = localStorage.getItem("crossBraveBattleMode") || "cpu";
  const activeDeckId = getBattleDeckId(battleMode);
  const savedDeck = decks.find((item) => item.id === activeDeckId) || decks.find((item) => item.cardIds?.length === DECK_SIZE);
  const playerCard = baseCardData[savedDeck?.baseId] || baseCardData.worldAllianceHQ;
  const opponentBaseEntry = Object.entries(baseCardData).find(([id]) => id !== (savedDeck?.baseId || "worldAllianceHQ")) || Object.entries(baseCardData)[0];
  const opponentCard = opponentBaseEntry?.[1] || playerCard;
  playerBase.querySelector(".base-name").textContent = playerCard.name;
  playerBase.querySelector(".base-durability").textContent =
    "●".repeat(playerCard.durability);

  // 対戦用の手札・フィールド（まずはカード移動の基本操作を実装）
  const playerHandArea = game.querySelector(".player-hand");
  const playerFieldArea = game.querySelector(".player-field");
  const opponentFieldArea = game.querySelector(".opponent-field");
  const opponentRetireArea = game.querySelector(".opponent-retire");
  const opponentBaseArea = game.querySelector(".opponent-base");
  const playerDeckArea = game.querySelector(".player-deck");
  const opponentHandArea = game.querySelector(".opponent-hand");
  const opponentDeckArea = game.querySelector(".opponent-deck");
  const battleDeck = shuffleDeck([...(savedDeck?.cardIds || [])]);
  const handCards = [];
  let nextCardInstance = 5;
  let opponentDeckCount = 35;
  let opponentHandCount = 5;
  const fieldCards = [null, null, null, null, null];
  const opponentFieldCards = [null, null, null, null, null];
  let opponentRetireCount = 0;
  let playerRetireCount = 0;
  const playerRetireCards = [];
  const opponentRetireCards = [];
  const playerNetherCards = [];
  const opponentNetherCards = [];
  // pointerup側でクリックが抑止される場合に備え、押した瞬間に一覧を開く。
  game.querySelectorAll(".graveyard-zone").forEach((zone) => {
    zone.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      openGraveyard(zone.dataset.zoneOwner, zone.dataset.zoneType);
    }, true);
  });
  let opponentBaseDurability = opponentCard.durability || 5;
  if (opponentBaseArea) opponentBaseArea.innerHTML = '<span>' + opponentCard.name + '</span><span class="opponent-base-durability">' + "●".repeat(opponentBaseDurability) + '</span>';
  let playerBaseDurability = playerCard.durability || 5;
  let gameEnded = false;
  let finishingCardName = "不明";
  let finishingMethod = "ベース耐久値を0にした";
  function finishGame(result, finishReason = null) {
    if (gameEnded) return;
    gameEnded = true;
    const earnedPoints = awardMatchPoints(finishReason === "降参" ? "surrender" : result, turn);
    pendingAction = null;
    selectedFieldIndex = null;
    selectedHandIndex = null;
    if (progressButton) progressButton.disabled = true;
    const resultOverlay = document.createElement("div");
    resultOverlay.className = "battle-result-overlay " + (result === "win" ? "win" : "lose");
    resultOverlay.innerHTML = '<div class="battle-result-text">' + (result === "win" ? "WIN" : "LOSE") + '</div>';
    resultOverlay.addEventListener("pointerup", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      resultOverlay.classList.add("showing-result");
      const resultTitle = result === "win" ? "WIN" : "LOSE";
      const finisher = result === "win" ? "《" + finishingCardName + "》" : "—";
      resultOverlay.innerHTML =
        '<div class="battle-result-screen">' +
          '<div class="battle-result-screen-title">' + resultTitle + '</div>' +
          '<div class="battle-result-stats">' +
            '<div class="battle-result-row"><span>獲得ポイント</span><strong>+' + earnedPoints + ' pt</strong></div>' +
            '<div class="battle-result-row"><span>ターン数</span><strong>' + turn + '</strong></div>' +
            '<div class="battle-result-row"><span>フィニッシャー</span><strong>' + finisher + '</strong></div>' +
            '<div class="battle-result-row"><span>決着方法</span><strong>' + (finishReason || (result === "win" ? finishingMethod : "自分のベース耐久値が0")) + '</strong></div>' +
            '<div class="battle-result-row"><span>自分のベース</span><strong>' + "●".repeat(playerBaseDurability) + '</strong></div>' +
            '<div class="battle-result-row"><span>相手のベース</span><strong>' + "●".repeat(opponentBaseDurability) + '</strong></div>' +
          '</div>' +
        '</div>' +
        '<div class="battle-result-actions">' +
          '<button type="button" class="battle-result-retry">再戦</button>' +
          '<button type="button" class="battle-result-back">戻る</button>' +
        '</div>';
      resultOverlay.querySelector(".battle-result-retry").addEventListener("click", () => showBattleScreen());
      resultOverlay.querySelector(".battle-result-back").addEventListener("click", () => showBattleSetup(localStorage.getItem("crossBraveBattleMode") || "cpu"));
    }, { once: true });
    game.querySelector(".battle-board").appendChild(resultOverlay);
    window.setTimeout(() => {
      if (!resultOverlay.isConnected || resultOverlay.classList.contains("showing-result")) return;
      const tap = document.createElement("div");
      tap.className = "battle-result-tap";
      tap.textContent = "TAP";
      resultOverlay.appendChild(tap);
    }, 900);
  }
  function damagePlayerBase(amount = 1) {
    if (gameEnded) return;
    playerBaseDurability = Math.max(0, playerBaseDurability - amount);
    const display = playerBase.querySelector(".base-durability");
    if (display) display.textContent = "●".repeat(playerBaseDurability);
    if (playerBaseDurability === 0) finishGame("lose");
  }
  let drawReturnMode = false;
  let initialMulliganMode = false;
  let drawOverlay = null;
  let selectedHandIndex = null;
  let selectedFieldIndex = null;
  let pendingAction = null;
  let normalDeployUsed = false;
  let pointerDrag = null;
  let fieldPointerDrag = null;
  let suppressNextHandClick = false;
  let suppressNextFieldClick = false;
  let battleFieldSelection = null;

  const cardActionOverlay = document.createElement("div");
  cardActionOverlay.className = "battle-card-action-overlay";
  cardActionOverlay.hidden = true;
  cardActionOverlay.innerHTML = '<div class="battle-card-action-panel" role="dialog" aria-modal="true"><button type="button" class="battle-card-action-close">閉じる ×</button><div class="battle-card-detail-layout"><div class="battle-card-art-column"><div class="battle-card-art-placeholder" aria-hidden="true"></div><div class="battle-card-action-buttons"></div><p class="battle-card-action-message"></p></div><div class="battle-card-detail-content"><div class="battle-card-action-type"></div><h2 class="battle-card-action-name"></h2><div class="battle-card-action-info"></div></div></div><div class="battle-card-search-view" hidden><div class="murefa-skill-choice-heading" hidden></div><div class="battle-search-results"></div></div><div class="battle-search-card-view" hidden><div class="battle-search-card-layout"></div></div></div>';
  game.appendChild(cardActionOverlay);
  const actionName = cardActionOverlay.querySelector(".battle-card-action-name");
  const actionType = cardActionOverlay.querySelector(".battle-card-action-type");
  const actionInfo = cardActionOverlay.querySelector(".battle-card-action-info");
  const actionButtons = cardActionOverlay.querySelector(".battle-card-action-buttons");
  const actionMessage = cardActionOverlay.querySelector(".battle-card-action-message");

  function renderDeckCounts() {
    playerDeckArea.innerHTML = 'デッキ<span class="deck-count"></span>';
    playerDeckArea.querySelector(".deck-count").textContent = String(battleDeck.length);
    opponentDeckArea.innerHTML = 'デッキ<span class="deck-count"></span>';
    opponentDeckArea.querySelector(".deck-count").textContent = String(opponentDeckCount);
    opponentHandArea.innerHTML = "";
    opponentHandArea.classList.toggle("has-overflow", opponentHandCount > 8);
    for (let i = 0; i < opponentHandCount; i++) {
      const card = document.createElement("div");
      card.className = "hand-card";
      opponentHandArea.appendChild(card);
    }
  }

  const waitForDrawMotion = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  async function animateCardTransfer(sourceRect, destinationRect, label, options = {}) {
    if (!sourceRect || !destinationRect) return;
    const moving = document.createElement("div");
    moving.className = "battle-moving-card";
    const face = document.createElement("div");
    face.className = "battle-moving-card-face";
    face.textContent = label || "CARD";
    moving.appendChild(face);
    moving.style.left = sourceRect.left + "px";
    moving.style.top = sourceRect.top + "px";
    moving.style.width = Math.max(28, sourceRect.width) + "px";
    moving.style.height = Math.max(42, sourceRect.height) + "px";
    moving.style.setProperty("--move-x", (destinationRect.left + destinationRect.width / 2 - sourceRect.left - sourceRect.width / 2) + "px");
    moving.style.setProperty("--move-y", (destinationRect.top + destinationRect.height / 2 - sourceRect.top - sourceRect.height / 2) + "px");
    if (options.faceDown) moving.classList.add("battle-moving-card-face-down");
    if (options.slam) moving.classList.add("battle-moving-card-slam");
    game.querySelector(".battle-board").appendChild(moving);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    moving.classList.add("battle-moving-card-active");
    await waitForDrawMotion(options.slam ? 420 : 260);
    moving.remove();
  }

  async function animateDeckShuffle() {
    playerDeckArea.classList.remove("deck-shuffling");
    void playerDeckArea.offsetWidth;
    playerDeckArea.classList.add("deck-shuffling");
    await waitForDrawMotion(760);
    playerDeckArea.classList.remove("deck-shuffling");
  }

  async function addCardsToHand(cardIds, sourceArea = playerDeckArea) {
    for (const id of cardIds) {
      if (!id) continue;
      const source = sourceArea.getBoundingClientRect();
      handCards.push({ id, instance: nextCardInstance++ });
      renderBattleCards();
      renderDeckCounts();
      const target = playerHandArea.querySelector(`.battle-hand-card[data-hand-index="${handCards.length - 1}"]`);
      if (target) {
        const destination = target.getBoundingClientRect();
        const flying = document.createElement("div");
        flying.className = "draw-flying-card";
        flying.textContent = "CARD";
        flying.style.left = source.left + "px";
        flying.style.top = source.top + "px";
        flying.style.width = Math.max(28, source.width) + "px";
        flying.style.height = Math.max(42, source.height) + "px";
        flying.style.setProperty("--draw-x", (destination.left - source.left) + "px");
        flying.style.setProperty("--draw-y", (destination.top - source.top) + "px");
        game.querySelector(".battle-board").appendChild(flying);
        await waitForDrawMotion(15);
        flying.classList.add("draw-flying-card-active");
        await waitForDrawMotion(180);
        flying.remove();
        target.classList.add("hand-card-drawn");
        window.setTimeout(() => target.classList.remove("hand-card-drawn"), 260);
      }
      await waitForDrawMotion(65);
    }
  }

  async function drawPlayerCards(count) {
    const drawnIds = [];
    for (let i = 0; i < count && battleDeck.length > 0; i++) drawnIds.push(battleDeck.shift());
    await addCardsToHand(drawnIds);
  }

  function finishPlayerDraw() {
    if (drawOverlay) drawOverlay.remove();
    drawOverlay = null;
    drawReturnMode = false;
    completed = ["draw"];
    phase = "main";
    renderBattleCards();
    renderTurn();
  }

  async function returnHandCardForDraw(index) {
    if (!drawReturnMode || !handCards[index]) return;
    closeBattleCardActions();
    const sourceRect = playerHandArea.querySelector(`.battle-hand-card[data-hand-index="${index}"]`)?.getBoundingClientRect();
    const returned = handCards.splice(index, 1)[0];
    battleDeck.push(returned.id);
    renderBattleCards();
    renderDeckCounts();
    await animateCardTransfer(sourceRect, playerDeckArea.getBoundingClientRect(), "CARD", { faceDown: true });
    await drawPlayerCards(2);
    finishPlayerDraw();
  }

  function showInitialMulligan() {
    initialMulliganMode = true;
    const mulliganOverlay = document.createElement("div");
    mulliganOverlay.className = "battle-confirm-overlay initial-mulligan-overlay";
    mulliganOverlay.innerHTML = '<div class="battle-confirm-panel"><p>開始時の手札5枚を引き直しますか？</p><div><button type="button" class="confirm-yes">引き直す</button><button type="button" class="confirm-no">そのまま始める</button></div></div>';
    const finish = () => {
      initialMulliganMode = false;
      mulliganOverlay.remove();
      showGameStart();
    };
    mulliganOverlay.querySelector(".confirm-yes").addEventListener("click", async () => {
      mulliganOverlay.remove();
      while (handCards.length) {
        const sourceRect = playerHandArea.querySelector('.battle-hand-card[data-hand-index="0"]')?.getBoundingClientRect();
        const returned = handCards.shift();
        battleDeck.push(returned.id);
        renderBattleCards();
        renderDeckCounts();
        await animateCardTransfer(sourceRect, playerDeckArea.getBoundingClientRect(), "CARD", { faceDown: true });
      }
      shuffleDeck(battleDeck);
      renderDeckCounts();
      await animateDeckShuffle();
      await drawPlayerCards(5);
      finish();
    });
    mulliganOverlay.querySelector(".confirm-no").addEventListener("click", finish);
    game.querySelector(".battle-board").appendChild(mulliganOverlay);
  }

  function showDrawChoice() {
    if (drawOverlay) drawOverlay.remove();
    drawOverlay = document.createElement("div");
    drawOverlay.className = "battle-confirm-overlay";
    drawOverlay.innerHTML = '<div class="battle-confirm-panel"><p>ドローする枚数を選択してください。</p><div><button type="button" class="confirm-yes">1枚ドロー</button><button type="button" class="confirm-no">手札を戻して2枚ドロー</button></div></div>';
    const buttons = drawOverlay.querySelectorAll("button");
    buttons[0].addEventListener("click", async () => {
      await drawPlayerCards(1);
      finishPlayerDraw();
    });
    buttons[1].addEventListener("click", () => {
      if (!handCards.length) return;
      drawReturnMode = true;
      drawOverlay.className = "draw-return-prompt";
      drawOverlay.innerHTML = '<div class="draw-return-prompt-panel"><p>デッキの一番下に戻すカードを選択してください。</p><button type="button" class="confirm-no">キャンセル</button></div>';
      drawOverlay.querySelector("button").addEventListener("click", () => {
        drawReturnMode = false;
        if (drawOverlay) drawOverlay.remove();
        drawOverlay = null;
        renderBattleCards();
        showDrawChoice();
      });
      renderBattleCards();
    });
    game.querySelector(".battle-board").appendChild(drawOverlay);
  }

  let turn = 1;
  let owner = "player";
  let phase = "main";
  let completed = [];
  let confirmOverlay = null;
  let cutin = null;

  // 常時効果はフィールドとベースから毎回集計し、カード個別の処理に依存しない形で適用する。
  function getActiveContinuousEffects(field, baseCard) {
    const active = [];
    field.forEach((entry, index) => {
      if (!entry) return;
      const card = characterCardData[entry.id] || {};
      (card.effects || []).forEach((effect) => {
        if (effect.condition === "常時" ||
            (effect.condition === "自キャラに『バレット』がいる常時" &&
             field.some((ally) => ally && (characterCardData[ally.id]?.name || "").includes("バレット")))) {
          active.push({ effect, source: entry, sourceIndex: index, sourceCard: card });
        }
      });
    });
    (baseCard?.effects || []).forEach((effect) => {
      if (effect.condition === "常時") active.push({ effect, source: null, sourceIndex: -1, sourceCard: baseCard });
    });
    return active;
  }

  function getEffectiveAttack(entry, field) {
    const card = characterCardData[entry?.id] || {};
    let attack = (entry?.currentAttack ?? card.attack ?? 0) + Number(entry?.permanentAttackBonus || 0);
    const baseCard = field === fieldCards ? playerCard : opponentCard;
    for (const active of getActiveContinuousEffects(field, baseCard)) {
      const id = active.effect.effectId;
      if (id === "continuousPuncherBuff" && active.source === entry) attack += 300;
      if (id === "continuousGroupAttack300" &&
          (card.groups || []).includes(active.effect.targetGroup)) attack += 300;
    }
    return attack;
  }

  function getEffectiveDefense(entry) {
    const card = characterCardData[entry?.id] || {};
    return (entry?.currentDefense ?? card.defense ?? 0) + Number(entry?.permanentDefenseBonus || 0);
  }

  function getNormalAttackTargetIndices(defendingField) {
    const baseCard = defendingField === fieldCards ? playerCard : opponentCard;
    const activeEffects = getActiveContinuousEffects(defendingField, baseCard);
    return defendingField.map((entry, index) => {
      if (!entry) return -1;
      const card = characterCardData[entry.id] || {};
      const attack = getEffectiveAttack(entry, defendingField);
      const defense = getEffectiveDefense(entry);
      const blocked = activeEffects.some(({ effect, source, sourceIndex }) => {
        switch (effect.effectId) {
          case "continuousHulkLock":
            return sourceIndex !== index && defense <= 700;
          case "continuousYakuzaLock":
            return attack <= 500;
          case "continuousHeroLock":
            return sourceIndex !== index;
          default:
            return false;
        }
      });
      return blocked ? -1 : index;
    }).filter((index) => index >= 0);
  }

  function renderBattleCards() {
    playerHandArea.innerHTML = "";
    handCards.forEach((entry, index) => {
      const card = characterCardData[entry.id] || skillCardData[entry.id];
      if (!card) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "hand-card battle-hand-card";
      button.draggable = false;
      button.dataset.handIndex = String(index);
      button.title = card.name;
      button.appendChild(createBattleCardFace(card, { currentHealth: card.health }));
      if (card.type === "skill") {
        button.classList.add("is-skill-card");
        const selectedAttacker = selectedFieldIndex === null ? null : fieldCards[selectedFieldIndex];
        if (pendingAction === "attack-target" && owner === "player" && phase === "battle" && !isTomahawkMultiAttack(selectedAttacker)) button.classList.add("attack-skill-target");
      }
      if (drawReturnMode) button.classList.add("draw-selectable");
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        if (suppressNextHandClick) {
          suppressNextHandClick = false;
          return;
        }
        if (pendingAction === "attack-target" && card.type !== "skill") return;
        showBattleCardActions(index);
      });
      button.addEventListener("pointerdown", (event) => {
        if (card.type === "skill" || owner !== "player" || phase !== "main" || normalDeployUsed || drawReturnMode || event.button !== 0) return;
        pointerDrag = {
          index,
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          dragging: false,
          growth: Boolean(card.growthCondition)
        };
      });
      button.addEventListener("pointermove", (event) => {
        if (!pointerDrag || pointerDrag.pointerId !== event.pointerId) return;
        const dx = event.clientX - pointerDrag.startX;
        const dy = event.clientY - pointerDrag.startY;
        if (!pointerDrag.dragging && Math.hypot(dx, dy) > 9) {
          // 横方向は手札スクロールに任せ、縦方向だけカード移動として扱う
          if (Math.abs(dx) > Math.abs(dy)) {
            pointerDrag = null;
            return;
          }
          pointerDrag.dragging = true;
          button.setPointerCapture(event.pointerId);
          selectedHandIndex = pointerDrag.index;
          playerFieldArea.classList.add("drop-ready");
        }
        if (pointerDrag.dragging) {
          event.preventDefault();
          const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(".player-field .card-slot");
          const growthCard = pointerDrag.growth ? characterCardData[handCards[pointerDrag.index]?.id] : null;
          playerFieldArea.querySelectorAll(".card-slot").forEach((slot, slotIndex) => {
            const valid = pointerDrag.growth
              ? isValidGrowthTarget(growthCard, fieldCards[slotIndex])
              : !fieldCards[slotIndex];
            slot.classList.toggle("slot-target", slot === target && valid);
            slot.querySelector(".game-card")?.classList.toggle("growth-target-glow", pointerDrag.growth && slot === target && valid);
          });
        }
      });
      const finishPointerDrag = async (event, cancelled = false) => {
        if (!pointerDrag || pointerDrag.pointerId !== event.pointerId) return;
        const drag = pointerDrag;
        pointerDrag = null;
        if (!drag.dragging) return;
        suppressNextHandClick = true;
        const target = cancelled ? null : document.elementFromPoint(event.clientX, event.clientY)?.closest(".player-field .card-slot");
        const slots = [...playerFieldArea.querySelectorAll(".card-slot")];
        const targetIndex = slots.indexOf(target);
        playerFieldArea.classList.remove("drop-ready");
        slots.forEach((slot) => {
          slot.classList.remove("slot-target");
          slot.querySelector(".game-card")?.classList.remove("growth-target-glow");
        });
        if (targetIndex >= 0) {
          if (drag.growth) {
            if (isValidGrowthTarget(characterCardData[handCards[drag.index]?.id], fieldCards[targetIndex])) {
              await growHandCard(drag.index, targetIndex);
            }
          } else if (!fieldCards[targetIndex]) {
            await deployHandCard(drag.index, targetIndex);
          }
        }
        window.setTimeout(() => { suppressNextHandClick = false; }, 0);
      };
      button.addEventListener("pointerup", (event) => finishPointerDrag(event, false));
      button.addEventListener("pointercancel", (event) => finishPointerDrag(event, true));
      playerHandArea.appendChild(button);
    });
    playerHandArea.classList.toggle("has-overflow", handCards.length > 8);
    opponentFieldArea.querySelector(".base-attack-banner")?.remove();
    const canShowBaseAttack = pendingAction === "attack-target" && !opponentFieldCards.some(Boolean);
    opponentFieldArea.classList.toggle("base-attack-ready", canShowBaseAttack);
    if (canShowBaseAttack) {
      const banner = document.createElement("button");
      banner.type = "button";
      banner.className = "base-attack-banner";
      banner.textContent = "BASE ATTACK!!";
      opponentFieldArea.appendChild(banner);
    }
    const normalAttackTargets = getNormalAttackTargetIndices(opponentFieldCards).filter((index) => {
      const attacker = selectedFieldIndex === null ? null : fieldCards[selectedFieldIndex];
      return pendingAction === "attack-target" && canAttackEnemy(attacker, index);
    });
    [...opponentFieldArea.querySelectorAll(".card-slot")].forEach((slot, index) => {
      slot.innerHTML = "";
      slot.classList.toggle("occupied", !!opponentFieldCards[index]);
      slot.classList.toggle("attack-target", pendingAction === "attack-target" && normalAttackTargets.includes(index));
      if (opponentFieldCards[index]) {
        const enemy = opponentFieldCards[index];
        const card = characterCardData[enemy.id] || {};
        const placed = document.createElement("button");
        placed.type = "button";
        placed.className = "game-card";
        placed.appendChild(createBattleCardFace(card, enemy));
        slot.appendChild(placed);
        if (card.health != null) slot.appendChild(createHealthPips(card, enemy));
        placed.addEventListener("click", (event) => {
          event.stopPropagation();
          const targetStep = battleFieldSelection?.steps[battleFieldSelection.stepIndex];
          if (targetStep && (targetStep.side === "opponent" || targetStep.side === "both") && (!targetStep.filter || targetStep.filter("opponent", index, opponentFieldCards[index]))) {
            const chosen = battleFieldSelection.selected[targetStep.key] || [];
            const already = chosen.some((item) => item.side === "opponent" && item.index === index);
            battleFieldSelection.selected[targetStep.key] = already
              ? chosen.filter((item) => !(item.side === "opponent" && item.index === index))
              : (targetStep.multiple
                ? (chosen.length >= (targetStep.maxSelections ?? Infinity) ? chosen : [...chosen, { side: "opponent", index }])
                : [{ side: "opponent", index }]);
            battleFieldSelection.updatePrompt?.();
            return;
          }
          if (battleFieldSelection) return;
          if (pendingAction === "attack-target" && selectedFieldIndex !== null) {
            if (canAttackEnemy(fieldCards[selectedFieldIndex], index)) resolveNormalAttack(index);
          } else {
            showOpponentFieldCardDetails(index);
          }
        });
      }
    });
    [...playerFieldArea.querySelectorAll(".card-slot")].forEach((slot, index) => {
      slot.innerHTML = "";
      slot.classList.toggle("occupied", !!fieldCards[index]);
      slot.classList.toggle("attack-available", owner === "player" && phase === "battle" && !!fieldCards[index] && hasAttackRemaining(fieldCards[index]));
      if (fieldCards[index]) {
        const card = characterCardData[fieldCards[index].id] || {};
        const placed = document.createElement("button");
        placed.type = "button";
        placed.className = "game-card";
        placed.appendChild(createBattleCardFace(card, fieldCards[index]));
        slot.appendChild(placed);
        if (deckSearchGlowFieldIndex === index) placed.classList.add("effect-glow-player");
        if (pendingAction === "growth" && selectedHandIndex !== null) {
          const growthEntry = handCards[selectedHandIndex];
          const growthCard = growthEntry && characterCardData[growthEntry.id];
          if (growthCard && isValidGrowthTarget(growthCard, fieldCards[index])) placed.classList.add("growth-target-glow");
        }
        if (card.health != null) slot.appendChild(createHealthPips(card, fieldCards[index]));
        placed.addEventListener("click", (event) => {
          event.stopPropagation();
          if (suppressNextFieldClick) {
            suppressNextFieldClick = false;
            return;
          }
          if (pendingAction === "growth" && selectedHandIndex !== null) {
            const handIndex = selectedHandIndex;
            growHandCard(handIndex, index).then((completed) => {
              if (!completed) {
                actionMessage.textContent = "そのキャラは成長条件を満たしていません。";
                cardActionOverlay.hidden = false;
              }
            });
            return;
          }
          const targetStep = battleFieldSelection?.steps[battleFieldSelection.stepIndex];
          if (targetStep && (targetStep.side === "player" || targetStep.side === "both") && (!targetStep.filter || targetStep.filter("player", index, fieldCards[index]))) {
            const chosen = battleFieldSelection.selected[targetStep.key] || [];
            const already = chosen.some((item) => item.side === "player" && item.index === index);
            battleFieldSelection.selected[targetStep.key] = already
              ? chosen.filter((item) => !(item.side === "player" && item.index === index))
              : (targetStep.multiple
                ? (chosen.length >= (targetStep.maxSelections ?? Infinity) ? chosen : [...chosen, { side: "player", index }])
                : [{ side: "player", index }]);
            battleFieldSelection.updatePrompt?.();
            return;
          }
          if (battleFieldSelection) return;
          showFieldCardActions(index);
        });
        placed.addEventListener("pointerdown", (event) => {
          const entry = fieldCards[index];
          if (owner !== "player" || phase !== "battle" || !entry || !hasAttackRemaining(entry) || event.button !== 0 || event.isPrimary === false) return;
          fieldPointerDrag = { index, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, dragging: false };
        });
        placed.addEventListener("pointermove", (event) => {
          if (!fieldPointerDrag || fieldPointerDrag.pointerId !== event.pointerId) return;
          const dx = event.clientX - fieldPointerDrag.startX;
          const dy = event.clientY - fieldPointerDrag.startY;
          if (!fieldPointerDrag.dragging && Math.hypot(dx, dy) > 9) {
            fieldPointerDrag.dragging = true;
            selectedFieldIndex = index;
            placed.setPointerCapture(event.pointerId);
            playerHandArea.classList.remove("attack-skill-selecting");
            playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => button.classList.remove("attack-skill-target"));
          }
          if (!fieldPointerDrag.dragging) return;
          event.preventDefault();
          const point = document.elementFromPoint(event.clientX, event.clientY);
          const targetSlot = point?.closest(".opponent-field .card-slot");
          const enemyExists = opponentFieldCards.some(Boolean);
          const draggingAttacker = selectedFieldIndex === null ? null : fieldCards[selectedFieldIndex];
          opponentFieldArea.querySelectorAll(".card-slot").forEach((slot, targetIndex) => {
            slot.classList.toggle("attack-target", enemyExists && canAttackEnemy(draggingAttacker, targetIndex) && slot === targetSlot);
          });
          const rect = opponentFieldArea.getBoundingClientRect();
          const overOpponentField = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
          const showBaseBanner = !enemyExists && overOpponentField;
          opponentFieldArea.classList.toggle("drag-base-target", showBaseBanner);
          if (showBaseBanner && !opponentFieldArea.querySelector(".base-attack-banner")) {
            const banner = document.createElement("button");
            banner.type = "button";
            banner.className = "base-attack-banner";
            banner.dataset.dragBanner = "true";
            banner.textContent = "BASE ATTACK!!";
            opponentFieldArea.appendChild(banner);
          } else if (!showBaseBanner) {
            opponentFieldArea.querySelector(".base-attack-banner[data-drag-banner]")?.remove();
          }
          opponentFieldArea.classList.toggle("base-attack-ready", showBaseBanner || pendingAction === "attack-target" && !enemyExists);
        });
        const finishFieldPointerDrag = async (event, cancelled = false) => {
          if (!fieldPointerDrag || fieldPointerDrag.pointerId !== event.pointerId) return;
          const drag = fieldPointerDrag;
          fieldPointerDrag = null;
          if (!drag.dragging) return;
          suppressNextFieldClick = true;
          const point = document.elementFromPoint(event.clientX, event.clientY);
          const enemyExists = opponentFieldCards.some(Boolean);
          const targetSlot = point?.closest(".opponent-field .card-slot");
          const targetIndex = [...opponentFieldArea.querySelectorAll(".card-slot")].indexOf(targetSlot);
          const rect = opponentFieldArea.getBoundingClientRect();
          const overOpponentField = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
          opponentFieldArea.classList.remove("drag-base-target");
          opponentFieldArea.classList.toggle("base-attack-ready", pendingAction === "attack-target" && !enemyExists);
          opponentFieldArea.querySelectorAll(".card-slot").forEach((slot) => slot.classList.remove("attack-target"));
          const validBaseAttack = !cancelled && !enemyExists && overOpponentField;
          if (!validBaseAttack) {
            opponentFieldArea.querySelector(".base-attack-banner[data-drag-banner]")?.remove();
          }
          if (cancelled) {
            selectedFieldIndex = null;
          } else if (enemyExists && targetIndex >= 0 && canAttackEnemy(fieldCards[selectedFieldIndex], targetIndex)) {
            await resolveNormalAttack(targetIndex);
          } else if (validBaseAttack) {
            await resolveBaseAttack();
          } else {
            selectedFieldIndex = null;
          }
          window.setTimeout(() => { suppressNextFieldClick = false; }, 80);
        };
        placed.addEventListener("pointerup", (event) => finishFieldPointerDrag(event, false));
        placed.addEventListener("pointercancel", (event) => finishFieldPointerDrag(event, true));
      }
    });
  }


  function getGraveyardCards(zoneOwner, zoneType) {
    if (zoneType === "retire") return zoneOwner === "player" ? playerRetireCards : opponentRetireCards;
    return zoneOwner === "player" ? playerNetherCards : opponentNetherCards;
  }

  function renderGraveyardTopCards() {
    game.querySelectorAll(".graveyard-zone").forEach((zone) => {
      const cards = getGraveyardCards(zone.dataset.zoneOwner, zone.dataset.zoneType);
      zone.querySelector(".graveyard-top-card")?.remove();
      if (!cards.length) return;
      const entry = cards[cards.length - 1];
      const card = characterCardData[entry.id] || skillCardData[entry.id];
      if (!card) return;
      const top = document.createElement("div");
      top.className = "graveyard-top-card";
      top.appendChild(createBattleCardFace(card, entry));
      zone.appendChild(top);
    });
  }

  function sendCardToGraveyard(zoneOwner, zoneType, entry) {
    if (!entry?.id) return;
    getGraveyardCards(zoneOwner, zoneType).push({ ...entry });
    if (zoneType === "retire") {
      if (zoneOwner === "player") playerRetireCount++;
      else opponentRetireCount++;
    }
    updateRetireCounts();
  }

  function updateRetireCounts() {
    if (opponentRetireArea) opponentRetireArea.querySelector(".graveyard-label").textContent = "リタイア";
    const playerRetireArea = game.querySelector(".player-retire");
    if (playerRetireArea) playerRetireArea.querySelector(".graveyard-label").textContent = "リタイア";
    renderGraveyardTopCards();
  }

  function openGraveyard(zoneOwner, zoneType) {
    // 墓地一覧を開く前に、共有のカード詳細ウィンドウを必ず閉じて残留表示を防ぐ。
    closeBattleCardActions();
    const cards = getGraveyardCards(zoneOwner, zoneType);
    const title = zoneType === "retire" ? "リタイア" : "冥府";
    const panel = document.createElement("div");
    panel.className = "graveyard-browser";
    panel.innerHTML = '<div class="graveyard-browser-panel"><button type="button" class="graveyard-browser-close">閉じる ×</button><h2></h2><div class="graveyard-browser-list"></div></div>';
    panel.querySelector("h2").textContent = title;
    const list = panel.querySelector(".graveyard-browser-list");
    const showDetails = (entry, card) => {
      const detailOverlay = document.createElement("div");
      detailOverlay.className = "graveyard-card-detail-overlay";
      const detailPanel = document.createElement("div");
      detailPanel.className = "graveyard-card-detail-panel";
      const closeDetail = document.createElement("button");
      closeDetail.type = "button";
      closeDetail.className = "battle-card-action-close";
      closeDetail.textContent = "閉じる ×";
      closeDetail.addEventListener("click", () => detailOverlay.remove());
      detailOverlay.addEventListener("click", (event) => {
        if (event.target === detailOverlay) detailOverlay.remove();
      });
      const content = document.createElement("div");
      content.className = "battle-card-detail-content";
      renderBattleSearchDetail(content, entry.id, card, (term) => {
        detailOverlay.remove();
        panel.style.display = "none";
        cardActionOverlay.hidden = false;
        resetBattleDetailViews();
        // 共通検索を開く前に、元の詳細欄に残っている別カードの情報を消す。
        actionType.textContent = "";
        actionName.textContent = "";
        actionInfo.replaceChildren();
        actionButtons.replaceChildren();
        actionMessage.textContent = "";
        battleSearchForTerm(term, "graveyard");
        const restoreGraveyard = () => {
          cardActionOverlay.hidden = true;
          resetBattleDetailViews();
          panel.style.display = "";
        };
        const closeButton = cardActionOverlay.querySelector(".battle-card-action-close");
        closeButton.addEventListener("click", restoreGraveyard, { once: true });
        const restoreOnBackdrop = (event) => {
          if (event.target !== cardActionOverlay) return;
          restoreGraveyard();
          cardActionOverlay.removeEventListener("click", restoreOnBackdrop);
        };
        cardActionOverlay.addEventListener("click", restoreOnBackdrop);
      });
      detailPanel.append(closeDetail, content);
      detailOverlay.appendChild(detailPanel);
      panel.appendChild(detailOverlay);
    };
    const renderList = () => {
      list.innerHTML = "";
      if (!cards.length) {
        const empty = document.createElement("p");
        empty.textContent = "カードはありません。";
        list.appendChild(empty);
        return;
      }
      cards.slice().reverse().forEach((entry) => {
        const card = characterCardData[entry.id] || skillCardData[entry.id];
        if (!card) return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "hand-card battle-hand-card";
        button.style.filter = "brightness(.58)";
        button.appendChild(createBattleCardFace(card, entry));
        button.addEventListener("click", () => showDetails(entry, card));
        list.appendChild(button);
      });
      if (!list.children.length) {
        const empty = document.createElement("p");
        empty.textContent = "カードはありません。";
        list.appendChild(empty);
      }
    };
    const closeGraveyard = () => {
      panel.remove();
      // 一覧を閉じた後も共有詳細欄が表に残らないよう、表示と内容を初期化する。
      cardActionOverlay.hidden = true;
      resetBattleDetailViews();
      actionType.textContent = "";
      actionName.textContent = "";
      actionInfo.replaceChildren();
      actionButtons.replaceChildren();
      actionMessage.textContent = "";
    };
    panel.querySelector(".graveyard-browser-close").addEventListener("click", closeGraveyard);
    panel.addEventListener("click", (event) => {
      if (event.target === panel) closeGraveyard();
    });
    renderList();
    game.appendChild(panel);
  }

  // リタイア・冥府は空でも、敵味方どちらも一覧を開ける。
  // ゲーム全体のクリック委譲で処理し、他のポインター操作と競合させない。

  function canUseSkillWithUser(skill, user) {
    const userCard = characterCardData[user?.id] || {};
    const groups = userCard.groups || [];
    if (skill?.effectId === "vampireAbsorb") {
      return groups.includes("ヴァンプ") && Number(user?.currentHealth ?? userCard.health ?? 0) <= 2;
    }
    if (skill?.effectId === "bloodJuice") return groups.includes("ヴァンプ");
    return true;
  }

  function restoreUserHealthAndMagic(user, userIndex) {
    if (!user || fieldCards[userIndex] !== user) return;
    const card = characterCardData[user.id] || {};
    const slot = playerFieldArea.querySelectorAll(".card-slot")[userIndex];
    const currentHealth = Number(user.currentHealth ?? card.health ?? 0);
    applyHealthChange(user, card, slot?.querySelector('.game-card'), Math.max(0, Number(card.health || 0) - currentHealth));
    user.resources = { ...(user.resources || card.resources || {}) };
    if (card.resources && Object.prototype.hasOwnProperty.call(card.resources, "magic")) {
      const currentMagic = Number(user.resources.magic ?? 0);
      applyResourceChange(user, card, slot?.querySelector(".game-card"), "magic", Math.max(0, Number(card.resources.magic || 0) - currentMagic));
    }
  }

  async function useSkillFromHand(handIndex) {
    if (pendingAction !== "attack-target" || selectedFieldIndex === null) return;
    const userIndex = selectedFieldIndex;
    const user = fieldCards[userIndex];
    const skillEntry = handCards[handIndex];
    const skill = skillEntry && skillCardData[skillEntry.id];
    if (!user || !hasAttackRemaining(user) || !skill || isTomahawkMultiAttack(user)) return;
    if (!canUseSkillWithUser(skill, user)) {
      actionMessage.textContent = "使用条件を満たしていません。";
      return;
    }

    let drainTarget = null;
    if (skill.effectId === "vampireAbsorb") {
      const attackPower = getEffectiveAttack(user, fieldCards);
      const hasTarget = fieldCards.some((entry) => entry && getEffectiveDefense(entry) < attackPower) ||
        opponentFieldCards.some((entry) => entry && getEffectiveDefense(entry) < attackPower);
      if (!hasTarget) {
        cardActionOverlay.hidden = true;
        await showBattleNotice("対象にできるキャラがいません。");
        return;
      }
      // スキルの対象選択中は通常攻撃の対象判定を完全に解除する。
      pendingAction = null;
      selectedFieldIndex = null;
      playerHandArea.classList.remove("attack-skill-selecting");
      playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => button.classList.remove("attack-skill-target"));
      renderBattleCards();
      cardActionOverlay.hidden = true;
      const choice = await chooseBattleFieldTargets([{
        key: "target",
        side: "both",
        includeSide: true,
        prompt: "1ダメージを与えるキャラを選択してください。",
        filter: (side, index, entry) => Boolean(entry && getEffectiveDefense(entry) < attackPower)
      }]);
      if (!choice || fieldCards[userIndex] !== user) return;
      drainTarget = choice.target[0];
    }

    // 対象選択のないスキルも、使用開始時点で攻撃判定を解除する。
    pendingAction = null;
    selectedFieldIndex = null;
    playerHandArea.classList.remove("attack-skill-selecting");
    playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => button.classList.remove("attack-skill-target"));
    deckSearchGlowFieldIndex = userIndex;
    renderBattleCards();

    const source = playerHandArea.querySelector(`.battle-hand-card[data-hand-index="${handIndex}"]`)?.getBoundingClientRect();
    let targetSlot = playerFieldArea.querySelectorAll(".card-slot")[userIndex];
    const targetCard = targetSlot?.querySelector(".game-card");
    const target = targetCard?.getBoundingClientRect() || targetSlot?.getBoundingClientRect();
    const discount = user.skillCostDiscounts?.[skillEntry.id];
    let discountedMagicCost = 0;
    if (discount && discount.turn === turn) {
      const costMatch = String(skill.costText || "").match(/(?:魔力|magic)\s*(\d+)|(\d+)\s*(?:魔力|magic)/i);
      if (costMatch) discountedMagicCost = Math.max(0, Number(costMatch[1] || costMatch[2]) - Number(discount.amount || 1));
      const userCard = characterCardData[user.id] || {};
      user.resources = { ...(user.resources || userCard.resources || {}) };
      if (discountedMagicCost > Number(user.resources.magic || 0)) {
        actionMessage.textContent = "魔力が足りないよ。";
        return;
      }
      user.resources.magic = Number(user.resources.magic || 0) - discountedMagicCost;
      delete user.skillCostDiscounts[skillEntry.id];
    }

    consumeAttackRight(user);
    handCards.splice(handIndex, 1);
    closeBattleCardActions();
    renderBattleCards();
    // 再描画で元のカード要素が差し替わるため、発動演出には新しいスロットを渡す。
    targetSlot = playerFieldArea.querySelectorAll(".card-slot")[userIndex];
    if (discount && discount.turn === turn && discountedMagicCost > 0) {
      const updatedUserCard = playerFieldArea.querySelectorAll(".card-slot")[userIndex]?.querySelector(".game-card");
      if (updatedUserCard) showResourceChange(updatedUserCard, "magic", -discountedMagicCost);
    }

    let skillOnField = null;
    if (source && target) {
      skillOnField = document.createElement("div");
      skillOnField.className = "battle-skill-overlay-card";
      skillOnField.appendChild(createBattleCardFace(skill, {}));
      skillOnField.style.left = target.left + "px";
      skillOnField.style.top = (target.top - target.height * 0.5) + "px";
      skillOnField.style.width = target.width + "px";
      skillOnField.style.height = target.height + "px";
      game.querySelector(".battle-board").appendChild(skillOnField);
      await waitForDrawMotion(700);
    }

    try {
      await activateOptionalEffect({ name: skill.name }, targetSlot, "player", async () => {
        if (skill.effectId === "vampireAbsorb" && drainTarget) {
          const targetField = drainTarget.side === "player" ? fieldCards : opponentFieldCards;
          const targetArea = drainTarget.side === "player" ? playerFieldArea : opponentFieldArea;
          const damagedEntry = targetField[drainTarget.index];
          if (damagedEntry) {
            const damagedCard = characterCardData[damagedEntry.id] || {};
            const damagedSlot = targetArea.querySelectorAll(".card-slot")[drainTarget.index];
            damagedEntry.currentHealth = Math.max(0, Number(damagedEntry.currentHealth ?? damagedCard.health ?? 0) - 1);
            showDamageNumber(damagedSlot, 1);
            await playDamageFlash(damagedSlot);
            if (damagedEntry.currentHealth <= 0 && targetField[drainTarget.index] === damagedEntry) {
              targetField[drainTarget.index] = null;
              sendCardToGraveyard(drainTarget.side, "retire", damagedEntry);
            }
            updateRetireCounts();
            renderBattleCards();
          }
        }

        if (skill.effectId === "vampireAbsorb" || skill.effectId === "bloodJuice") {
          restoreUserHealthAndMagic(user, userIndex);
        } else if (skill.effectId === "magicPotionHeal" && fieldCards[userIndex] === user) {
          const userCard = characterCardData[user.id] || {};
          const current = Number(user.currentHealth ?? userCard.health ?? 0);
          applyHealthChange(user, userCard, playerFieldArea.querySelectorAll(".card-slot")[userIndex]?.querySelector(".game-card"), Math.min(3, Number(userCard.health || 0) - current));
        }
      }, true, false);
    } finally {
      skillOnField?.remove();
      deckSearchGlowFieldIndex = null;
    }

    sendCardToGraveyard("player", "retire", skillEntry);
    renderBattleCards();
  }

  function applyStatModifierEffect(effect, sourceEntry, side = "player") {
    const changes = Array.isArray(effect.statChanges) ? effect.statChanges : [];
    const allies = side === "player" ? fieldCards : opponentFieldCards;
    for (const change of changes) {
      const targets = change.target === "self"
        ? [sourceEntry]
        : change.target === "allAllies"
          ? allies.filter(Boolean)
          : [];
      for (const target of targets) {
        const card = characterCardData[target?.id] || {};
        const permanent = effect.duration === "permanent";
        const key = change.stat === "defense"
          ? (permanent ? "permanentDefenseBonus" : "currentDefense")
          : (permanent ? "permanentAttackBonus" : "currentAttack");
        const base = change.stat === "defense" ? card.defense : card.attack;
        if (permanent) {
          target[key] = Number(target[key] || 0) + Number(change.amount || 0);
        } else {
          target[key] = Number(target[key] ?? base ?? 0) + Number(change.amount || 0);
        }
      }
    }
    renderBattleCards();
  }

  async function resolveAttackEffects(attacker, attackerCard, attackerIndex) {
    for (const effect of attackerCard.effects || []) {
      if (effect.condition !== "攻撃時") continue;
      const resources = { ...(attacker.resources || attackerCard.resources || {}) };
      const costs = Object.entries(effect.cost || {});
      if (costs.some(([key, value]) => Number(resources[key] || 0) < Number(value || 0))) continue;

      const sourceElement = playerFieldArea.querySelectorAll(".card-slot")[attackerIndex];
      await activateOptionalEffect(effect, sourceElement, "player", async () => {
        for (const [key, value] of costs) {
          const cost = Number(value || 0);
          resources[key] = Number(resources[key] || 0) - cost;
        }
        attacker.resources = resources;
        const sourceCard = sourceElement?.querySelector(".game-card");
        if (sourceCard) {
          for (const [key, value] of costs) {
            const resourceValue = sourceCard.querySelector('[data-resource="' + key + '"]');
            if (resourceValue) resourceValue.textContent = (resourceShortNames[key] || key) + resources[key];
            if (value) showResourceChange(sourceCard, key, -Number(value));
          }
        }

        if (effect.effectId === "statModifier") {
          applyStatModifierEffect(effect, attacker, "player");
          return;
        }

        if (effect.effectId === "damageAllEnemies1") {
          const targets = opponentFieldCards
            .map((entry, index) => entry ? index : -1)
            .filter((index) => index >= 0);
          const damagedTargets = targets.map((index) => {
            const targetEntry = opponentFieldCards[index];
            if (!targetEntry) return null;
            const targetCard = characterCardData[targetEntry.id] || {};
            const targetSlot = opponentFieldArea.querySelectorAll(".card-slot")[index];
            targetEntry.currentHealth = Math.max(0, (targetEntry.currentHealth ?? targetCard.health ?? 0) - 1);
            showDamageNumber(targetSlot, 1);
            return { index, targetEntry, targetSlot };
          }).filter(Boolean);

          await Promise.all(damagedTargets.map(({ targetSlot }) => playDamageFlash(targetSlot)));

          for (const { index, targetEntry } of damagedTargets) {
            if (targetEntry.currentHealth <= 0 && opponentFieldCards[index] === targetEntry) {
              opponentFieldCards[index] = null;
              sendCardToGraveyard("opponent", "retire", targetEntry);
            }
          }
          updateRetireCounts();
          renderBattleCards();
        }
      });
    }
  }

  async function resolveDefenseEffects(defender, defenderCard, defenderIndex, defenderSide = "opponent") {
    if (!defender || !defenderCard) return 0;
    const defenderArea = defenderSide === "player" ? playerFieldArea : opponentFieldArea;
    const sourceElement = defenderArea.querySelectorAll(".card-slot")[defenderIndex];
    let damageReduction = 0;
    for (const [effectIndex, effect] of (defenderCard.effects || []).entries()) {
      if (effect.condition !== "防御時") continue;
      // damageReductionで軽減量を指定。既存ロットのeffectIdも互換性のため維持する。
      const reduction = Number(effect.damageReduction ?? (effect.effectId === "reduceIncomingDamage1" ? 1 : 0));
      if (!(reduction > 0)) continue;
      if (defender.effectUseTurns?.[effectIndex] === turn) continue;
      const activated = await activateOptionalEffect(effect, sourceElement, defenderSide, async () => {
        damageReduction += reduction;
      }, defenderSide === "opponent");
      if (activated) {
        defender.effectUseTurns = defender.effectUseTurns || {};
        defender.effectUseTurns[effectIndex] = turn;
      }
    }
    return damageReduction;
  }

  async function resolveBaseAttack() {
    if (gameEnded) return;
    const attackerIndex = selectedFieldIndex;
    const attacker = fieldCards[attackerIndex];
    if (!attacker || !hasAttackRemaining(attacker) || opponentFieldCards.some(Boolean) || phase !== "battle") return;
    const attackerCard = characterCardData[attacker.id] || {};
    await resolveAttackEffects(attacker, attackerCard, attackerIndex);
    finishingCardName = attackerCard.name || "不明";
    finishingMethod = "直接攻撃";
    consumeAttackRight(attacker);
    pendingAction = null;
    selectedFieldIndex = null;
    playerHandArea.classList.remove("attack-skill-selecting");
    playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => button.classList.remove("attack-skill-target"));
    await playAttackMotion(attackerIndex, null, attackerCard.name, true);
    opponentBaseDurability = Math.max(0, opponentBaseDurability - 1);
    const durabilityDisplay = opponentBaseArea?.querySelector(".opponent-base-durability");
    if (durabilityDisplay) durabilityDisplay.textContent = "●".repeat(opponentBaseDurability);
    const baseAttackBanner = opponentFieldArea.querySelector(".base-attack-banner");
    showDamageNumber(baseAttackBanner, 1);
    await playDamageFlash(baseAttackBanner);
    if (opponentBaseDurability === 0) {
      finishGame("win");
      return;
    }
    renderBattleCards();
  }

  async function playAttackMotion(attackerIndex, targetElement, cardName, straightForward = false, sourceArea = playerFieldArea) {
    const sourceElement = sourceArea.querySelectorAll(".card-slot")[attackerIndex]?.querySelector(".game-card");
    if (!sourceElement || (!targetElement && !straightForward)) return;
    const source = sourceElement.getBoundingClientRect();
    const card = document.createElement("div");
    card.className = "attack-motion-card";
    card.textContent = cardName || "ATTACK";
    card.style.left = source.left + "px";
    card.style.top = source.top + "px";
    card.style.width = source.width + "px";
    card.style.height = source.height + "px";
    document.body.appendChild(card);
    const distance = source.height * 0.5;
    let dx = 0;
    let dy = -distance;
    if (!straightForward) {
      const target = targetElement.getBoundingClientRect();
      const sx = source.left + source.width / 2;
      const sy = source.top + source.height / 2;
      const tx = target.left + target.width / 2;
      const ty = target.top + target.height / 2;
      const length = Math.hypot(tx - sx, ty - sy) || 1;
      dx = (tx - sx) / length * distance;
      dy = (ty - sy) / length * distance;
    }
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    card.style.transform = "translate(" + dx + "px," + dy + "px)";
    await waitForDrawMotion(75);
    card.style.transform = "translate(0, 0)";
    await waitForDrawMotion(95);
    card.remove();
  }

  async function runCpuBattle() {
    for (let attackerIndex = 0; attackerIndex < opponentFieldCards.length; attackerIndex++) {
      const attacker = opponentFieldCards[attackerIndex];
      if (!attacker || attacker.attackUsed || gameEnded) continue;
      const defenderIndex = getNormalAttackTargetIndices(fieldCards)[0];
      if (defenderIndex == null || defenderIndex < 0) break;
      const defender = fieldCards[defenderIndex];
      const attackerCard = characterCardData[attacker.id] || {};
      const defenderCard = characterCardData[defender.id] || {};
      const attackerSlot = opponentFieldArea.querySelectorAll(".card-slot")[attackerIndex];
      const attackerElement = attackerSlot?.querySelector(".game-card");
      attackerElement?.classList.add("effect-glow-opponent");
      try {
        const damageReduction = await resolveDefenseEffects(defender, defenderCard, defenderIndex, "player");
        if (gameEnded || fieldCards[defenderIndex] !== defender) continue;
        const defense = getEffectiveDefense(defender);
        const attackPower = getEffectiveAttack(attacker, opponentFieldCards);
        const calculatedDamage = defense > 0 && attackPower > defense ? Math.floor(attackPower / defense) : 0;
        const damage = Math.max(0, calculatedDamage - damageReduction);
        const targetSlot = playerFieldArea.querySelectorAll(".card-slot")[defenderIndex];
        const targetCard = targetSlot?.querySelector(".game-card");
        await playAttackMotion(attackerIndex, targetCard, attackerCard.name, false, opponentFieldArea);
        attacker.attackUsed = true;
        defender.currentHealth = Math.max(0, (defender.currentHealth ?? defenderCard.health ?? 0) - damage);
        showDamageNumber(targetSlot, damage);
        await playDamageFlash(targetSlot);
        if (defender.currentHealth <= 0 && fieldCards[defenderIndex] === defender) {
          fieldCards[defenderIndex] = null;
          sendCardToGraveyard("player", "retire", defender);
        }
        renderBattleCards();
        await waitForDrawMotion(300);
      } finally {
        attackerElement?.classList.remove("effect-glow-opponent");
      }
    }
  }

  const resourceShortNames = { magic: "魔", heaven: "天", nether: "冥", imagination: "想" };

  function showChangeNumber(targetElement, amount, kind = "damage", compact = false) {
    if (!targetElement || (!amount && kind !== "zero")) return;
    const rect = targetElement.getBoundingClientRect();
    const number = document.createElement("div");
    number.className = "damage-number-popup " + (kind === "gain" ? "is-gain" : kind === "zero" ? "is-zero" : "is-loss") + (compact ? " is-compact" : "");
    number.textContent = (amount > 0 ? "+" : "") + amount;
    number.style.left = (rect.left + rect.width / 2) + "px";
    number.style.top = (rect.top + rect.height * 0.2) + "px";
    document.body.appendChild(number);
    window.setTimeout(() => number.remove(), 950);
  }

  function showDamageNumber(targetElement, damage) {
    showChangeNumber(targetElement, damage > 0 ? -damage : 0, damage > 0 ? "damage" : "zero");
  }

  function showResourceChange(cardElement, resourceKey, amount) {
    const resourceArea = cardElement?.querySelector(".battle-card-resources");
    if (!resourceArea || !amount) return;
    const target = [...resourceArea.querySelectorAll("[data-resource]")].find((item) => item.dataset.resource === resourceKey);
    showChangeNumber(target || resourceArea, amount, amount > 0 ? "gain" : "damage", true);
  }

  function applyResourceChange(entry, card, cardElement, resourceKey, amount) {
    if (!entry || !card || !amount) return;
    entry.resources = { ...(entry.resources || card.resources || {}) };
    const previous = Number(entry.resources[resourceKey] ?? 0);
    const next = Math.max(0, previous + amount);
    if (next === previous) return;
    entry.resources[resourceKey] = next;
    let resourceArea = cardElement?.querySelector(".battle-card-resources");
    if (!resourceArea && cardElement) {
      const face = cardElement.querySelector(".battle-card-face");
      if (face) {
        resourceArea = document.createElement("div");
        resourceArea.className = "battle-card-resources";
        face.appendChild(resourceArea);
      }
    }
    if (resourceArea) {
      let value = resourceArea.querySelector('[data-resource="' + resourceKey + '"]');
      if (!value) {
        if (!resourceArea.childElementCount) resourceArea.textContent = "";
        else {
          const separator = document.createElement("span");
          separator.className = "resource-separator";
          separator.textContent = "/";
          resourceArea.appendChild(separator);
        }
        value = document.createElement("span");
        value.dataset.resource = resourceKey;
        resourceArea.appendChild(value);
      }
      value.textContent = (resourceShortNames[resourceKey] || resourceKey) + next;
      showResourceChange(cardElement, resourceKey, next - previous);
    }
  }

  function getAttackLimit(entry) {
    return entry?.extraAttacksTurn === turn ? 2 : 1;
  }

  function isTomahawkMultiAttack(entry) {
    return entry?.tomahawkAllEnemiesTurn === turn;
  }

  function canAttackEnemy(entry, enemyIndex) {
    if (!entry || !opponentFieldCards[enemyIndex] || !getNormalAttackTargetIndices(opponentFieldCards).includes(enemyIndex)) return false;
    if (isTomahawkMultiAttack(entry)) {
      return !entry.tomahawkAttackResolving && !(entry.tomahawkAttackedTargets || []).includes(opponentFieldCards[enemyIndex]);
    }
    return hasAttackRemaining(entry);
  }

  function hasAttackRemaining(entry) {
    if (!entry) return false;
    if (isTomahawkMultiAttack(entry)) {
      const attacked = entry.tomahawkAttackedTargets || [];
      return opponentFieldCards.some((enemy, index) => enemy && !attacked.includes(enemy) && getNormalAttackTargetIndices(opponentFieldCards).includes(index));
    }
    const used = Number(entry.attacksUsedThisTurn ?? (entry.attackUsed ? 1 : 0));
    return used < getAttackLimit(entry);
  }

  function consumeAttackRight(entry) {
    if (!entry || !hasAttackRemaining(entry)) return false;
    entry.attacksUsedThisTurn = Number(entry.attacksUsedThisTurn ?? (entry.attackUsed ? 1 : 0)) + 1;
    entry.attackUsed = entry.attacksUsedThisTurn >= getAttackLimit(entry);
    return true;
  }

  function canPayResourceCost(entry, card, cost = {}) {
    const resources = entry?.resources || card?.resources || {};
    return Object.entries(cost).every(([key, value]) => Number(resources[key] || 0) >= Number(value || 0));
  }

  async function consumeResourceCost(entry, card, cardElement, cost = {}) {
    if (!entry || !card || !canPayResourceCost(entry, card, cost)) return false;
    const resourceCard = cardElement?.querySelector(".game-card") || cardElement;
    const costs = Object.entries(cost).filter(([, value]) => Number(value || 0) > 0);
    for (let index = 0; index < costs.length; index++) {
      const [key, value] = costs[index];
      applyResourceChange(entry, card, resourceCard, key, -Number(value));
      // 複数種類の資源表示が重ならないよう、ごく短い間隔で順番に演出する。
      if (index < costs.length - 1) await new Promise((resolve) => setTimeout(resolve, 75));
    }
    return true;
  }

  function createHealthPips(card, entry = {}) {
    const healthArea = document.createElement("div");
    healthArea.className = "battle-card-health";
    const maxHealth = Math.max(0, Number(card.health) || 0);
    const currentHealth = Math.max(0, Math.min(maxHealth, entry.currentHealth ?? maxHealth));
    for (let index = 0; index < maxHealth; index++) {
      const pip = document.createElement("span");
      pip.className = "health-pip";
      if (index >= currentHealth) pip.classList.add("is-lost");
      healthArea.appendChild(pip);
    }
    return healthArea;
  }

  function applyHealthChange(entry, card, cardElement, amount) {
    if (!entry || !card || !amount || card.health == null) return;
    const previous = entry.currentHealth ?? card.health;
    const next = Math.max(0, Math.min(card.health, previous + amount));
    if (next === previous) return;
    entry.currentHealth = next;
    const healthArea = cardElement?.parentElement?.querySelector(".battle-card-health");
    if (healthArea) {
      [...healthArea.children].filter((pip) => pip.classList.contains("health-pip")).forEach((pip, index) => pip.classList.toggle("is-lost", index >= next));
      showChangeNumber(healthArea, next - previous, next > previous ? "gain" : "damage");
    }
  }

  function createBattleCardFace(card, entry = {}, options = {}) {
    const face = document.createElement("div");
    face.className = "battle-card-face";
    face.classList.add(card.type === "skill" ? "card-frame-skill" : (card.growthCondition || /grow up character/i.test(card.sourceText || "") ? "card-frame-growth" : "card-frame-normal"));
    const name = document.createElement("div");
    name.className = "battle-card-name";
    let displayName = card.name || "カード";
    if (Array.from(displayName).length > 12) {
      const chars = Array.from(displayName);
      displayName = chars.slice(0, 12).join("") + "\n" + chars.slice(12).join("");
    }
    name.textContent = displayName;
    name.title = card.name || "";
    if (Array.from(card.name || "").length > 12) name.classList.add("is-long");
    face.appendChild(name);

    const illustration = document.createElement("div");
    illustration.className = "battle-card-illustration";
    face.appendChild(illustration);
    if (card.type === "skill") {
      const skillLabel = document.createElement("div");
      skillLabel.className = "battle-card-skill-label";
      skillLabel.textContent = "SKILL";
      face.appendChild(skillLabel);
    }

    if (card.attack != null || card.defense != null) {
      const stats = document.createElement("div");
      stats.className = "battle-card-stats";
      const isPlayerEntry = fieldCards.includes(entry);
      const isOpponentEntry = opponentFieldCards.includes(entry);
      const attackValue = isPlayerEntry
        ? getEffectiveAttack(entry, fieldCards)
        : isOpponentEntry
          ? getEffectiveAttack(entry, opponentFieldCards)
          : (entry.currentAttack ?? card.attack);
      const defenseValue = (isPlayerEntry || isOpponentEntry)
        ? getEffectiveDefense(entry)
        : (entry.currentDefense ?? card.defense);
      const attackText = document.createElement("span");
      attackText.textContent = attackValue ?? "—";
      if (card.attack != null && attackValue !== card.attack) attackText.style.color = attackValue > card.attack ? "#55aaff" : "#ff5555";
      const defenseText = document.createElement("span");
      defenseText.textContent = defenseValue ?? "—";
      if (card.defense != null && defenseValue !== card.defense) defenseText.style.color = defenseValue > card.defense ? "#55aaff" : "#ff5555";
      stats.append(attackText, document.createTextNode("/"), defenseText);
      face.appendChild(stats);
    }

    const resources = Object.entries(entry.resources || card.resources || {}).filter(([, value]) => value != null);
    if (resources.length) {
      const resourceArea = document.createElement("div");
      resourceArea.className = "battle-card-resources";
      resources.forEach(([key, value], index) => {
        if (index) {
          const separator = document.createElement("span");
          separator.className = "resource-separator";
          separator.textContent = "/";
          resourceArea.appendChild(separator);
        }
        const item = document.createElement("span");
        item.dataset.resource = key;
        item.textContent = (resourceShortNames[key] || key) + value;
        resourceArea.appendChild(item);
      });
      face.appendChild(resourceArea);
    }
    return face;
  }

  async function playDamageFlash(element) {
    if (!element) return;
    element.classList.remove("damage-flash");
    void element.offsetWidth;
    element.classList.add("damage-flash");
    await waitForDrawMotion(1040);
    element.classList.remove("damage-flash");
  }

  async function resolveNormalAttack(enemyIndex) {
    const attackerIndex = selectedFieldIndex;
    const attacker = fieldCards[attackerIndex];
    const enemy = opponentFieldCards[enemyIndex];
    if (!attacker || !canAttackEnemy(attacker, enemyIndex)) return;
    const multiAttack = isTomahawkMultiAttack(attacker);
    const attackerCard = characterCardData[attacker.id] || {};
    const defenderCard = characterCardData[enemy.id] || {};

    // トマホークは同じ敵に二度攻撃しないよう、攻撃開始時点で対象を記録する。
    if (multiAttack) {
      attacker.tomahawkAttackedTargets = attacker.tomahawkAttackedTargets || [];
      attacker.tomahawkAttackedTargets.push(enemy);
      attacker.tomahawkAttackResolving = true;
    }

    const finishAttackSelection = () => {
      if (multiAttack) attacker.tomahawkAttackResolving = false;
      if (!multiAttack || !hasAttackRemaining(attacker)) {
        pendingAction = null;
        selectedFieldIndex = null;
        playerHandArea.classList.remove("attack-skill-selecting");
        playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => button.classList.remove("attack-skill-target"));
      }
    };

    await resolveAttackEffects(attacker, attackerCard, attackerIndex);
    if (!opponentFieldCards[enemyIndex]) {
      if (!multiAttack) consumeAttackRight(attacker);
      finishAttackSelection();
      renderBattleCards();
      return;
    }

    const damageReduction = await resolveDefenseEffects(enemy, defenderCard, enemyIndex);
    const defense = getEffectiveDefense(enemy);
    const attackPower = getEffectiveAttack(attacker, fieldCards);
    const calculatedDamage = defense > 0 && attackPower > defense ? Math.floor(attackPower / defense) : 0;
    const damage = Math.max(0, calculatedDamage - damageReduction);
    const defenderHealthBeforeAttack = enemy.currentHealth ?? defenderCard.health ?? 0;
    const breakthrough = damage > defenderHealthBeforeAttack;

    if (!multiAttack) consumeAttackRight(attacker);
    if (!multiAttack) {
      pendingAction = null;
      selectedFieldIndex = null;
      playerHandArea.classList.remove("attack-skill-selecting");
      playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => button.classList.remove("attack-skill-target"));
    }

    await playAttackMotion(attackerIndex, opponentFieldArea.querySelectorAll(".card-slot")[enemyIndex]?.querySelector(".game-card"), attackerCard.name);
    const damagedSlot = opponentFieldArea.querySelectorAll(".card-slot")[enemyIndex];
    enemy.currentHealth = Math.max(0, (enemy.currentHealth ?? defenderCard.health ?? 0) - damage);
    showDamageNumber(damagedSlot, damage);
    await playDamageFlash(damagedSlot);
    if (enemy.currentHealth <= 0) {
      opponentFieldCards[enemyIndex] = null;
      sendCardToGraveyard("opponent", "retire", enemy);
    }
    if (breakthrough) {
      opponentBaseDurability = Math.max(0, opponentBaseDurability - 1);
      const durabilityDisplay = opponentBaseArea?.querySelector(".opponent-base-durability");
      if (durabilityDisplay) durabilityDisplay.textContent = "●".repeat(opponentBaseDurability);
      showDamageNumber(opponentBaseArea, 1);
      await playDamageFlash(opponentBaseArea);
      finishingMethod = "突破ダメージ";
      if (opponentBaseDurability === 0) {
        finishingCardName = attackerCard.name || "不明";
        finishGame("win");
        return;
      }
    }

    if (multiAttack) finishAttackSelection();
    renderBattleCards();
  }

  opponentFieldArea.addEventListener("click", (event) => {
    if (event.target.closest(".base-attack-banner") && pendingAction === "attack-target" && selectedFieldIndex !== null && !opponentFieldCards.some(Boolean)) {
      resolveBaseAttack();
    }
  });

  function closeBattleCardActions() {
    if (cardActionOverlay.classList.contains("murefa-effect-active")) return;
    cardActionOverlay.querySelector(".battle-card-action-close").hidden = false;
    cardActionOverlay.querySelector(".battle-card-detail-layout").hidden = false;
    cardActionOverlay.querySelector(".battle-card-detail-layout").style.display = "";
    battleSearchView.hidden = true;
    battleSearchView.style.display = "";
    battleSearchCardView.hidden = true;
    battleSearchCardView.style.display = "none";
    battleSearchResults.classList.remove("murefa-skill-choice-list");
    cardActionOverlay.querySelector(".murefa-skill-choice-heading").hidden = true;
    battleSearchCardView.querySelector(".murefa-choice-actions")?.remove();
    murefaPendingChoice = null;
    cardActionOverlay.classList.remove("initial-mulligan-detail");
    cardActionOverlay.hidden = true;
    selectedHandIndex = null;
    selectedFieldIndex = null;
    pendingAction = null;
    playerHandArea.classList.remove("attack-skill-selecting");
    playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => button.classList.remove("attack-skill-target"));
    playerFieldArea.classList.remove("drop-ready", "selecting-slot");
    playerFieldArea.querySelectorAll(".card-slot").forEach((slot) => slot.classList.remove("slot-target"));
  }
  const battleAllCards = [
    ...Object.entries(characterCardData).map(([id, card]) => ({ id, card, category: "character" })),
    ...Object.entries(skillCardData).map(([id, card]) => ({ id, card, category: "skill" }))
  ];
  const battleSearchView = cardActionOverlay.querySelector(".battle-card-search-view");
  const battleSearchCardView = cardActionOverlay.querySelector(".battle-search-card-view");
  let battleSearchQuery = "";
  let battleSearchNameIncludes = false;
  const battleSearchResults = cardActionOverlay.querySelector(".battle-search-results");
  let battleSearchReturnView = "original";

  function battleSearchForTerm(term, sourceView = "original", nameIncludes = false) {
    battleSearchReturnView = sourceView;
    battleSearchNameIncludes = nameIncludes;
    battleSearchResults.classList.remove("murefa-skill-choice-list");
    cardActionOverlay.querySelector(".murefa-skill-choice-heading").hidden = true;
    battleSearchQuery = String(term || "").trim();
    renderBattleSearchResults();
    cardActionOverlay.querySelector(".battle-card-detail-layout").hidden = true;
    battleSearchCardView.hidden = true;
    battleSearchCardView.style.removeProperty("display");
    battleSearchView.hidden = false;
    battleSearchView.style.removeProperty("display");
  }

  function renderBattleSearchResults() {
    const query = battleSearchQuery;
    const groupMatches = battleAllCards.filter(({ card }) => (card.groups || []).includes(query));
    const visible = battleSearchNameIncludes
      ? battleAllCards.filter(({ card }) => (card.name || "").includes(query))
      : groupMatches.length
        ? groupMatches
        : battleAllCards.filter(({ card }) => (card.name || "") === query);
    battleSearchResults.innerHTML = "";
    visible.forEach(({ id, card, category }) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "card-pool-item battle-search-result";
      const conditionText = card.growthCondition || card.entryCondition || "";
      const growth = card.type !== "skill" && /に重ねる/.test(conditionText);
      const typeLabel = category === "skill" ? "SKILL" : (growth ? "GROW UP CHARACTER" : "CHARACTER");
      item.innerHTML = '<div class="pool-card-art-placeholder" aria-hidden="true"></div><div class="pool-card-info"><span class="pool-card-type"></span><span class="pool-card-name"></span><span class="pool-card-groups"></span></div>';
      item.querySelector(".pool-card-type").textContent = typeLabel;
      item.querySelector(".pool-card-name").textContent = card.name || "カード";
      item.querySelector(".pool-card-groups").textContent = (card.groups || []).join("／");
      item.addEventListener("click", () => showBattleSearchCard(id, card));
      battleSearchResults.appendChild(item);
    });
    if (!visible.length) battleSearchResults.innerHTML = '<p class="deck-empty">該当するカードがありません。</p>';
  }

  function renderBattleSearchDetail(target, id, card, searchHandler = null) {
    const conditionText = card.growthCondition || card.entryCondition || "";
    const isGrowthCharacter = card.type !== "skill" && /に重ねる/.test(conditionText);
    const category = card.type === "skill" ? "SKILL" : (isGrowthCharacter ? "GROW UP CHARACTER" : "CHARACTER");
    const richValues = {
      name: card.name || "カード",
      groups: (card.groups || []).length ? "【" + card.groups.join("／") + "】" : "",
      health: card.health ? "●".repeat(card.health) : "",
      growthCondition: conditionText,
      condition: card.condition || "",
      cost: (card.costText || "").replace(/\b(magic|heaven|nether|imagination)(?=\d|$)/gi, (key) => ({ magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" }[key.toLowerCase()] || key)),
      description: card.description || "",
      stats: [card.attack != null ? "攻" + card.attack : "", card.defense != null ? "防" + card.defense : "", card.resources ? Object.entries(card.resources).map(([key,value]) => ({ magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" }[key] || key) + value).join(" ") : ""].filter(Boolean).join("　")
    };
    const addField = (label, value, key) => value ? '<div class="detail-field"><strong>' + label + '</strong><span data-ruby-key="' + key + '"></span></div>' : "";
    const effects = Array.isArray(card.effects) ? card.effects : [];
    const effectMarkup = effects.map((effect, index) => {
      const prefix = "effects." + index + ".";
      richValues[prefix + "name"] = effect.name || "効果";
      richValues[prefix + "condition"] = effect.condition || "なし";
      const resourceNames = { magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" };
      const costText = effect.costText || (effect.cost ? Object.entries(effect.cost).map(([key,value]) => (resourceNames[key.toLowerCase()] || key) + value).join("／") : "");
      richValues[prefix + "cost"] = costText.replace(/\b(magic|heaven|nether|imagination)(?=\d|$)/gi, (key) => resourceNames[key.toLowerCase()] || key);
      richValues[prefix + "description"] = effect.description || "";
      return '<section class="detail-effect"><div class="detail-effect-heading"><strong data-ruby-key="' + prefix + 'name"></strong></div>' + addField("条件", richValues[prefix + "condition"], prefix + "condition") + addField("消費", richValues[prefix + "cost"], prefix + "cost") + addField("効果", richValues[prefix + "description"], prefix + "description") + '</section>';
    }).join("");
    target.innerHTML = '<div class="card-detail-layout"><div class="card-detail-art-placeholder" aria-hidden="true"></div><div class="card-detail-text"><div class="detail-card-type">' + category + '</div><h2 class="detail-card-name" data-ruby-key="name"></h2><div class="detail-card-groups" data-ruby-key="groups"></div>' + addField("体力", richValues.health, "health") + addField(isGrowthCharacter ? "成長条件" : "参戦条件", richValues.growthCondition, "growthCondition") + addField("使用条件", richValues.condition, "condition") + addField("消費", richValues.cost, "cost") + addField("効果", richValues.description, "description") + addField("ステータス", richValues.stats, "stats") + effectMarkup + '</div></div>';
    const rubyForCard = cardRubyDataForBattle[id] || {};
    target.querySelectorAll("[data-ruby-key]").forEach((element) => {
      const key = element.dataset.rubyKey;
      try {
        renderBattleDetailText(element, richValues[key], rubyForCard[key] || getRubyEntriesForText(richValues[key]), !cardActionOverlay.classList.contains("murefa-effect-active"), "search-card", searchHandler);
      } catch (error) {
        element.textContent = String(richValues[key] ?? "");
      }
    });
    fitRubyReadings(target);
  }

  const cardRubyDataForBattle = {
    "card9377fbe6": { name: [{ text: "神の塔", reading: "テオンピルゴス" }] },
    "cardf4c6ded1": { name: [{ text: "門", reading: "ゲート" }] },
    "carde11af9f": { name: [{ text: "紅蓮拳", reading: "ぐれんけん" }, { text: "零", reading: "ゼロ" }] },
    "card6fd081c3": { name: [{ text: "紅蓮拳", reading: "ぐれんけん" }, { text: "壱", reading: "イチ" }] }
  };

  function renderBattleDetailText(target, value, rubyEntries = [], enableSearchLinks = false, sourceView = "original", searchHandler = null) {
    const source = String(value ?? "");
    const entries = (rubyEntries || []).filter((entry) => entry && entry.text && entry.reading).sort((a, b) => b.text.length - a.text.length);
    const appendRubyText = (parent, text) => {
      let index = 0;
      while (index < text.length) {
        const match = entries.find((entry) => text.startsWith(entry.text, index));
        if (!match) {
          parent.appendChild(document.createTextNode(text[index++]));
          continue;
        }
        const ruby = document.createElement("span");
        ruby.className = "detail-ruby";
        const base = document.createElement("span");
        base.className = "detail-ruby-base";
        base.textContent = match.text;
        const reading = document.createElement("span");
        reading.className = "detail-ruby-reading";
        reading.textContent = match.reading;
        ruby.append(base, reading);
        parent.appendChild(ruby);
        index += match.text.length;
      }
    };
    target.replaceChildren();
    let index = 0;
    while (index < source.length) {
      const opener = source[index];
      if (enableSearchLinks && (opener === "【" || opener === "『" || opener === "《")) {
        const closer = opener === "【" ? "】" : opener === "『" ? "』" : "》";
        const end = source.indexOf(closer, index + 1);
        if (end > index + 1) {
          target.appendChild(document.createTextNode(opener));
          const content = source.slice(index + 1, end);
          const parts = opener === "【" ? content.split(/(／|、|,)/) : [content];
          parts.forEach((part) => {
            if (!part) return;
            if (/^(／|、|,)$/.test(part)) {
              target.appendChild(document.createTextNode(part));
              return;
            }
            const button = document.createElement("button");
            button.type = "button";
            button.className = "detail-search-link";
            appendRubyText(button, part);
            button.addEventListener("click", (event) => {
              event.stopPropagation();
              if (searchHandler) searchHandler(part, opener === "『");
              else battleSearchForTerm(part, sourceView, opener === "『");
            });
            target.appendChild(button);
          });
          target.appendChild(document.createTextNode(closer));
          index = end + 1;
          continue;
        }
      }
      const match = entries.find((entry) => source.startsWith(entry.text, index));
      if (!match) {
        target.appendChild(document.createTextNode(source[index++]));
        continue;
      }
      const ruby = document.createElement("span");
      ruby.className = "detail-ruby";
      const base = document.createElement("span");
      base.className = "detail-ruby-base";
      base.textContent = match.text;
      const reading = document.createElement("span");
      reading.className = "detail-ruby-reading";
      reading.textContent = match.reading;
      ruby.append(base, reading);
      target.appendChild(ruby);
      index += match.text.length;
    }
  }

  function showBattleSearchCard(id, card) {
    battleSearchCardView.querySelector(".murefa-choice-actions")?.remove();
    battleSearchView.hidden = true;
    battleSearchView.style.display = "none";
    battleSearchCardView.hidden = false;
    battleSearchCardView.style.display = "flex";
    const layout = battleSearchCardView.querySelector(".battle-search-card-layout");
    renderBattleSearchDetail(layout, id, card);
  }

  let deckSearchGlowFieldIndex = null;
  let murefaPendingChoice = null;

  function getDeckSearchConfig(effect) {
    if (effect.search && typeof effect.search === "object") {
      const config = effect.search;
      // 私立マジポリア魔法学園では、ノウズの効果でキャラとスキルを1枚ずつ選択する。
      if (effect.name === "千年の魔導士" && playerCard?.name === "私立マジポリア魔法学園") {
        return { ...config, selectionCount: 2, currentCategoryIndex: 0, selectedIds: [] };
      }
      return config;
    }
    // 既存のムレファは魔法・魔道具スキルを検索し、選択後に専用の魔力コスト割引を付与する。
    if (effect.effectId === "searchMagicToolSkill") {
      return {
        cardType: "skill",
        groups: ["魔法", "魔道具"],
        heading: "デッキから手札に加えるスキルを選択してください。",
        selectionBonus: "skillMagicCostDiscount1"
      };
    }
    return null;
  }

  async function activateDeckSearchEffect(fieldIndex, effect) {
    const config = getDeckSearchConfig(effect);
    if (!config || !fieldCards[fieldIndex] || owner !== "player") return;
    closeBattleCardActions();
    const sourceEntry = fieldCards[fieldIndex];
    const sourceCardData = sourceEntry && characterCardData[sourceEntry.id];
    if (!sourceEntry || !sourceCardData || !canPayResourceCost(sourceEntry, sourceCardData, effect.cost)) return;
    const sourceElement = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex];
    const sourceCard = sourceElement?.querySelector(".game-card");
    if (effect.cost && Object.values(effect.cost).some((value) => Number(value) > 0)) {
      if (!await consumeResourceCost(sourceEntry, sourceCardData, sourceElement, effect.cost)) return;
    }
    deckSearchGlowFieldIndex = fieldIndex;
    const board = game.querySelector(".battle-board");
    sourceCard?.classList.add("effect-glow-player");
    const cutin = document.createElement("div");
    cutin.className = "effect-activation-cutin player";
    cutin.textContent = effect.name;
    board.appendChild(cutin);
    await waitForDrawMotion(550);
    cutin.classList.add("is-exiting");
    await new Promise((resolve) => {
      cutin.addEventListener("animationend", resolve, { once: true });
      window.setTimeout(resolve, 250);
    });
    cutin.remove();
    showDeckSearchChoices(fieldIndex, effect, config);
  }

  async function showDeckSearchChoices(fieldIndex, effect, config) {
    const sourceEntry = fieldCards[fieldIndex];
    if (!sourceEntry || owner !== "player") return;
    murefaPendingChoice = null;
    battleSearchReturnView = "murefa";
    battleSearchResults.classList.add("murefa-skill-choice-list");
    battleSearchResults.innerHTML = "";
    cardActionOverlay.hidden = false;
    cardActionOverlay.classList.add("murefa-effect-active");
    cardActionOverlay.querySelector(".battle-card-action-close").hidden = true;
    const heading = cardActionOverlay.querySelector(".murefa-skill-choice-heading");
    heading.textContent = config.selectionCount === 2
      ? (config.currentCategoryIndex === 0
          ? "デッキから【魔導士協会】のキャラを選択してください。"
          : "続けて、デッキから【魔法】のスキルを選択してください。")
      : (config.heading || "デッキからカードを選択してください。");
    heading.hidden = false;
    const originalDetail = cardActionOverlay.querySelector(".battle-card-detail-layout");
    originalDetail.hidden = true;
    originalDetail.style.display = "none";
    battleSearchCardView.style.display = "none";
    battleSearchView.style.display = "flex";

    const pool = [
      ...Object.entries(characterCardData).map(([id, card]) => ({ id, card, cardType: "character" })),
      ...Object.entries(skillCardData).map(([id, card]) => ({ id, card, cardType: "skill" }))
    ];
    const zones = Array.isArray(config.zones) ? config.zones : ["deck"];
    const available = [];
    if (zones.includes("deck")) {
      battleDeck.forEach((id, deckIndex) => {
        const found = pool.find((entry) => entry.id === id);
        if (found) available.push({ ...found, zone: "deck", deckIndex });
      });
    }
    if (zones.includes("retire")) {
      playerRetireCards.forEach((entry, retireIndex) => {
        const found = pool.find((item) => item.id === entry.id);
        if (found) available.push({ ...found, zone: "retire", retireIndex });
      });
    }
    const categories = Array.isArray(config.categories) ? config.categories : [];
    const categoryList = Number.isInteger(config.currentCategoryIndex)
      ? [categories[config.currentCategoryIndex]].filter(Boolean)
      : categories;
    const filteredAvailable = available.filter((item) => {
      if ((config.selectedIds || []).includes(item.id)) return false;
      const categoryMatch = categoryList.length
        ? categoryList.some((category) =>
            (!category.cardType || category.cardType === "any" || item.cardType === category.cardType) &&
            (!Array.isArray(category.groups) || !category.groups.length || category.groups.some((group) => (item.card.groups || []).includes(group))) &&
            (!Array.isArray(category.names) || !category.names.length || category.names.includes(item.card.name) || category.names.includes(item.id))
          )
        : true;
      if (!categoryMatch) return false;
      if (config.nameIncludes && !(item.card.name || "").includes(config.nameIncludes)) return false;
      if (config.cardType && config.cardType !== "any" && item.cardType !== config.cardType) return false;
      if (Array.isArray(config.groups) && config.groups.length && !config.groups.some((group) => (item.card.groups || []).includes(group))) return false;
      if (Array.isArray(config.allGroups) && config.allGroups.some((group) => !(item.card.groups || []).includes(group))) return false;
      if (Array.isArray(config.names) && config.names.length && !config.names.includes(item.card.name) && !config.names.includes(item.id)) return false;
      return typeof config.filter !== "function" || config.filter(item.card, item.id);
    });

    if (!filteredAvailable.length) {
      cardActionOverlay.classList.remove("murefa-effect-active");
      deckSearchGlowFieldIndex = null;
      const sourceCard = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex]?.querySelector(".game-card");
      sourceCard?.classList.remove("effect-glow-player");
      closeBattleCardActions();
      const board = game.querySelector(".battle-board");
      const notice = document.createElement("div");
      notice.className = "battle-confirm-overlay";
      notice.innerHTML = '<div class="battle-confirm-panel"><p></p><div><button type="button" class="confirm-yes">閉じる</button></div></div>';
      notice.querySelector("p").textContent = "該当カードがありません。";
      board.appendChild(notice);
      notice.addEventListener("click", (event) => event.stopPropagation());
      notice.addEventListener("pointerdown", (event) => event.stopPropagation());
      await new Promise((resolve) => {
        notice.querySelector(".confirm-yes").addEventListener("click", () => {
          notice.remove();
          resolve();
        }, { once: true });
      });
      if (zones.includes("deck")) {
        shuffleDeck(battleDeck);
        renderDeckCounts();
        await animateDeckShuffle();
      }
      return;
    }

    zones.forEach((zone) => {
      const zoneItems = filteredAvailable.filter((item) => item.zone === zone);
      const zoneHeading = document.createElement("div");
      zoneHeading.className = "murefa-search-zone-heading";
      const zoneLabel = document.createElement("span");
      zoneLabel.textContent = zone === "deck" ? "デッキ" : zone === "retire" ? "リタイア" : zone;
      zoneHeading.appendChild(zoneLabel);
      battleSearchResults.appendChild(zoneHeading);
      if (!zoneItems.length) {
        const empty = document.createElement("div");
        empty.className = "murefa-search-zone-empty";
        empty.textContent = "該当カードなし";
        battleSearchResults.appendChild(empty);
      }
      zoneItems.forEach(({ id, card, zone, deckIndex, retireIndex }) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "hand-card battle-hand-card murefa-skill-choice-card";
      item.title = card.name || "カード";
      item.appendChild(createBattleCardFace(card, {}));
      item.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        murefaPendingChoice = { fieldIndex, id, zone, deckIndex, retireIndex, config };
        showBattleSearchCard(id, card);
        const actions = document.createElement("div");
        actions.className = "murefa-choice-actions";
        Object.assign(actions.style, { position: "absolute", inset: "0", display: "block", pointerEvents: "none" });
        const back = document.createElement("button");
        back.type = "button";
        back.textContent = "一覧に戻る";
        Object.assign(back.style, { position: "absolute", top: "10px", right: "10px", left: "auto", bottom: "auto", transform: "none", minWidth: "140px", minHeight: "46px", pointerEvents: "auto" });
        back.addEventListener("click", () => {
          actions.remove();
          battleSearchCardView.hidden = true;
          battleSearchCardView.style.display = "none";
          battleSearchView.hidden = false;
          battleSearchView.style.display = "flex";
          murefaPendingChoice = null;
        });
        const choose = document.createElement("button");
        choose.type = "button";
        choose.textContent = "このカードを選択";
        Object.assign(choose.style, { position: "absolute", top: "auto", right: "auto", bottom: "10px", left: "50%", transform: "translateX(-50%)", minWidth: "140px", minHeight: "46px", pointerEvents: "auto" });
        choose.addEventListener("click", async () => {
          const choice = murefaPendingChoice;
          const source = choice && fieldCards[choice.fieldIndex];
          if (!choice || !source) return;
          const selectedIds = [...(choice.config.selectedIds || []), choice.id];
          if (choice.config.selectionCount === 2 && choice.config.currentCategoryIndex === 0) {
            actions.remove();
            showDeckSearchChoices(choice.fieldIndex, effect, {
              ...choice.config,
              currentCategoryIndex: 1,
              selectedIds
            });
            return;
          }
          const deckIndexNow = choice.zone === "deck" ? battleDeck.indexOf(choice.id) : -1;
          const retireIndexNow = choice.zone === "retire"
            ? playerRetireCards.findIndex((entry, index) => entry.id === choice.id && index === choice.retireIndex)
            : -1;
          if (choice.zone === "deck" && deckIndexNow < 0) return;
          if (choice.zone === "retire" && retireIndexNow < 0) return;
          murefaPendingChoice = null;
          actions.remove();
          cardActionOverlay.classList.remove("murefa-effect-active");
          cardActionOverlay.querySelector(".battle-card-action-close").hidden = false;
          closeBattleCardActions();
          if (choice.zone === "retire") {
            playerRetireCards.splice(retireIndexNow, 1);
            updateRetireCounts();
          } else {
            selectedIds
              .map((selectedId) => battleDeck.indexOf(selectedId))
              .filter((index) => index >= 0)
              .sort((a, b) => b - a)
              .forEach((index) => battleDeck.splice(index, 1));
          }
          if (choice.config.selectionBonus === "skillMagicCostDiscount1" && choice.config.cardType === "skill") {
            source.skillCostDiscounts = source.skillCostDiscounts || {};
            source.skillCostDiscounts[choice.id] = { amount: 1, turn };
          }
          renderDeckCounts();
          const originArea = choice.zone === "retire" ? game.querySelector(".player-retire") : playerDeckArea;
          await addCardsToHand([choice.id], originArea || playerDeckArea);
          if (choice.zone === "deck") {
            shuffleDeck(battleDeck);
            renderDeckCounts();
            await animateDeckShuffle();
          }
          deckSearchGlowFieldIndex = null;
          const currentSourceCard = playerFieldArea.querySelectorAll(".card-slot")[choice.fieldIndex]?.querySelector(".game-card");
          currentSourceCard?.classList.remove("effect-glow-player");
        });
        actions.append(back, choose);
        cardActionOverlay.querySelector(".battle-card-action-panel").appendChild(actions);
      });
      battleSearchResults.appendChild(item);
      });
    });

    originalDetail.hidden = true;
    originalDetail.style.display = "none";
    battleSearchCardView.hidden = true;
    battleSearchCardView.style.display = "none";
    battleSearchView.hidden = false;
    battleSearchView.style.display = "flex";
    cardActionOverlay.hidden = false;
  }

  function renderBattleCardInfo(card, entry = null, id = null) {
    actionInfo.innerHTML = "";
    const conditionText = card.growthCondition || card.entryCondition || "";
    const isGrowthCharacter = card.type !== "skill" && /に重ねる/.test(conditionText);
    const category = card.type === "skill" ? "SKILL" : (isGrowthCharacter ? "GROW UP CHARACTER" : "CHARACTER");
    const richValues = {
      name: card.name || "カード",
      groups: (card.groups || []).length ? "【" + card.groups.join("／") + "】" : "",
      health: (entry?.currentHealth ?? card.health) ? "●".repeat(entry?.currentHealth ?? card.health) : "",
      growthCondition: conditionText,
      condition: card.condition || "",
      cost: (card.costText || "").replace(/\b(magic|heaven|nether|imagination)(?=\d|$)/gi, (key) => ({ magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" }[key.toLowerCase()] || key)),
      description: card.description || "",
      stats: [card.attack != null ? "攻" + card.attack : "", card.defense != null ? "防" + card.defense : "", card.resources ? Object.entries(card.resources).map(([key,value]) => ({ magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" }[key] || key) + value).join(" ") : ""].filter(Boolean).join("　")
    };
    const addField = (label, value, key) => value ? '<div class="detail-field"><strong>' + label + '</strong><span data-ruby-key="' + key + '"></span></div>' : "";
    const effects = Array.isArray(card.effects) ? card.effects : [];
    const effectMarkup = effects.map((effect, index) => {
      const prefix = "effects." + index + ".";
      richValues[prefix + "name"] = effect.name || "効果";
      richValues[prefix + "condition"] = effect.condition || "なし";
      const names = { magic: "魔力", heaven: "天力", nether: "冥力", imagination: "想像力" };
      const cost = effect.costText || (effect.cost ? Object.entries(effect.cost).map(([key,value]) => (names[key.toLowerCase()] || key) + value).join("／") : "");
      richValues[prefix + "cost"] = cost.replace(/\b(magic|heaven|nether|imagination)(?=\d|$)/gi, (key) => names[key.toLowerCase()] || key);
      richValues[prefix + "description"] = effect.description || "";
      const usedThisTurn = entry?.effectUseTurns?.[index] === turn;
      return '<section class="detail-effect"><strong data-ruby-key="' + prefix + 'name"></strong>' + addField("条件", richValues[prefix + "condition"], prefix + "condition") + addField("消費", richValues[prefix + "cost"], prefix + "cost") + addField("効果", richValues[prefix + "description"], prefix + "description") + (entry && (getDeckSearchConfig(effect) || ["cuteSacrificeBeasts", "fusioDangerousBrat", "statModifier", "meltUltimatePower", "meltMagicFlight", "tomahawkAllEnemies", "recoverSelfHealth", "recoverAllyHealth"].includes(effect.effectId)) && effect.condition === "自分のメインフェイズ時" ? '<button type="button" class="detail-effect-use" data-effect-index="' + index + '"' + (usedThisTurn || phase !== "main" || !canPayResourceCost(entry, card, effect.cost) ? ' disabled' : '') + '>使用</button>' : "") + '</section>';
    }).join("");
    actionType.textContent = category;
    actionName.textContent = "";
    actionInfo.innerHTML = '<div class="card-detail-text"><h2 class="detail-card-name" data-ruby-key="name"></h2><div class="detail-card-groups" data-ruby-key="groups"></div>' + addField("体力", richValues.health, "health") + addField(isGrowthCharacter ? "成長条件" : "参戦条件", richValues.growthCondition, "growthCondition") + addField("使用条件", richValues.condition, "condition") + addField("消費", richValues.cost, "cost") + addField("効果", richValues.description, "description") + addField("ステータス", richValues.stats, "stats") + effectMarkup + '</div>';
    const rubyForCard = cardRubyDataForBattle[id] || {};
    actionInfo.querySelectorAll("[data-ruby-key]").forEach((element) => {
      const key = element.dataset.rubyKey;
      const value = richValues[key];
      try {
        renderBattleDetailText(element, value, rubyForCard[key] || getRubyEntriesForText(value), true, "original");
      } catch (error) {
        element.textContent = String(value ?? "");
      }
      if (value && !element.textContent) {
        element.textContent = String(value);
      }
    });
    fitRubyReadings(actionInfo);
  }

  function resetBattleDetailViews() {
    cardActionOverlay.classList.remove("murefa-effect-active");
    cardActionOverlay.querySelector(".battle-card-action-close").hidden = false;
    const originalDetail = cardActionOverlay.querySelector(".battle-card-detail-layout");
    originalDetail.hidden = false;
    originalDetail.style.display = "";
    battleSearchView.hidden = true;
    battleSearchView.style.display = "";
    battleSearchCardView.hidden = true;
    battleSearchCardView.style.display = "";
    battleSearchResults.classList.remove("murefa-skill-choice-list");
    cardActionOverlay.querySelector(".murefa-skill-choice-heading").hidden = true;
    cardActionOverlay.querySelector(".battle-card-action-panel .murefa-choice-actions")?.remove();
    battleSearchCardView.querySelector(".murefa-choice-actions")?.remove();
    murefaPendingChoice = null;
  }

  function showOpponentFieldCardDetails(index) {
    cardActionOverlay.hidden = false;
    resetBattleDetailViews();
    const entry = opponentFieldCards[index];
    if (!entry) return;
    const card = characterCardData[entry.id] || {};
    selectedHandIndex = null;
    selectedFieldIndex = null;
    pendingAction = null;
    actionType.textContent = "OPPONENT FIELD";
    actionName.textContent = card.name || "キャラクター";
    renderBattleCardInfo(card, entry, entry.id);
    actionButtons.innerHTML = "";
    actionMessage.textContent = "";
    cardActionOverlay.hidden = false;
  }

  function showFieldCardActions(index) {
    cardActionOverlay.hidden = false;
    resetBattleDetailViews();
    const entry = fieldCards[index];
    if (!entry) return;
    const card = characterCardData[entry.id] || {};
    selectedFieldIndex = index;
    selectedHandIndex = null;
    pendingAction = null;
    actionType.textContent = "FIELD CHARACTER";
    actionName.textContent = card.name || "キャラクター";
    renderBattleCardInfo(card, entry, entry.id);
    actionButtons.innerHTML = "";
    actionMessage.textContent = "";
    if (owner === "player") {
      actionInfo.querySelectorAll(".detail-effect-use").forEach((button) => {
        button.addEventListener("click", () => {
          const effectIndex = Number(button.dataset.effectIndex);
          const effect = card.effects?.[effectIndex];
          if (!effect || phase !== "main" || entry.effectUseTurns?.[effectIndex] === turn) return;
          // 起動効果は使用ボタンを押した時点で詳細を閉じ、以降は対象選択・効果名表示・効果処理へ進む。
          cardActionOverlay.hidden = true;
          if (effect.effectId === "meltMagicFlight") {
            activateMeltMagicFlightEffect(index, effect);
          } else if (effect.effectId === "cuteSacrificeBeasts") {
            activateCuteSacrificeEffect(index, effect);
          } else if (effect.effectId === "fusioDangerousBrat") {
            activateFushioEffect(index, effect);
          } else if (effect.effectId === "meltUltimatePower") {
            activateMeltUltimateEffect(index, effect);
          } else if (effect.effectId === "tomahawkAllEnemies") {
            activateTomahawkEffect(index, effect);
          } else if (getDeckSearchConfig(effect)) {
            entry.effectUseTurns = entry.effectUseTurns || {};
            entry.effectUseTurns[effectIndex] = turn;
            button.disabled = true;
            activateDeckSearchEffect(index, effect);
          } else if (effect.effectId === "recoverSelfHealth" || effect.effectId === "recoverAllyHealth") {
            activateHealingEffect(index, effect, effectIndex);
          } else if (effect.effectId === "statModifier") {
            if (!canPayResourceCost(entry, card, effect.cost)) return;
            entry.effectUseTurns = entry.effectUseTurns || {};
            entry.effectUseTurns[effectIndex] = turn;
            button.disabled = true;
            activateManualEffect(effect, playerFieldArea.querySelectorAll(".card-slot")[index], "player", async () => {
              await consumeResourceCost(entry, card, playerFieldArea.querySelectorAll(".card-slot")[index], effect.cost);
              applyStatModifierEffect(effect, entry, "player");
            });
          }
        });
      });
    }
    if (owner === "player" && phase === "battle" && hasAttackRemaining(entry)) {
      const attack = document.createElement("button");
      attack.type = "button";
      attack.textContent = isTomahawkMultiAttack(entry) ? "攻撃" : "攻撃／スキル";
      attack.addEventListener("click", () => {
        pendingAction = "attack-target";
        selectedFieldIndex = index;
        cardActionOverlay.hidden = true;
        playerHandArea.classList.add("attack-skill-selecting");
        playerHandArea.querySelectorAll(".battle-hand-card").forEach((button) => {
          const handEntry = handCards[Number(button.dataset.handIndex)];
          const handCard = handEntry && skillCardData[handEntry.id];
          button.classList.toggle("attack-skill-target", !!handCard && !isTomahawkMultiAttack(entry));
        });
        renderBattleCards();
      });
      actionButtons.appendChild(attack);
    }
    cardActionOverlay.hidden = false;
  }


  function showBattleCardActions(index) {
    cardActionOverlay.hidden = false;
    resetBattleDetailViews();
    const entry = handCards[index];
    if (!entry) return;
    const card = characterCardData[entry.id] || skillCardData[entry.id];
    if (!card) return;
    selectedHandIndex = index;
    const isCharacter = card.type !== "skill";
    actionType.textContent = isCharacter ? "CHARACTER" : "SKILL";
    actionName.textContent = card.name;
    renderBattleCardInfo(card, null, entry.id);
    actionButtons.innerHTML = "";
    actionMessage.textContent = "";
    if (initialMulliganMode) {
      // 引き直し確認中はカード詳細の閲覧のみ可能にする。
    } else if (drawReturnMode) {
      const returnButton = document.createElement("button");
      returnButton.type = "button";
      returnButton.textContent = "デッキに戻す";
      returnButton.addEventListener("click", () => returnHandCardForDraw(index));
      actionButtons.appendChild(returnButton);
    } else if (!isCharacter && pendingAction === "attack-target" && owner === "player" && phase === "battle" && !isTomahawkMultiAttack(fieldCards[selectedFieldIndex])) {
      const use = document.createElement("button");
      use.type = "button";
      use.textContent = "使用";
      use.disabled = !canUseSkillWithUser(card, fieldCards[selectedFieldIndex]);
      if (use.disabled) actionMessage.textContent = "使用条件を満たしていません。";
      use.addEventListener("click", () => {
        useSkillFromHand(index);
      });
      actionButtons.appendChild(use);
    } else if (isCharacter) {
      const isGrowth = Boolean(card.growthCondition);
      const hasGrowthTarget = isGrowth && fieldCards.some((target) => isValidGrowthTarget(card, target));
      const deploy = document.createElement("button");
      deploy.type = "button";
      deploy.textContent = isGrowth ? "成長" : "参戦";
      deploy.disabled = owner !== "player" || phase !== "main" || normalDeployUsed || (isGrowth && !hasGrowthTarget);
      deploy.addEventListener("click", () => {
        if (owner !== "player" || phase !== "main") {
          actionMessage.textContent = "参戦・成長はメインフェイズのみ行えます。";
          return;
        }
        if (normalDeployUsed) {
          actionMessage.textContent = "参戦・成長は1ターンに1回までです。";
          return;
        }
        pendingAction = isGrowth ? "growth" : "deploy";
        cardActionOverlay.hidden = true;
        playerFieldArea.classList.add("selecting-slot");
        playerFieldArea.querySelectorAll(".card-slot").forEach((slot, slotIndex) => {
          const valid = isGrowth
            ? isValidGrowthTarget(card, fieldCards[slotIndex])
            : !fieldCards[slotIndex];
          slot.classList.toggle("slot-target", valid);
          slot.querySelector(".game-card")?.classList.toggle("growth-target-glow", isGrowth && valid);
        });
        actionMessage.textContent = isGrowth
          ? "成長させる自分のキャラを選択してください。"
          : "参戦させる枠を選択してください。";
      });
      actionButtons.appendChild(deploy);
    }
    cardActionOverlay.classList.toggle("initial-mulligan-detail", initialMulliganMode);
    cardActionOverlay.hidden = false;
  }

  function renderBattleTargetHighlights() {
    playerFieldArea.querySelectorAll(".card-slot").forEach((slot, index) => {
      const step = battleFieldSelection?.steps[battleFieldSelection.stepIndex];
      const selected = step && (step.side === "player" || step.side === "both") &&
        (battleFieldSelection.selected[step.key] || []).some((item) => item.side === "player" && item.index === index);
      slot.classList.toggle("battle-target-selected", Boolean(selected));
    });
    opponentFieldArea.querySelectorAll(".card-slot").forEach((slot, index) => {
      const step = battleFieldSelection?.steps[battleFieldSelection.stepIndex];
      const selected = step && (step.side === "opponent" || step.side === "both") &&
        (battleFieldSelection.selected[step.key] || []).some((item) => item.side === "opponent" && item.index === index);
      slot.classList.toggle("battle-target-selected", Boolean(selected));
    });
  }

  // 共通のフィールド対象選択。sideはplayer / opponent / both、multipleで複数選択を指定する。
  function chooseBattleFieldTargets(steps) {
    const board = game.querySelector(".battle-board");
    const overlay = document.createElement("div");
    overlay.className = "battle-target-overlay";
    const title = document.createElement("p");
    title.className = "battle-target-prompt";
    const execute = document.createElement("button");
    execute.type = "button";
    execute.className = "battle-target-confirm";
    execute.textContent = "決定";
    overlay.append(title, execute);
    board.appendChild(overlay);

    return new Promise((resolve) => {
      battleFieldSelection = {
        steps: steps.map((step) => ({ multiple: false, ...step })),
        stepIndex: 0,
        selected: {}
      };
      const positionButton = (x, y) => {
        const boardRect = board.getBoundingClientRect();
        execute.style.left = (x - boardRect.left) + "px";
        execute.style.top = (y - boardRect.top) + "px";
      };
      const updatePrompt = () => {
        const step = battleFieldSelection.steps[battleFieldSelection.stepIndex];
        const selected = battleFieldSelection.selected[step.key] || [];
        title.textContent = step.prompt;
        title.classList.toggle("is-lower", step.side === "opponent");
        execute.hidden = selected.length < (step.minSelections ?? 1);
        const boardRect = board.getBoundingClientRect();
        if (!step.multiple && selected.length) {
          const chosenTarget = selected[0];
          const targetArea = chosenTarget.side === "opponent" ? opponentFieldArea : playerFieldArea;
          const targetSlot = targetArea.querySelectorAll(".card-slot")[chosenTarget.index];
          const targetCard = targetSlot?.querySelector(".game-card");
          const targetRect = targetCard?.getBoundingClientRect() || targetSlot?.getBoundingClientRect();
          if (targetRect) {
            positionButton(targetRect.left + targetRect.width / 2, targetRect.bottom + 30);
          }
        } else if (step.side === "opponent" || step.side === "both") {
          const enemyRect = opponentFieldArea.getBoundingClientRect();
          const playerRect = playerFieldArea.getBoundingClientRect();
          positionButton(enemyRect.left + enemyRect.width / 2, (enemyRect.bottom + playerRect.top) / 2);
        } else {
          const playerRect = playerFieldArea.getBoundingClientRect();
          positionButton(playerRect.left + playerRect.width / 2, playerRect.bottom + Math.max(28, (playerHandArea.getBoundingClientRect().top - playerRect.bottom) / 2));
        }
        renderBattleTargetHighlights();
      };
      const finish = (value) => {
        battleFieldSelection = null;
        renderBattleTargetHighlights();
        overlay.remove();
        board.removeEventListener("pointerdown", handleOutsideTap, true);
        resolve(value);
      };
      const handleOutsideTap = (event) => {
        if (!battleFieldSelection) return;
        const clickedCard = event.target.closest(".game-card");
        const clickedConfirm = event.target.closest(".battle-target-confirm");
        if (clickedCard || clickedConfirm) return;
        event.preventDefault();
        event.stopPropagation();
        if (battleFieldSelection.stepIndex > 0) {
          battleFieldSelection.stepIndex -= 1;
          updatePrompt();
        } else {
          finish(null);
        }
      };
      execute.addEventListener("click", (event) => {
        event.stopPropagation();
        const step = battleFieldSelection.steps[battleFieldSelection.stepIndex];
        const selected = battleFieldSelection.selected[step.key] || [];
        if (selected.length < (step.minSelections ?? 1)) return;
        if (battleFieldSelection.stepIndex < battleFieldSelection.steps.length - 1) {
          battleFieldSelection.stepIndex += 1;
          updatePrompt();
        } else {
          const result = {};
          for (const [key, items] of Object.entries(battleFieldSelection.selected)) {
            const step = battleFieldSelection.steps.find((item) => item.key === key);
            result[key] = items.map((item) => step?.includeSide ? { side: item.side, index: item.index } : item.index);
          }
          finish(result);
        }
      });
      board.addEventListener("pointerdown", handleOutsideTap, true);
      battleFieldSelection.updatePrompt = updatePrompt;
      updatePrompt();
    });
  }

  function chooseCuteSacrificeTargets() {
    const beasts = fieldCards.some((entry) => {
      const card = entry && characterCardData[entry.id];
      return entry && card?.groups?.includes("魔獣");
    });
    if (!beasts || !opponentFieldCards.some(Boolean)) {
      window.alert(!beasts ? "リタイアさせる【魔獣】のキャラがいません。" : "ダメージを与える敵がいません。");
      return Promise.resolve(null);
    }
    return chooseBattleFieldTargets([
      {
        key: "beasts",
        side: "player",
        multiple: true,
        prompt: "リタイアさせる【魔獣】のキャラを選択してください。",
        filter: (side, index, entry) => {
          const card = entry && characterCardData[entry.id];
          return Boolean(entry && card?.groups?.includes("魔獣"));
        }
      },
      {
        key: "enemy",
        side: "opponent",
        multiple: false,
        prompt: "対象の敵を選択してください。"
      }
    ]).then((choice) => choice ? { beasts: choice.beasts || [], enemy: choice.enemy?.[0] ?? null } : null);
  }

  async function activateMeltMagicFlightEffect(fieldIndex, effect) {
    const sourceEntry = fieldCards[fieldIndex];
    const sourceCard = sourceEntry && characterCardData[sourceEntry.id];
    if (!sourceEntry || !sourceCard || owner !== "player" || phase !== "main" || !canPayResourceCost(sourceEntry, sourceCard, effect.cost)) return;
    const effectIndex = (sourceCard.effects || []).indexOf(effect);
    if (effectIndex < 0 || sourceEntry.effectUseTurns?.[effectIndex] === turn) return;

    sourceEntry.effectUseTurns = sourceEntry.effectUseTurns || {};
    sourceEntry.effectUseTurns[effectIndex] = turn;
    const sourceElement = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex];
    await activateManualEffect(effect, sourceElement, "player", async () => {
      if (!await consumeResourceCost(sourceEntry, sourceCard, sourceElement, effect.cost)) return;
      sourceEntry.extraAttacksTurn = turn;
      renderBattleCards();
    });
  }

  async function activateTomahawkEffect(fieldIndex, effect) {
    const sourceEntry = fieldCards[fieldIndex];
    const sourceCard = sourceEntry && characterCardData[sourceEntry.id];
    if (!sourceEntry || !sourceCard || owner !== "player" || phase !== "main" || !canPayResourceCost(sourceEntry, sourceCard, effect.cost)) return;
    const effectIndex = (sourceCard.effects || []).indexOf(effect);
    if (effectIndex < 0 || sourceEntry.effectUseTurns?.[effectIndex] === turn) return;

    sourceEntry.effectUseTurns = sourceEntry.effectUseTurns || {};
    sourceEntry.effectUseTurns[effectIndex] = turn;
    const sourceElement = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex];
    await activateManualEffect(effect, sourceElement, "player", async () => {
      if (!await consumeResourceCost(sourceEntry, sourceCard, sourceElement, effect.cost)) return;
      sourceEntry.tomahawkAllEnemiesTurn = turn;
      sourceEntry.tomahawkAttackedTargets = [];
      sourceEntry.tomahawkAttackResolving = false;
      renderBattleCards();
    });
  }

  async function activateMeltUltimateEffect(fieldIndex, effect) {
    const sourceEntry = fieldCards[fieldIndex];
    const sourceCard = sourceEntry && characterCardData[sourceEntry.id];
    if (!sourceEntry || !sourceCard || owner !== "player" || phase !== "main") return;
    if (!canPayResourceCost(sourceEntry, sourceCard, effect.cost)) return;

    const availableEnemies = opponentFieldCards.filter(Boolean).length;
    if (availableEnemies < 1) {
      window.alert("対象にできる敵がいません。");
      return;
    }

    const sourceElement = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex];
    actionButtons.querySelectorAll("button").forEach((button) => button.disabled = true);

    const choice = await chooseBattleFieldTargets([{
      key: "enemies",
      side: "opponent",
      multiple: true,
      minSelections: 1,
      maxSelections: 3,
      prompt: "リタイアさせる敵を3体まで選択してください。"
    }]);

    if (!choice || !choice.enemies?.length || fieldCards[fieldIndex] !== sourceEntry) {
      actionButtons.querySelectorAll("button").forEach((button) => button.disabled = false);
      return;
    }

    const targets = choice.enemies.map((index) => ({ index, entry: opponentFieldCards[index] }));
    if (targets.some((target) => !target.entry)) {
      actionButtons.querySelectorAll("button").forEach((button) => button.disabled = false);
      renderBattleCards();
      return;
    }

    sourceEntry.effectUseTurns = sourceEntry.effectUseTurns || {};
    const effectIndex = (sourceCard.effects || []).indexOf(effect);
    if (effectIndex >= 0) sourceEntry.effectUseTurns[effectIndex] = turn;

    await activateManualEffect(effect, sourceElement, "player", async () => {
      await consumeResourceCost(sourceEntry, sourceCard, sourceElement, effect.cost);
      for (const target of targets) {
        if (opponentFieldCards[target.index] !== target.entry) continue;
        opponentFieldCards[target.index] = null;
        sendCardToGraveyard("opponent", "retire", target.entry);
      }
      updateRetireCounts();
      renderBattleCards();
    });

    actionButtons.querySelectorAll("button").forEach((button) => button.disabled = false);
  }

  async function activateFushioEffect(fieldIndex, effect) {
    const sourceEntry = fieldCards[fieldIndex];
    const sourceCard = sourceEntry && characterCardData[sourceEntry.id];
    if (!sourceEntry || !sourceCard || owner !== "player" || phase !== "main") return;
    const magicCost = Number(effect.cost?.magic || 0);
    const heavenCost = Number(effect.cost?.heaven || 0);
    if (!canPayResourceCost(sourceEntry, sourceCard, effect.cost)) return;
    if (!opponentFieldCards.some(Boolean)) {
      window.alert("ダメージを与える敵がいません。");
      return;
    }
    const sourceElement = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex];
    actionButtons.querySelectorAll("button").forEach((button) => button.disabled = true);

    // 先に対象を選択し、決定後に効果名を表示する。
    const choice = await chooseBattleFieldTargets([{
      key: "enemy",
      side: "opponent",
      prompt: "ダメージを与える敵を選択してください。"
    }]);
    if (!choice || fieldCards[fieldIndex] !== sourceEntry) {
      actionButtons.querySelectorAll("button").forEach((button) => button.disabled = false);
      return;
    }

    sourceEntry.effectUseTurns = sourceEntry.effectUseTurns || {};
    const effectIndex = (sourceCard.effects || []).indexOf(effect);
    if (effectIndex >= 0) sourceEntry.effectUseTurns[effectIndex] = turn;

    await activateOptionalEffect(effect, sourceElement, "player", async () => {
      const targetIndex = choice.enemy?.[0];
      const target = opponentFieldCards[targetIndex];
      if (!target) { renderBattleCards(); return; }
      const targetCard = characterCardData[target.id] || {};
      const targetSlot = opponentFieldArea.querySelectorAll(".card-slot")[targetIndex];

      // 1つ目の消費演出と同時にダメージを発生させ、2つ目の消費演出だけ少し遅らせる。
      if (magicCost) await consumeResourceCost(sourceEntry, sourceCard, sourceElement, { magic: magicCost });
      target.currentHealth = Math.max(0, (target.currentHealth ?? targetCard.health ?? 0) - 2);
      showDamageNumber(targetSlot, 2);
      const damageFlash = playDamageFlash(targetSlot);

      if (heavenCost) {
        if (magicCost) await waitForDrawMotion(300);
        await consumeResourceCost(sourceEntry, sourceCard, sourceElement, { heaven: heavenCost });
      }
      await damageFlash;
      if (target.currentHealth <= 0 && opponentFieldCards[targetIndex] === target) {
        opponentFieldCards[targetIndex] = null;
        sendCardToGraveyard("opponent", "retire", target);
      }
      updateRetireCounts();
      renderBattleCards();
    }, true);
    actionButtons.querySelectorAll("button").forEach((button) => button.disabled = false);
  }

  async function activateCuteSacrificeEffect(fieldIndex, effect) {
    const sourceEntry = fieldCards[fieldIndex];
    const sourceCard = sourceEntry && characterCardData[sourceEntry.id];
    if (!sourceEntry || !sourceCard || owner !== "player" || phase !== "main") return;
    const cost = Number(effect.cost?.magic || 0);
    if (!canPayResourceCost(sourceEntry, sourceCard, effect.cost)) return;
    const sourceElement = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex];
    actionButtons.querySelectorAll("button").forEach((button) => button.disabled = true);

    // 使用直後に対象選択。両方の決定後にはじめて効果名を表示する。
    const choice = await chooseCuteSacrificeTargets();
    if (!choice || fieldCards[fieldIndex] !== sourceEntry) {
      actionButtons.querySelectorAll("button").forEach((button) => button.disabled = false);
      return;
    }
    // 対象選択が確定した時点で、このターンの使用済みにする。
    sourceEntry.effectUseTurns = sourceEntry.effectUseTurns || {};
    const effectIndex = (sourceCard.effects || []).indexOf(effect);
    if (effectIndex >= 0) sourceEntry.effectUseTurns[effectIndex] = turn;
    await activateOptionalEffect(effect, sourceElement, "player", async () => {
      const target = opponentFieldCards[choice.enemy];
      if (!target) { renderBattleCards(); return; }
      if (cost) {
        await consumeResourceCost(sourceEntry, sourceCard, sourceElement, effect.cost);
        // 魔力消費の表示が終わってから、リタイア処理へ進む。
        await waitForDrawMotion(950);
      }

      for (const beastIndex of choice.beasts) {
        const beast = fieldCards[beastIndex];
        if (!beast) continue;
        fieldCards[beastIndex] = null;
        sendCardToGraveyard("player", "retire", beast);
      }
      // 自キャラのリタイア表示を先に反映してから、敵へのダメージ演出を行う。
      renderBattleCards();
      const targetCard = characterCardData[target.id] || {};
      const targetSlot = opponentFieldArea.querySelectorAll(".card-slot")[choice.enemy];
      const damage = choice.beasts.length;
      target.currentHealth = Math.max(0, (target.currentHealth ?? targetCard.health ?? 0) - damage);
      showDamageNumber(targetSlot, damage);
      await playDamageFlash(targetSlot);
      if (target.currentHealth <= 0 && opponentFieldCards[choice.enemy] === target) {
        opponentFieldCards[choice.enemy] = null;
        sendCardToGraveyard("opponent", "retire", target);
      }
      updateRetireCounts();
      renderBattleCards();
    }, true);
    actionButtons.querySelectorAll("button").forEach((button) => button.disabled = false);
  }

  async function activateOptionalEffect(effect, sourceElement, side, resolveEffect, autoActivate = false, requiresConfirmation = true) {
    const board = game.querySelector(".battle-board");
    let activate = autoActivate || !requiresConfirmation;
    if (!autoActivate && requiresConfirmation) {
      const prompt = document.createElement("div");
      prompt.className = "battle-confirm-overlay effect-confirm-overlay";
      prompt.innerHTML = '<div class="battle-confirm-panel"><p></p><div><button type="button" class="confirm-yes">はい</button><button type="button" class="confirm-no">いいえ</button></div></div>';
      prompt.querySelector("p").textContent = "「" + effect.name + "」を発動しますか？";
      board.appendChild(prompt);
      prompt.addEventListener("click", (event) => event.stopPropagation());
      prompt.addEventListener("pointerdown", (event) => event.stopPropagation());
      activate = await new Promise((resolve) => {
        prompt.querySelector(".confirm-yes").addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          resolve(true);
        });
        prompt.querySelector(".confirm-no").addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          resolve(false);
        });
      });
      prompt.remove();
    }
    if (!activate) return false;

    const sourceCard = sourceElement?.matches(".game-card") ? sourceElement : sourceElement?.querySelector(".game-card");
    const glowClass = side === "opponent" ? "effect-glow-opponent" : "effect-glow-player";
    const alreadyGlowing = sourceCard?.classList.contains(glowClass) || false;
    sourceCard?.classList.add(glowClass);
    const cutin = document.createElement("div");
    cutin.className = "effect-activation-cutin " + (side === "opponent" ? "opponent" : "player");
    cutin.textContent = effect.name;
    board.appendChild(cutin);
    try {
      // 効果名の表示・退場が完了してから、効果処理を開始する。
      await new Promise((resolve) => window.setTimeout(resolve, 350));
      cutin.classList.add("is-exiting");
      await new Promise((resolve) => {
        cutin.addEventListener("animationend", resolve, { once: true });
        window.setTimeout(resolve, 250);
      });
      cutin.remove();
      await resolveEffect();
      await waitForDrawMotion(350);
    } finally {
      cutin.remove();
      if (!alreadyGlowing) sourceCard?.classList.remove(glowClass);
    }
    return true;
  }

  async function activateManualEffect(effect, sourceElement, side, resolveEffect) {
    // 起動効果は確認を挟まず、効果名表示の退場後に処理を行う。
    return activateOptionalEffect(effect, sourceElement, side, resolveEffect, false, false);
  }

  function showBattleNotice(message) {
    const board = game.querySelector(".battle-board");
    const notice = document.createElement("div");
    notice.className = "battle-confirm-overlay";
    notice.innerHTML = '<div class="battle-confirm-panel"><p></p><div><button type="button" class="confirm-yes">閉じる</button></div></div>';
    notice.querySelector("p").textContent = message;
    board.appendChild(notice);
    notice.addEventListener("click", (event) => event.stopPropagation());
    notice.addEventListener("pointerdown", (event) => event.stopPropagation());
    return new Promise((resolve) => {
      notice.querySelector(".confirm-yes").addEventListener("click", () => {
        notice.remove();
        resolve();
      }, { once: true });
    });
  }

  async function activateHealingEffect(fieldIndex, effect, effectIndex) {
    const sourceEntry = fieldCards[fieldIndex];
    const sourceCard = characterCardData[sourceEntry?.id] || {};
    const sourceSlot = playerFieldArea.querySelectorAll(".card-slot")[fieldIndex];
    if (!sourceEntry || !sourceCard || !canPayResourceCost(sourceEntry, sourceCard, effect.cost)) return;

    let targetIndex = fieldIndex;
    if (effect.effectId === "recoverAllyHealth") {
      const hasTarget = fieldCards.some((entry) => {
        if (!entry || (effect.excludeSource && entry === sourceEntry)) return false;
        const card = characterCardData[entry.id] || {};
        return !effect.healGroup || (card.groups || []).includes(effect.healGroup);
      });
      if (!hasTarget) {
        await showBattleNotice("回復対象となる自キャラがいません。");
        return;
      }
      const choice = await chooseBattleFieldTargets([{
        key: "target",
        side: "player",
        prompt: "体力を回復する自キャラを選択してください。",
        filter: (side, index, entry) => {
          if (!entry || (effect.excludeSource && entry === sourceEntry)) return false;
          const card = characterCardData[entry.id] || {};
          return !effect.healGroup || (card.groups || []).includes(effect.healGroup);
        }
      }]);
      if (!choice || fieldCards[fieldIndex] !== sourceEntry) return;
      targetIndex = choice.target[0];
    }

    sourceEntry.effectUseTurns = sourceEntry.effectUseTurns || {};
    sourceEntry.effectUseTurns[effectIndex] = turn;
    await activateManualEffect(effect, sourceSlot, "player", async () => {
      if (effect.cost && Object.values(effect.cost).some((value) => Number(value) > 0)) {
        if (!await consumeResourceCost(sourceEntry, sourceCard, sourceSlot, effect.cost)) return;
      }
      const targetEntry = fieldCards[targetIndex];
      if (!targetEntry) return;
      const targetCard = characterCardData[targetEntry.id] || {};
      const targetSlot = playerFieldArea.querySelectorAll(".card-slot")[targetIndex];
      const current = Number(targetEntry.currentHealth ?? targetCard.health ?? 0);
      const amount = effect.healFull ? Math.max(0, Number(targetCard.health || 0) - current) : Number(effect.healAmount || 0);
      applyHealthChange(targetEntry, targetCard, targetSlot?.querySelector('.game-card'), amount);
      renderBattleCards();
    });
  }

  async function resolveEntryEffects(entry, card, side = "player", slotIndex = -1) {
    if (!entry || !card || !Array.isArray(card.effects)) return;
    const fieldArea = side === "opponent" ? opponentFieldArea : playerFieldArea;
    const sourceElement = slotIndex >= 0 ? fieldArea.querySelectorAll(".card-slot")[slotIndex] : null;
    for (const effect of card.effects) {
      if (effect.condition !== "参戦時") continue;
      if (effect.effectId === "drawOneOnEntry") {
        await activateOptionalEffect(effect, sourceElement, side, async () => {
          await drawPlayerCards(1);
        });
        continue;
      }
      const config = getDeckSearchConfig(effect);
      if (config && side === "player" && slotIndex >= 0) {
        if (!canPayResourceCost(entry, card, effect.cost)) continue;
        await activateOptionalEffect(effect, sourceElement, side, async () => {
          if (effect.cost && Object.values(effect.cost).some((value) => Number(value) > 0)) {
            if (!await consumeResourceCost(entry, card, sourceElement, effect.cost)) return;
          }
          showDeckSearchChoices(slotIndex, effect, config);
        });
      }
    }
  }

  function isValidGrowthTarget(growthCard, targetEntry) {
    if (!growthCard?.growthCondition || !targetEntry?.id) return false;
    const condition = growthCard.growthCondition;
    const targetNames = [...condition.matchAll(/《([^》]+)》/g)].map((match) => match[1]);
    const requiredTargetName = targetNames[targetNames.length - 1];
    const targetCard = characterCardData[targetEntry.id];
    if (!targetCard || (requiredTargetName && targetCard.name !== requiredTargetName)) return false;

    const requiredAlly = condition.match(/自キャラに『([^』]+)』がいる時/);
    if (requiredAlly && !fieldCards.some((entry) => entry && entry !== targetEntry &&
      characterCardData[entry.id]?.name === requiredAlly[1])) return false;

    const limit = condition.match(/(体力|魔力|天力|冥力|想像力)(\d+)以下/);
    if (limit) {
      const value = Number(limit[2]);
      const resourceKey = { 魔力: "magic", 天力: "heaven", 冥力: "nether", 想像力: "imagination" }[limit[1]];
      const currentValue = limit[1] === "体力"
        ? Number(targetEntry.currentHealth ?? targetCard.health ?? 0)
        : Number(targetEntry.resources?.[resourceKey] ?? targetCard.resources?.[resourceKey] ?? 0);
      if (currentValue > value) return false;
    }
    return Boolean(requiredTargetName);
  }

  async function growHandCard(handIndex, slotIndex) {
    const entry = handCards[handIndex];
    const growthCard = entry && characterCardData[entry.id];
    const target = fieldCards[slotIndex];
    if (!entry || !growthCard || !isValidGrowthTarget(growthCard, target) ||
        owner !== "player" || phase !== "main" || normalDeployUsed) return false;

    const previousCard = characterCardData[target.id] || {};
    const sourceRect = playerHandArea.querySelector(`.battle-hand-card[data-hand-index="${handIndex}"]`)?.getBoundingClientRect();
    const previousMaxHealth = Number(previousCard.health ?? target.currentHealth ?? 0);
    const previousCurrentHealth = Number(target.currentHealth ?? previousMaxHealth);
    const damageTaken = Math.max(0, previousMaxHealth - previousCurrentHealth);
    const nextResources = {};
    for (const key of Object.keys(growthCard.resources || {})) {
      const previousStarting = Number(previousCard.resources?.[key] ?? 0);
      const previousRemaining = Number(target.resources?.[key] ?? previousStarting);
      const spent = Math.max(0, previousStarting - previousRemaining);
      nextResources[key] = Math.max(0, Number(growthCard.resources[key] ?? 0) - spent);
    }

    fieldCards[slotIndex] = {
      ...target,
      id: entry.id,
      currentHealth: Math.max(0, Number(growthCard.health ?? 0) - damageTaken),
      resources: nextResources,
      growthStack: [...(target.growthStack || []), target.id]
    };
    handCards.splice(handIndex, 1);
    normalDeployUsed = true;
    closeBattleCardActions();
    renderBattleCards();
    const destination = playerFieldArea.querySelectorAll(".card-slot")[slotIndex];
    await animateCardTransfer(sourceRect, destination?.getBoundingClientRect(), growthCard.name, { slam: true });
    await resolveEntryEffects(fieldCards[slotIndex], growthCard, "player", slotIndex);
    return true;
  }

  async function deployHandCard(handIndex, slotIndex) {
    const entry = handCards[handIndex];
    if (!entry || fieldCards[slotIndex] || owner !== "player" || phase !== "main" || normalDeployUsed) return false;
    const card = characterCardData[entry.id] || skillCardData[entry.id];
    if (!card || card.type === "skill") return false;
    const sourceRect = playerHandArea.querySelector(`.battle-hand-card[data-hand-index="${handIndex}"]`)?.getBoundingClientRect();
    fieldCards[slotIndex] = { ...entry, currentHealth: entry.currentHealth ?? card.health };
    handCards.splice(handIndex, 1);
    normalDeployUsed = true;
    closeBattleCardActions();
    renderBattleCards();
    const destination = playerFieldArea.querySelectorAll(".card-slot")[slotIndex];
    await animateCardTransfer(sourceRect, destination?.getBoundingClientRect(), card.name, { slam: true });
    await resolveEntryEffects(fieldCards[slotIndex], card, "player", slotIndex);
    return true;
  }

  playerFieldArea.addEventListener("click", (event) => {
    const slot = event.target.closest(".card-slot");
    if (!slot || !playerFieldArea.contains(slot)) return;
    const slotIndex = [...playerFieldArea.querySelectorAll(".card-slot")].indexOf(slot);
    if (slotIndex < 0) return;
    if ((pendingAction === "deploy" || pendingAction === "growth") && selectedHandIndex !== null) {
      const handIndex = selectedHandIndex;
      const action = pendingAction;
      const operation = action === "growth"
        ? growHandCard(handIndex, slotIndex)
        : deployHandCard(handIndex, slotIndex);
      operation.then((completed) => {
        if (!completed) {
          actionMessage.textContent = action === "growth"
            ? "そのキャラは成長条件を満たしていません。"
            : "その枠には参戦できません。";
          cardActionOverlay.hidden = false;
        }
      });
      return;
    }
    if (fieldCards[slotIndex]) showFieldCardActions(slotIndex);
  });
  playerFieldArea.querySelectorAll(".card-slot").forEach((slot, slotIndex) => {
    slot.addEventListener("dragover", (event) => {
      if (fieldCards[slotIndex] || !playerFieldArea.classList.contains("drop-ready")) return;
      event.preventDefault();
      slot.classList.add("slot-target");
    });
    slot.addEventListener("dragleave", () => slot.classList.remove("slot-target"));
    slot.addEventListener("drop", (event) => {
      event.preventDefault();
      const index = Number(event.dataTransfer.getData("text/plain"));
      deployHandCard(index, slotIndex);
    });
  });
  cardActionOverlay.querySelector(".battle-card-action-close").addEventListener("click", closeBattleCardActions);
  cardActionOverlay.addEventListener("click", (event) => {
    if (event.target === cardActionOverlay && !cardActionOverlay.classList.contains("murefa-effect-active")) closeBattleCardActions();
  });
  renderBattleCards();
  renderDeckCounts();

  const overlay = game.querySelector(".card-detail-overlay");
  overlay.innerHTML = `
    <div class="card-detail-panel base-deck-detail-panel battle-base-detail-panel" role="dialog" aria-modal="true">
      <button type="button" class="card-detail-close">閉じる ×</button>
      <div class="card-detail-layout">
        <div class="card-detail-art-placeholder" aria-hidden="true"></div>
        <div class="card-detail-text">
          <div class="detail-card-type">BASE</div>
          <h2 class="detail-card-name"></h2>
          <div class="detail-field"><strong>耐久値</strong><span class="base-detail-durability"></span></div>
          <div class="base-detail-effects"></div>
        </div>
      </div>
    </div>
  `;
  const closeButton = overlay.querySelector(".card-detail-close");

  function showBaseDetails(owner) {
    const card = owner === "player" ? playerCard : opponentCard;
    const name = overlay.querySelector(".detail-card-name");
    const durability = overlay.querySelector(".base-detail-durability");
    const effects = overlay.querySelector(".base-detail-effects");
    name.textContent = card.name;
    durability.textContent = "●".repeat(card.durability || 0);
    effects.innerHTML = "";
    (card.effects || []).forEach((effect) => {
      const section = document.createElement("section");
      section.className = "detail-effect";
      const effectName = document.createElement("strong");
      const conditionLabel = document.createElement("div");
      conditionLabel.className = "detail-field";
      conditionLabel.innerHTML = "<strong>条件</strong>";
      const condition = document.createElement("span");
      const descriptionLabel = document.createElement("div");
      descriptionLabel.className = "detail-field";
      descriptionLabel.innerHTML = "<strong>効果</strong>";
      const description = document.createElement("span");
      effectName.textContent = effect.name || "効果";
      condition.textContent = effect.condition || "なし";
      description.textContent = effect.description || "";
      conditionLabel.appendChild(condition);
      descriptionLabel.appendChild(description);
      section.append(effectName, conditionLabel, descriptionLabel);
      effects.appendChild(section);
    });
    overlay.hidden = false;
  }

  game.addEventListener("click", (event) => {
    const base = event.target.closest(".base-zone");
    const card = event.target.closest(".hand-card, .game-card");
    if (base) {
      showBaseDetails(base.dataset.owner);
    } else if (card) {
      const handCard = card.closest(".battle-hand-card");
      const fieldCard = card.closest(".game-card");
      if (handCard) showBattleCardActions(Number(handCard.dataset.handIndex));
    }
  });

  closeButton.addEventListener("click", () => {
    overlay.hidden = true;
  });
  const turnIndicator = game.querySelector(".turn-indicator");
  const turnNumber = game.querySelector(".turn-number");
  const phaseItems = [...game.querySelectorAll(".phase-item")];
  const progressButton = game.querySelector(".battle-progress");
  function renderTurn() {
    turnIndicator.dataset.turn = owner;
    turnNumber.textContent = "TURN " + turn;
    phaseItems.forEach((item) => {
      const key = item.dataset.phase;
      item.classList.toggle("active", key === phase);
      item.classList.toggle("completed", completed.includes(key));
    });
    progressButton.disabled = owner !== "player";
    renderBattleCards();
  }

  function closeConfirm() {
    if (confirmOverlay) confirmOverlay.remove();
    confirmOverlay = null;
  }

  function askProgress(message, action) {
    closeConfirm();
    confirmOverlay = document.createElement("div");
    confirmOverlay.className = "battle-confirm-overlay";
    confirmOverlay.innerHTML = '<div class="battle-confirm-panel"><p></p><div><button type="button" class="confirm-yes">はい</button><button type="button" class="confirm-no">いいえ</button></div></div>';
    confirmOverlay.querySelector("p").textContent = message;
    confirmOverlay.querySelector(".confirm-yes").addEventListener("pointerup", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      closeConfirm();
      action();
    });
    confirmOverlay.querySelector(".confirm-no").addEventListener("pointerup", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      closeConfirm();
    });
    confirmOverlay.addEventListener("click", (event) => {
      if (event.target === confirmOverlay) closeConfirm();
    });
    game.querySelector(".battle-board").appendChild(confirmOverlay);
  }

  function showBaseReveal() {
    const board = game.querySelector(".battle-board");
    const reveal = document.createElement("div");
    reveal.className = "base-reveal-overlay";
    const makeBase = (card, side) => {
      const panel = document.createElement("div");
      panel.className = "base-reveal-card " + side;
      const header = document.createElement("div");
      header.className = "base-reveal-header";
      const type = document.createElement("span");
      type.className = "base-reveal-type";
      type.textContent = "BASE";
      const title = document.createElement("strong");
      title.textContent = card.name;
      header.append(type, title);
      const art = document.createElement("div");
      art.className = "base-reveal-art";
      const footer = document.createElement("div");
      footer.className = "base-reveal-footer";
      const durability = document.createElement("span");
      durability.textContent = "耐久値 " + "●".repeat(card.durability || 0);
      footer.append(durability);
      const effects = document.createElement("div");
      effects.className = "base-reveal-effects";
      (card.effects || []).forEach((effect) => {
        const item = document.createElement("div");
        item.className = "base-reveal-effect";
        const name = document.createElement("strong");
        name.textContent = effect.name || "効果";
        const condition = document.createElement("span");
        condition.textContent = "条件：" + (effect.condition || "なし");
        const description = document.createElement("span");
        description.textContent = "効果：" + (effect.description || "");
        item.append(name, condition, description);
        effects.appendChild(item);
      });
      panel.append(header, art, footer, effects);
      return panel;
    };
    const cards = document.createElement("div");
    cards.className = "base-reveal-cards";
    const makeRow = (card, side, name) => {
      const row = document.createElement("div");
      row.className = "base-reveal-row " + side;
      const playerName = document.createElement("strong");
      playerName.className = "base-reveal-player-name";
      playerName.textContent = name;
      row.append(playerName, makeBase(card, side));
      return row;
    };
    cards.append(
      makeRow(opponentCard, "opponent", "CPU"),
      makeRow(playerCard, "player", getPlayerProfile().playerName)
    );
    cards.classList.add("base-reveal-entering");
    reveal.append(cards);
    board.appendChild(reveal);
    window.setTimeout(() => cards.classList.add("base-reveal-names-visible"), 760);
    window.setTimeout(() => {
      const artBackground = (card, side) => {
        const area = side === "player" ? playerFieldArea : opponentFieldArea;
        area.classList.add("base-art-background");
        area.dataset.baseName = card.name;
        area.style.setProperty("--base-art-tint", side === "player" ? "#245b3c" : "#263d56");
      };
      artBackground(playerCard, "player");
      artBackground(opponentCard, "opponent");
      reveal.classList.add("base-reveal-dismiss");
      window.setTimeout(async () => {
        reveal.remove();
        await addCardsToHand(battleDeck.splice(0, 5));
        showInitialMulligan();
      }, 420);
    }, 4000);
  }

  function showGameStart() {
    if (cutin) cutin.remove();
    cutin = document.createElement("div");
    cutin.className = "turn-change-cutin " + (owner === "opponent" ? "opponent-turn-cutin" : "player-turn-cutin");
    cutin.innerHTML = "<span>GAME START</span>";
    game.querySelector(".battle-board").appendChild(cutin);
    window.setTimeout(() => {
      if (cutin) cutin.remove();
      cutin = null;
    }, 1100);
  }

  function showTurnChange(nextOwner, nextTurn) {
    if (cutin) cutin.remove();
    cutin = document.createElement("div");
    cutin.className = "turn-change-cutin " + (nextOwner === "opponent" ? "opponent-turn-cutin" : "player-turn-cutin");
    cutin.innerHTML = "<span>TURN CHANGE</span>";
    game.querySelector(".battle-board").appendChild(cutin);
    window.setTimeout(() => {
      if (cutin) cutin.remove();
      cutin = null;
      owner = nextOwner;
      turn = nextTurn;
      completed = [];
      phase = "main";
      renderTurn();
    }, 1100);
  }

  function beginPlayerTurn() {
    owner = "player";
    fieldCards.forEach((entry) => { if (entry) { entry.attackUsed = false; entry.attacksUsedThisTurn = 0; delete entry.extraAttacksTurn; delete entry.currentAttack; delete entry.currentDefense; } });
    normalDeployUsed = false;
    phase = "draw";
    completed = [];
    renderTurn();
    showDrawChoice();
  }

  function beginCpuTurn() {
    owner = "opponent";
    opponentFieldCards.forEach((entry) => { if (entry) entry.attackUsed = false; });
    phase = "draw";
    completed = [];
    if (opponentDeckCount > 0) {
      opponentDeckCount--;
      opponentHandCount++;
      renderDeckCounts();
    }
    renderTurn();
    window.setTimeout(() => {
      completed = ["draw"];
      phase = "main";
      renderTurn();
      window.setTimeout(() => {
        completed = ["draw", "main"];
        phase = "battle";
        renderTurn();
        window.setTimeout(async () => {
          await runCpuBattle();
          if (gameEnded) return;
          opponentFieldCards.forEach((entry) => { if (entry) { delete entry.currentAttack; delete entry.currentDefense; } });
          renderBattleCards();
          showTurnChange("player", turn + 1);
          window.setTimeout(beginPlayerTurn, 1150);
        }, 650);
      }, 650);
    }, 650);
  }

  progressButton.addEventListener("pointerup", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    if (gameEnded || owner !== "player") return;
    if (turn === 1 && phase === "main") {
      askProgress("ターンを終了しますか？", () => {
        completed = ["draw", "main"];
        renderTurn();
        showTurnChange("opponent", turn + 1);
        window.setTimeout(beginCpuTurn, 1150);
      });
    } else if (phase === "main") {
      askProgress("メインフェイズを終わりバトルフェイズに移行しますか？", () => {
        completed = ["draw", "main"];
        phase = "battle";
        renderTurn();
      });
    } else if (phase === "battle") {
      askProgress("ターンを終了しますか？", () => {
        completed = ["draw", "main", "battle"];
        renderTurn();
        fieldCards.forEach((entry) => { if (entry) { delete entry.currentAttack; delete entry.currentDefense; } });
        renderBattleCards();
        showTurnChange("opponent", turn + 1);
        window.setTimeout(beginCpuTurn, 1150);
      });
    }
  });

  renderTurn();
  showBaseReveal();


  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.hidden = true;
  });
}

startButton.addEventListener("click", () => {
  showHomeScreen();
});
