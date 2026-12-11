
// ステージ：画面と床

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");

// 床
const floor = {
  x: 0,
  y: 200,
  w: canvas.width,
  h: 40
};

// 浮遊するコイン
const coin = {
  x: 500,
  baseY: 125,
  y: 125,
  w: 20,
  h: 20,
  time: 0,
  speed: 2,
  amplitude: 20
};

// コインの更新
function updateCoin(dt) {
  coin.time += dt;

  coin.y =
    coin.baseY +
    Math.sin(coin.time * coin.speed) *
    coin.amplitude;
}

// コインを描く
function drawCoin() {
  ctx.fillStyle = "#ffd700";
  ctx.beginPath();

  ctx.arc(
    coin.x + coin.w / 2,
    coin.y + coin.h / 2,
    coin.w / 2,
    0,
    Math.PI * 2
  );

  ctx.fill();
}

// ステージを描く
function drawStage() {
  ctx.fillStyle = "#203060";
  ctx.fillRect(floor.x, floor.y, floor.w, floor.h);

  drawCoin();
}
