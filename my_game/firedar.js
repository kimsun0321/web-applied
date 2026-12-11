
// 回転するファイアバー

const BALL_COUNT = 6;
const BALL_GAP = 0.25;
const BALL_SIZE = 16;

// ファイアバーを作る
function createBar(cx, cy, speed) {
  return {
    x: cx,
    y: cy,
    angle: 0,
    speed: speed
  };
}

// ファイアバーの配列
let bars = [];

// ファイアバーを初期状態に戻す
function resetBars() {
  bars = [];

  bars.push(
    createBar(300, 120, 1.5)
  );

  bars.push(
    createBar(470, 130, -1.2)
  );
}

// ファイアバーの位置を計算
function ballsOf(bar) {
  const balls = [];

  for (let i = 0; i < BALL_COUNT; i++) {
    const angle = bar.angle + i * BALL_GAP;

    const distance = 25 + i * 15;

    const x =
      bar.x + Math.cos(angle) * distance;

    const y =
      bar.y + Math.sin(angle) * distance;

    balls.push({
      x: x - BALL_SIZE / 2,
      y: y - BALL_SIZE / 2,
      w: BALL_SIZE,
      h: BALL_SIZE
    });
  }

  return balls;
}

// ファイアバーを更新
function updateBars(dt) {
  for (const bar of bars) {
    bar.angle += bar.speed * dt;
  }
}

// ファイアバーを描く
function drawBars() {
  for (const bar of bars) {
    const balls = ballsOf(bar);

    for (let i = 0; i < balls.length; i++) {
      const ball = balls[i];

      ctx.fillStyle = "#ff4500";

      ctx.beginPath();
      ctx.arc(
        ball.x + ball.w / 2,
        ball.y + ball.h / 2,
        BALL_SIZE / 2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }
}

// ファイアバーとプレイヤーの衝突判定
function collideWithBars() {
  if (player.hitTimer > 0) {
    return;
  }

  for (const bar of bars) {
    const balls = ballsOf(bar);

    for (const ball of balls) {
      if (aabb(player, ball)) {
        player.hp--;
        player.hitTimer = HIT_TIME;
        return;
      }
    }
  }
}

// 最初のファイアバーを作る
resetBars();
