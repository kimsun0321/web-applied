
// ゲーム全体の更新と描画

let gameState = "title";
let survivalTime = 0;

// ゲームを最初から始める
function resetGame() {
  player.x = 80;
  player.y = 20;
  player.vx = 0;
  player.vy = 0;
  player.isGrounded = false;
  player.jumpsLeft = MAX_JUMPS;
  player.state = "idle";
  player.frameIndex = 0;
  player.frameTimer = 0;
  player.facing = 1;
  player.hp = MAX_HP;
  player.hitTimer = 0;
  player.aim = 0;

  // キー入力をリセット
  for (const key in keys) {
    keys[key] = false;
  }

  // 敵と盾をリセット
  resetEnemies();
  resetShield();

  // 弾とエフェクトをリセット
  resetBullets();
  resetHitEffects();

  survivalTime = 0;
  gameState = "playing";
}

// Enterキーで開始・再挑戦
document.addEventListener("keydown", (e) => {
  if (
    e.code === "Enter" &&
    (gameState === "title" || gameState === "gameover")
  ) {
    resetGame();
  }
});

// ゲームの更新
function update(dt) {
  if (gameState !== "playing") {
    return;
  }

  survivalTime += dt;

  const prevBottom = player.y + player.h;

  // プレイヤーを更新
  updatePlayer(dt);

  // 敵を更新
  updateEnemies(dt);

  // 盾を更新
  updateShield(dt);

  // 弾を更新
  updateBullets(dt);

  // 盾と敵の衝突判定
  collideWithShield();

  // プレイヤーと敵の衝突判定
  collideWithEnemies(prevBottom);

  // 弾と敵の衝突判定
  collideBullets();

  // 命中エフェクトを更新
  updateHitEffects(dt);

  // HPが0になったらゲームオーバー
  if (player.hp <= 0) {
    player.hp = 0;
    gameState = "gameover";
  }
}

// 中央に文字を表示
function drawCenteredMessage(message, y, size) {
  ctx.fillStyle = "white";
  ctx.font = "bold " + size + "px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(message, canvas.width / 2, y);
  ctx.textAlign = "left";
}

// 描画
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawStage();

  // タイトル画面
  if (gameState === "title") {
    drawCenteredMessage("気づく敵ランナー", 65, 30);
    drawCenteredMessage("近づく敵を避けて生き残れ！", 105, 18);
    drawCenteredMessage("← →：移動   Space：ジャンプ", 145, 16);
    drawCenteredMessage("マウスクリック：弾を撃つ", 175, 16);
    drawCenteredMessage("Enterキーでスタート", 205, 18);
    return;
  }

  // 敵を描く
  drawEnemies();

  // 弾を描く
  drawBullets();

  // 命中エフェクトを描く
  drawHitEffects();

  // プレイヤーを描く
  drawPlayer();

  // 砲身を描く
  drawCannon();

  // 盾を描く
  drawShield();

  // 生存時間
  ctx.fillStyle = "white";
  ctx.font = "14px monospace";
  ctx.fillText(
    "TIME = " + survivalTime.toFixed(1) + "秒",
    440,
    20
  );

  // ゲームオーバー画面
  if (gameState === "gameover") {
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawCenteredMessage("GAME OVER", 85, 32);

    drawCenteredMessage(
      "生存時間：" + survivalTime.toFixed(1) + "秒",
      125,
      20
    );

    drawCenteredMessage("Enterキーでもう一度遊ぶ", 170, 18);
  }
}

// ゲームループ
let last = performance.now();

function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.033);
  last = now;

  requestAnimationFrame(loop);

  update(dt);
  draw();
}

// ゲーム開始
requestAnimationFrame(loop);
