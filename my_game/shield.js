 // プレイヤーの周囲を回る盾

const SHIELD_SIZE = 24;
const SHIELD_DISTANCE = 45;
const SHIELD_SPEED = Math.PI * 2;

let shield = {
  angle: 0,
  x: 0,
  y: 0,
  w: SHIELD_SIZE,
  h: SHIELD_SIZE
};

function resetShield() {
  shield.angle = 0;
  updateShield(0);
}

function updateShield(dt) {
  shield.angle += SHIELD_SPEED * dt;

  const pcx = player.x + player.w / 2;
  const pcy = player.y + player.h / 2;

  shield.x = pcx + Math.cos(shield.angle) * SHIELD_DISTANCE - shield.w / 2;
  shield.y = pcy + Math.sin(shield.angle) * SHIELD_DISTANCE - shield.h / 2;
}

function drawShield() {
  ctx.save();
  ctx.fillStyle = "#38bdf8";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.arc(
    shield.x + shield.w / 2,
    shield.y + shield.h / 2,
    SHIELD_SIZE / 2,
    0,
    Math.PI * 2
  );

  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function collideWithShield() {
  for (let i = enemies.length - 1; i >= 0; i--) {
    if (aabb(shield, enemies[i])) {
      enemies.splice(i, 1);
    }
  }
}