
// プレイヤーの周囲を回る盾

const SHIELD_SIZE = 24;
const SHIELD_DISTANCE = 45;
const SHIELD_SPEED = Math.PI * 2;

// 盾の設定
const shield = {
  angle: 0,
  active: true
};

// 盾を初期状態に戻す
function resetShield() {
  shield.angle = 0;
  shield.active = true;
}

// 盾を更新する
function updateShield(dt) {
  if (!shield.active) {
    return;
  }

  shield.angle += SHIELD_SPEED * dt;

  if (shield.angle >= Math.PI * 2) {
    shield.angle -= Math.PI * 2;
  }
}

// 盾の位置を取得する
function getShieldPosition() {
  return {
    x:
      player.x +
      player.w / 2 +
      Math.cos(shield.angle) * SHIELD_DISTANCE -
      SHIELD_SIZE / 2,

    y:
      player.y +
      player.h / 2 +
      Math.sin(shield.angle) * SHIELD_DISTANCE -
      SHIELD_SIZE / 2,

    w: SHIELD_SIZE,
    h: SHIELD_SIZE
  };
}

// 盾と敵の衝突判定
function collideWithShield() {
  if (!shield.active) {
    return;
  }

  const shieldRect = getShieldPosition();

  for (const enemy of enemies) {
    if (enemy.alive && aabb(shieldRect, enemy)) {
      enemy.alive = false;

      createHitEffect(
        enemy.x + enemy.w / 2,
        enemy.y + enemy.h / 2
      );
    }
  }

  enemies = enemies.filter(
    (enemy) => enemy.alive
  );
}

// 盾を描画する
function drawShield() {
  if (!shield.active) {
    return;
  }

  const pos = getShieldPosition();

  ctx.save();

  ctx.fillStyle = "#55d6be";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;

  ctx.beginPath();

  ctx.arc(
    pos.x + pos.w / 2,
    pos.y + pos.h / 2,
    pos.w / 2,
    0,
    Math.PI * 2
  );

  ctx.fill();
  ctx.stroke();

  ctx.restore();
}
