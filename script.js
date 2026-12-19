
const startButton = document.getElementById("start-button");

startButton.addEventListener("click", () => {
  const game = document.getElementById("game");

  game.innerHTML = `
    <div class="battle-board">

      <div class="side-panel side-left">
        <button class="battle-menu">MENU</button>

        <div class="opponent-nether">冥府</div>
        <div class="opponent-base base-card">相手のベース</div>
        <div class="player-base base-card">自分のベース</div>
        <div class="player-nether">冥府</div>
      </div>

      <div class="battle-center">

        <div class="opponent-area">
          <div class="opponent-hand">
            <div class="hand-card"></div>
            <div class="hand-card"></div>
            <div class="hand-card"></div>
            <div class="hand-card"></div>
            <div class="hand-card"></div>
          </div>

          <div class="opponent-field">
            <div class="card-slot"></div>
            <div class="card-slot"></div>
            <div class="card-slot"></div>
            <div class="card-slot"></div>
            <div class="card-slot"></div>
          </div>
        </div>

        <div class="battle-status">
          <div class="turn-info">
            TURN 1
            <span>メインフェイズ</span>
          </div>
          <div class="battle-timer">制限時間</div>
        </div>

        <div class="player-area">
          <div class="player-field">
            <div class="card-slot"></div>
            <div class="card-slot"></div>
            <div class="card-slot"></div>
            <div class="card-slot"></div>
            <div class="card-slot"></div>
          </div>

          <div class="player-hand">
            <div class="hand-card"></div>
            <div class="hand-card"></div>
            <div class="hand-card"></div>
            <div class="hand-card"></div>
            <div class="hand-card"></div>
          </div>
        </div>

      </div>

      <div class="side-panel side-right">
        <div class="opponent-retire">リタイア</div>
        <div class="opponent-deck">デッキ</div>
        <div class="player-retire">リタイア</div>
        <div class="player-deck">デッキ</div>
      </div>

      <div class="card-detail-overlay" hidden>
        <div class="card-detail">
          <button class="card-detail-close">閉じる</button>
          <div class="card-detail-content">
            カード詳細
          </div>
        </div>
      </div>

    </div>
  `;

  const overlay = game.querySelector(".card-detail-overlay");
  const detailContent = game.querySelector(".card-detail-content");
  const closeButton = game.querySelector(".card-detail-close");

  game.addEventListener("click", (event) => {
    const card = event.target.closest(".hand-card, .game-card");

    if (card) {
      detailContent.textContent = "カード詳細";
      overlay.hidden = false;
    }
  });

  closeButton.addEventListener("click", () => {
    overlay.hidden = true;
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      overlay.hidden = true;
    }
  });
});
