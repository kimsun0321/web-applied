
// 回転するファイアバーの設定

const BAR_LENGTH = 90;
const BAR_WIDTH = 10;
const BAR_SPEED = 2;

// ファイアバーの配列
let bars = [];

// ファイアバーを作る
function createBar(x, y, angle) {
  return {
    x: x,
    y: y,
    angle: angle,
    length: BAR_LENGTH,
    width: BAR_WIDTH,
    speed: BAR_SPEED
  };
}

// ファイアバーを初期状態に戻す
function resetBars() {
  bars = [];

  bars.push(
    createBar(850, floor.y - 80, 0)
  );

  bars.push(
    createBar(1250, floor.y - 100, Math.PI / 4)
  );
}

// 最初のファイアバーを作る
resetBars();

// ファイアバーを更新する
function updateBars(dt) {
  for (const bar of bars) {
    bar.angle += bar.speed * dt;
  }
}

// プレイヤーとファイアバーの衝突判定
function collideWithBars() {
  if (player.hitTimer > 0) {
    return;
  }

  const px = player.x + player.w / 2;
  const py = player.y + player.h / 2;

  for (const bar of bars) {
    const dx = Math.cos(bar.angle) * bar.length / 2;
    const dy = Math.sin(bar.angle) * bar.length / 2;

    const x1 = bar.x - dx;
    const y1 = bar.y - dy;
    const x2 = bar.x + dx;
    const y2 = bar.y + dy;

    // プレイヤーの中心から棒までの距離を調べる
    const lineX = x2 - x1;
    const lineY = y2 - y1;

    const lengthSquared =
      lineX * lineX + lineY * lineY;

    let t = 0;

    if (lengthSquared > 0) {
      t = (
        (px - x1) * lineX +
        (py - y1) * lineY
      ) / lengthSquared;
    }

    t = Math.max(0, Math.min(1, t));

    const nearestX = x1 + t * lineX;
    const nearestY = y1 + t * lineY;

    const distanceX = px - nearestX;
    const distanceY = py - nearestY;

    const distance = Math.sqrt(
      distanceX * distanceX +
      distanceY * distanceY
    );

    if (distance < player.w / 2 + bar.width / 2) {
      player.hp--;
      player.hitTimer = HIT_TIME;
      break;
    }
  }
}

// ファイアバーを描画する
function drawBars() {
  ctx.save();

  for (const bar of bars) {
    ctx.translate(bar.x, bar.y);
    ctx.rotate(bar.angle);

    ctx.fillStyle = "#ff4500";

    ctx.fillRect(
      -bar.length / 2,
      -bar.width / 2,
      bar.length,
      bar.width
    );

    // 棒の中心
    ctx.fillStyle = "#333333";

    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.translate(-camera.x, 0);
  }

  ctx.restore();
}
