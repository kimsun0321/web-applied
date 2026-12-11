
// ゲームで使う便利な関数

// 2つの四角が重なっているか調べる関数
function aabb(a, b) {
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}

// マウスの位置
const mouse = {
  x: 0,
  y: 0
};

// マウスを動かしたとき
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();

  mouse.x = (e.clientX - rect.left) *
    (canvas.width / rect.width);

  mouse.y = (e.clientY - rect.top) *
    (canvas.height / rect.height);
});
