
// ゲーム全体の更新と描画

let gameState = "title";
let survivalTime = 0;

// ゲームを初期状態に戻す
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

  for (const key in keys) {
    keys[key] = false;
  }

  resetEnemies();
  resetShield();
  resetBullets();
  resetHitEffects();
  resetBars();

  camera.x = 0;
  survivalTime = 0;
  gameState = "playing";
}

// Enterキーでゲームを開始・再開する
document.addEventListener("keydown", (e) => {
  if (
    e.code === "Enter" &&
    ["title", "gameover", "clear"].includes(gameState)
  ) {
    resetGame();
  }
});

// ゲームの更新処理
function update(dt) {
  if (gameState !== "playing") {
    return;
  }

  survivalTime += dt;

  const prevBottom = player.y + player.h;

  updatePlayer(dt);
  updateCamera();

  updateEnemies(dt);
  updateBars(dt);
  updateShield(dt);
  updateBullets(dt);

  collideWithBars();
  collideWithShield();
  collideWithEnemies(prevBottom);
  collideBullets();

  updateHitEffects(dt);

  // ゴールに触れたらクリア
  const goal = goalOf();

  if (goal && aabb(player, goal)) {
    gameState = "clear";
  }

  // HPが0になったらゲームオーバー
  if (player.hp <= 0) {
    player.hp = 0;
    gameState = "gameover";
  }
}

// 画面中央にメッセージを表示する
function drawCenteredMessage(message, y, size) {
  ctx.fillStyle = "white";
  ctx.font = "bold " + size + "px sans-serif";
  ctx.textAlign = "center";

  ctx.fillText(
    message,
    canvas.width / 2,
    y
  );

  ctx.textAlign = "left";
}

// 画面の描画処理
function draw() {
  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  // 背景
  ctx.fillStyle = "#87ceeb";
  ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  // タイトル画面
  if (gameState === "title") {
    drawCenteredMessage("空中遺跡への挑戦", 65, 28);

    drawCenteredMessage(
      "← →：移動   Space：ジャンプ（2段ジャンプ）",
      110,
      15
    );

    drawCenteredMessage(
      "マウスクリック：弾を撃つ",
      145,
      16
    );

    drawCenteredMessage(
      "ゴールの旗を目指そう！",
      175,
      17
    );

    drawCenteredMessage(
      "Enterキーでスタート",
      215,
      18
    );

    return;
  }

  // ステージ内の物体をカメラに合わせて描画
  ctx.save();
  ctx.translate(-camera.x, 0);

  drawStage();
  drawEnemies();
  drawBars();
  drawBullets();
  drawHitEffects();
  drawPlayer();
  drawCannon();
  drawShield();

  ctx.restore();

  // HPと時間の表示
  ctx.fillStyle = "white";
  ctx.font = "14px monospace";

  ctx.fillText(
    "HP = " + player.hp,
    10,
    20
  );

  ctx.fillText(
    "TIME = " + survivalTime.toFixed(1) + "秒",
    440,
    20
  );

  // クリア・ゲームオーバー画面
  if (
    gameState === "gameover" ||
    gameState === "clear"
  ) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    if (gameState === "clear") {
      drawCenteredMessage(
        "STAGE CLEAR!",
        90,
        32
      );

      drawCenteredMessage(
        "ゴール到達！",
        130,
        20
      );
    } else {
      drawCenteredMessage(
        "GAME OVER",
        90,
        32
      );

      drawCenteredMessage(
        "生存時間：" + survivalTime.toFixed(1) + "秒",
        130,
        20
      );
    }

    drawCenteredMessage(
      "Enterキーでもう一度遊ぶ",
      180,
      18
    );
  }
}

// ゲームループ
let last = performance.now();

function loop(now) {
  const dt = Math.min(
    (now - last) / 1000,
    0.033
  );

  last = now;

  requestAnimationFrame(loop);

  update(dt);
  draw();
}

requestAnimationFrame(loop);
