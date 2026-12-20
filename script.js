const startButton = document.getElementById("start-button");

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
