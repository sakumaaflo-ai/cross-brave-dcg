const startButton = document.getElementById("start-button");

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
          <button class="base-zone player-base" data-owner="player">
            <span class="base-durability">耐久値：—</span>
            <span>ベース効果</span>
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
            <span class="base-durability">耐久値：—</span>
            <span>ベース効果</span>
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
        <div class="card-detail">
          <button class="card-detail-close">閉じる</button>
          <div class="card-detail-content">カード詳細</div>
          <button class="base-activate" hidden>ベース効果を発動</button>
        </div>
      </div>
    </div>
  `;

  const overlay = game.querySelector(".card-detail-overlay");
  const detailContent = game.querySelector(".card-detail-content");
  const closeButton = game.querySelector(".card-detail-close");
  const activateButton = game.querySelector(".base-activate");

  game.addEventListener("click", (event) => {
    const base = event.target.closest(".base-zone");
    const card = event.target.closest(".hand-card, .game-card");
    if (base) {
      const owner = base.dataset.owner === "player" ? "自分" : "相手";
      detailContent.textContent = owner + "のベースカード詳細（カード情報未設定）";
      activateButton.hidden = base.dataset.owner !== "player";
      overlay.hidden = false;
    } else if (card) {
      detailContent.textContent = "カード詳細";
      activateButton.hidden = true;
      overlay.hidden = false;
    }
  });

  activateButton.addEventListener("click", () => {
    detailContent.textContent = "ベースカードの効果データ・発動処理が未設定です";
    activateButton.hidden = true;
  });

  closeButton.addEventListener("click", () => {
    overlay.hidden = true;
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.hidden = true;
  });
});
