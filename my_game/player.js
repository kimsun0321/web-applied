
// プレイヤーの設定
const GRAVITY = 2000;
const JUMP_SPEED = 700;
const MOVE_SPEED = 240;
const MAX_JUMPS = 2;

// HPと無敵時間
const MAX_HP = 4;
const HIT_TIME = 1.5;

// プレイヤー本体
const player = {
  x: 80,
  y: 20,
  w: 32,
  h: 32,
  vx: 0,
  vy: 0,
  isGrounded: false,
  jumpsLeft: MAX_JUMPS,
  state: "idle",
  frameIndex: 0,
  frameTimer: 0,
  facing: 1,
  hp: MAX_HP,
  hitTimer: 0,
  aim: 0
};

// プレイヤー画像
const playerImg = new Image();
playerImg.src = "7-3_bird.png";

const FRAME_SIZE = 32;
const FRAME_TIME = 0.12;

// アニメーション設定
const ANIMS = {
  idle: { row: 0, count: 2 },
  run: { row: 1, count: 4 },
  jump: { row: 2, count: 2 },
  fall: { row: 3, count: 2 }
};

// キー入力の状態
const keys = {};

// キーを押したとき
document.addEventListener("keydown", (e) => {
  if (
    e.code === "ArrowLeft" ||
    e.code === "ArrowRight" ||
    e.code === "Space"
  ) {
    e.preventDefault();
  }

  keys[e.code] = true;

  // 2段ジャンプ
  if (
    e.code === "Space" &&
    !e.repeat &&
    gameState === "playing" &&
    player.jumpsLeft > 0
  ) {
    player.vy = -JUMP_SPEED;
    player.jumpsLeft--;
  }
});

// キーを離したとき
document.addEventListener("keyup", (e) => {
  keys[e.code] = false;
});

// 横方向の衝突判定
function collideX() {
  for (const b of blocksOf()) {
    if (!aabb(player, b)) {
      continue;
    }

    if (player.vx > 0) {
      player.x = b.x - player.w;
    } else if (player.vx < 0) {
      player.x = b.x + b.w;
    }
  }

  // ステージの左右から出ないようにする
  player.x = Math.max(
    0,
    Math.min(player.x, STAGE_W - player.w)
  );
}

// 縦方向の衝突判定
function collideY() {
  player.isGrounded = false;

  for (const b of blocksOf()) {
    if (!aabb(player, b)) {
      continue;
    }

    // 落下中にブロックへ接触した場合
    if (player.vy > 0) {
      player.y = b.y - player.h;
      player.vy = 0;
      player.isGrounded = true;
      player.jumpsLeft = MAX_JUMPS;
    }
    // 上昇中に天井へ接触した場合
    else if (player.vy < 0) {
      player.y = b.y + b.h;
      player.vy = 0;
    }
  }
}

// プレイヤーの状態を決める
function decideState() {
  if (!player.isGrounded) {
    if (player.vy < 0) {
      return "jump";
    }

    return "fall";
  }

  if (player.vx !== 0) {
    return "run";
  }

  return "idle";
}

// プレイヤーを更新する
function updatePlayer(dt) {
  // 横方向の移動
  player.vx = 0;

  if (keys["ArrowRight"]) {
    player.vx = MOVE_SPEED;
  }

  if (keys["ArrowLeft"]) {
    player.vx = -MOVE_SPEED;
  }

  player.x += player.vx * dt;

  // 横方向の衝突判定
  collideX();

  // プレイヤーの向き
  if (player.vx > 0) {
    player.facing = 1;
  }

  if (player.vx < 0) {
    player.facing = -1;
  }

  // 重力と縦方向の移動
  player.vy += GRAVITY * dt;
  player.y += player.vy * dt;

  // 縦方向の衝突判定
  collideY();

  // アニメーションの状態を更新
  const newState = decideState();

  if (newState !== player.state) {
    player.state = newState;
    player.frameIndex = 0;
    player.frameTimer = 0;
  }

  // アニメーションのコマを進める
  player.frameTimer += dt;

  if (player.frameTimer >= FRAME_TIME) {
    player.frameIndex =
      (player.frameIndex + 1) % ANIMS[player.state].count;

    player.frameTimer = 0;
  }

  // 無敵時間を減らす
  if (player.hitTimer > 0) {
    player.hitTimer = Math.max(
      0,
      player.hitTimer - dt
    );
  }

  // マウスの方向を計算する
  // カメラの移動量を加えてステージ座標に変換する
  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;

  player.aim = Math.atan2(
    mouse.y - pcy,
    mouse.x + camera.x - pcx
  );
}

// プレイヤーを描画する
function drawPlayer() {
  ctx.save();

  // 無敵時間中は半透明にする
  if (player.hitTimer > 0) {
    ctx.globalAlpha = 0.4;
  }

  // 画像が読み込まれている場合
  if (playerImg.complete && playerImg.naturalWidth > 0) {
    const sx = player.frameIndex * FRAME_SIZE;
    const sy = ANIMS[player.state].row * FRAME_SIZE;

    ctx.translate(
      player.x + player.w / 2,
      player.y + player.h / 2
    );

    ctx.scale(player.facing, 1);

    ctx.drawImage(
      playerImg,
      sx,
      sy,
      FRAME_SIZE,
      FRAME_SIZE,
      -player.w / 2,
      -player.h / 2,
      player.w,
      player.h
    );
  } else {
    // 画像が読み込まれない場合の代わりの表示
    ctx.fillStyle = "#ffd700";

    ctx.fillRect(
      player.x,
      player.y,
      player.w,
      player.h
    );
  }

  ctx.restore();
}

// プレイヤーの向きに合わせて砲身を描画する
function drawCannon() {
  ctx.save();

  ctx.translate(
    player.x + player.w / 2,
    player.y + player.h / 2
  );

  ctx.rotate(player.aim);

  ctx.fillStyle = "#ffd166";
  ctx.fillRect(0, -3, 28, 6);

  ctx.restore();
}
