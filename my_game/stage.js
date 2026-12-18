
// ステージ：40列×9行のタイルマップ
const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const TILE = 40;

// 列の目盛り
// 0         1         2         3
// 0123456789012345678901234567890123456789

const map = [
  "........................................",
  "........................................",
  "........................................",
  "........................................",
  "..............###.........###...........",
  "........#####.........###.........###...",
  ".....###........#####.........###.......",
  "......................................G.",
  "########################################"
];

const STAGE_W = map[0].length * TILE;
const STAGE_H = map.length * TILE;
const floor = { y: (map.length - 1) * TILE };
const camera = { x: 0 };

// マップ内の # を衝突判定用ブロックに変換する
function blocksOf() {
  const blocks = [];

  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] === "#") {
        blocks.push({
          x: col * TILE,
          y: row * TILE,
          w: TILE,
          h: TILE
        });
      }
    }
  }

  return blocks;
}

// G の位置を探す
function goalOf() {
  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] === "G") {
        return {
          x: col * TILE,
          y: row * TILE,
          w: TILE,
          h: TILE
        };
      }
    }
  }

  return null;
}

// プレイヤーを画面中央付近で追い、ステージ端で止める
function updateCamera() {
  camera.x = player.x + player.w / 2 - canvas.width / 2;

  camera.x = Math.max(
    0,
    Math.min(camera.x, STAGE_W - canvas.width)
  );
}

// ステージを描画する
function drawStage() {
  ctx.fillStyle = "#203060";

  for (const b of blocksOf()) {
    ctx.fillRect(b.x, b.y, b.w, b.h);
  }

  const goal = goalOf();

  if (goal) {
    // ゴールの旗
    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(goal.x + 7, goal.y + 3, 4, 37);

    ctx.fillStyle = "#ffd700";
    ctx.beginPath();
    ctx.moveTo(goal.x + 11, goal.y + 4);
    ctx.lineTo(goal.x + 34, goal.y + 12);
    ctx.lineTo(goal.x + 11, goal.y + 21);
    ctx.closePath();
    ctx.fill();
  }
}
