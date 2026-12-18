
// ゲームで使う共通関数

// 矩形同士が重なっているか判定する
function aabb(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

// 数値を指定した範囲に収める
function clamp(value, min, max) {
  return Math.max(
    min,
    Math.min(value, max)
  );
}

// 2点間の距離を求める
function distance(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;

  return Math.sqrt(
    dx * dx + dy * dy
  );
}
