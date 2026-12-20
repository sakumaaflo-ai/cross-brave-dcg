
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
      condition: "なし",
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
      description: "デッキ・リタイアから『召喚』1枚を手札に加える。"
    }]
  },
  nouzNome: {
    type: "character",
    name: "ノウズ・ノーム",
    groups: ["エルフ族", "魔導士(刻銘)", "教師", "魔導士協会"],
    health: 5,
    attack: 1100,
    defense: 700,
    resources: { magic: 11 },
    effects: [{
      name: "千年の魔導士",
      condition: "なし",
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
        description: "デッキから【魔法生物】のキャラ1体を手札に加える。"
      },
      {
        name: "再生能力",
        condition: "なし",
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
      condition: "なし",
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
      condition: "なし",
      cost: { magic: 1 },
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
      condition: "なし",
      cost: { magic: 1 },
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
        condition: "なし",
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
      condition: "なし",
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
  }
};

// デッキはカードIDの配列で管理する。同名カードは最大3枚。
const DECK_SIZE = 40;
const MAX_COPIES_PER_CARD = 3;

function buildDeck(cardIds) {
  if (cardIds.length !== DECK_SIZE) {
    throw new Error("メインデッキは40枚にする必要があります。");
  }

  const counts = {};
  cardIds.forEach((id) => {
    if (!characterCardData[id]) {
      throw new Error("未登録のカードIDです：" + id);
    }
    counts[id] = (counts[id] || 0) + 1;
    if (counts[id] > MAX_COPIES_PER_CARD) {
      throw new Error("同名カードは最大3枚までです：" + characterCardData[id].name);
    }
  });

  return [...cardIds];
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
  worldAllianceHQ: {
    type: "base",
    name: "世界連盟本部",
    durability: 5,
    effects: [
      {
        name: "招集命令",
        condition: "なし",
        description: "【世界連盟／魔導士協会】のキャラクター1体をデッキから手札に加える。"
      }
    ]
  }
};

startButton.addEventListener("click", () => {
  const game = document.getElementById("game");
  game.innerHTML = `
    <div class="battle-board">
      <div class="side-panel side-left">
        <div class="side-zone opponent-left-zone">
          <div class="opponent-deck">デッキ</div>
          <div class="opponent-retire">リタイア</div>
        </div>
        <div class="side-zone player-left-zone">
          <div class="player-nether">冥府</div>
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
            <span class="turn-arrow turn-opponent">△</span>
            <div class="turn-number">TURN 1</div>
            <div class="turn-phase">メインフェイズ</div>
            <span class="turn-arrow turn-player">▼</span>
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
          <div class="opponent-nether">冥府</div>
        </div>
        <div class="side-zone player-right-zone">
          <div class="player-retire">リタイア</div>
          <div class="player-deck">デッキ</div>
        </div>
      </div>

      <button class="battle-menu" aria-label="メニュー">≡</button>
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

  const playerBase = game.querySelector(".player-base");
  const playerCard = baseCardData.worldAllianceHQ;
  playerBase.querySelector(".base-name").textContent = playerCard.name;
  playerBase.querySelector(".base-durability").textContent =
    "●".repeat(playerCard.durability);

  const overlay = game.querySelector(".card-detail-overlay");
  const closeButton = game.querySelector(".card-detail-close");
  const detailTitle = game.querySelector(".base-card-title");
  const detailDurability = game.querySelector(".base-card-durability");
  const effectList = game.querySelector(".base-effect-list");
  const statusMessage = game.querySelector(".base-status-message");
  const activateButton = game.querySelector(".base-activate");
  let selectedEffectIndex = 0;

  function showBaseDetails(owner) {
    const isPlayer = owner === "player";
    const card = isPlayer ? playerCard : null;

    if (!card) {
      detailTitle.textContent = "相手のベース";
      detailDurability.textContent = "耐久値：—";
      effectList.innerHTML = '<p class="base-effect-empty">カード情報未設定</p>';
      statusMessage.textContent = "相手のベースカード情報は未設定です。";
      activateButton.hidden = true;
    } else {
      detailTitle.textContent = card.name;
      detailDurability.textContent =
        "耐久値 " + "●".repeat(card.durability);
      effectList.innerHTML = "";
      card.effects.forEach((effect, index) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "base-effect-option";
        item.innerHTML =
          '<strong></strong><span class="base-effect-condition"></span><span class="base-effect-description"></span>';
        item.querySelector("strong").textContent = effect.name;
        item.querySelector(".base-effect-condition").textContent =
          "条件：" + effect.condition;
        item.querySelector(".base-effect-description").textContent =
          "効果：" + effect.description;
        item.addEventListener("click", () => {
          selectedEffectIndex = index;
          effectList.querySelectorAll(".base-effect-option").forEach((option, i) => {
            option.classList.toggle("selected", i === index);
          });
          statusMessage.textContent =
            effect.name + "を選択中。実際の効果処理は今後実装します。";
        });
        effectList.appendChild(item);
      });
      selectedEffectIndex = 0;
      effectList.querySelector(".base-effect-option")?.classList.add("selected");
      statusMessage.textContent =
        card.effects[0].name + "を選択中。実際の効果処理は今後実装します。";
      activateButton.hidden = false;
      activateButton.disabled = true;
      activateButton.textContent = "効果処理は未実装";
    }

    overlay.hidden = false;
  }

  game.addEventListener("click", (event) => {
    const base = event.target.closest(".base-zone");
    const card = event.target.closest(".hand-card, .game-card");
    if (base) {
      showBaseDetails(base.dataset.owner);
    } else if (card) {
      detailTitle.textContent = "カード詳細";
      detailDurability.textContent = "";
      effectList.innerHTML = '<p class="base-effect-empty">カード情報未設定</p>';
      statusMessage.textContent = "";
      activateButton.hidden = true;
      overlay.hidden = false;
    }
  });

  closeButton.addEventListener("click", () => {
    overlay.hidden = true;
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.hidden = true;
  });
});
