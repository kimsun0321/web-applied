
// 弾の設定
const BULLET_SPEED = 500;
const BULLET_SIZE = 8;
const BULLET_RANGE = 260;
const SHOOT_INTERVAL = 0.25;

// 弾の配列
let bullets = [];

// 発射までの待ち時間
let shootTimer = 0;

// 命中エフェクトの配列
let hitEffects = [];

// 弾を1発作る
function createBullet(x, y, angle) {
  return {
    x: x - BULLET_SIZE / 2,
    y: y - BULLET_SIZE / 2,
    w: BULLET_SIZE,
    h: BULLET_SIZE,
    vx: Math.cos(angle) * BULLET_SPEED,
    vy: Math.sin(angle) * BULLET_SPEED,
    traveled: 0,
    alive: true
  };
}

// 弾を初期状態に戻す
function resetBullets() {
  bullets = [];
  shootTimer = 0;
}

// エフェクトを初期状態に戻す
function resetHitEffects() {
  hitEffects = [];
}

// 弾を撃つ
function shoot() {
  if (shootTimer > 0) {
    return;
  }

  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;

  const tipX = pcx + Math.cos(player.aim) * 28;
  const tipY = pcy + Math.sin(player.aim) * 28;

  bullets.push(
    createBullet(tipX, tipY, player.aim)
  );

  shootTimer = SHOOT_INTERVAL;
}

// マウスをクリックしたら弾を撃つ
canvas.addEventListener("pointerdown", (e) => {
  const rect = canvas.getBoundingClientRect();

  mouse.x = (e.clientX - rect.left) *
    (canvas.width / rect.width);

  mouse.y = (e.clientY - rect.top) *
    (canvas.height / rect.height);

  if (gameState === "playing") {
    shoot();
  }
});

// 弾を動かす
function updateBullets(dt) {
  if (shootTimer > 0) {
    shootTimer = Math.max(0, shootTimer - dt);
  }

  for (const b of bullets) {
    if (!b.alive) {
      continue;
    }

    b.x += b.vx * dt;
    b.y += b.vy * dt;

    // 進んだ距離を記録
    b.traveled += BULLET_SPEED * dt;

    // 一定距離進んだら消す
    if (b.traveled >= BULLET_RANGE) {
      b.alive = false;
    }

    // 画面外に出たら消す
    if (
      b.x < -20 ||
      b.x > canvas.width + 20 ||
      b.y < -20 ||
      b.y > canvas.height + 20
    ) {
      b.alive = false;
    }
  }

  // 生きている弾だけ残す
  bullets = bullets.filter((b) => b.alive);
}

// 命中したときの火花を作る
function createHitEffect(x, y) {
  const particleCount = 8;

  for (let i = 0; i < particleCount; i++) {
    const angle =
      Math.PI * 2 * i / particleCount;

    const speed = 80 + Math.random() * 100;

    hitEffects.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.3,
      maxLife: 0.3
    });
  }
}

// 弾と敵の衝突判定
function collideBullets() {
  for (const b of bullets) {
    if (!b.alive) {
      continue;
    }

    for (const enemy of enemies) {
      if (
        enemy.alive &&
        aabb(b, enemy)
      ) {
        // 敵を倒す
        enemy.alive = false;

        // 弾を消す
        b.alive = false;

        // 敵の中心に火花を出す
        const cx = enemy.x + enemy.w / 2;
        const cy = enemy.y + enemy.h / 2;

        createHitEffect(cx, cy);

        break;
      }
    }
  }

  // 生きている弾と敵だけ残す
  bullets = bullets.filter((b) => b.alive);
  enemies = enemies.filter((enemy) => enemy.alive);
}

// エフェクトを動かす
function updateHitEffects(dt) {
  for (const p of hitEffects) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
  }

  hitEffects = hitEffects.filter(
    (p) => p.life > 0
  );
}

// 弾を描く
function drawBullets() {
  ctx.fillStyle = "#ffd166";

  for (const b of bullets) {
    ctx.beginPath();

    ctx.arc(
      b.x + b.w / 2,
      b.y + b.h / 2,
      BULLET_SIZE / 2,
      0,
      Math.PI * 2
    );

    ctx.fill();
  }
}

// 火花エフェクトを描く
function drawHitEffects() {
  ctx.save();

  for (const p of hitEffects) {
    ctx.globalAlpha = p.life / p.maxLife;
    ctx.fillStyle = "#ff9f1c";

    ctx.fillRect(
      p.x - 3,
      p.y - 3,
      6,
      6
    );
  }

  ctx.restore();
}
