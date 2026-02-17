const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// --- Game objects (minimal) ---
const ball = { x: 240, y: 160, dx: 2, dy: -2, r: 8 };
const paddle = { x: 200, w: 90, h: 10, y: canvas.height - 20 };

const rows = 3;
const cols = 5;
const brickW = 75;
const brickH = 20;
const brickGap = 10;
const brickOffsetX = 30;
const brickOffsetY = 30;

const bricks = [];
for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    bricks.push({
      x: brickOffsetX + c * (brickW + brickGap),
      y: brickOffsetY + r * (brickH + brickGap),
      alive: true
    });
  }
}

// --- Input: mouse ---
document.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  paddle.x = mouseX - paddle.w / 2;

  // clamp
  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + paddle.w > canvas.width) paddle.x = canvas.width - paddle.w;
});

// --- Collision with bricks ---
function collideBricks() {
  for (const b of bricks) {
    if (!b.alive) continue;

    const hit =
      ball.x > b.x &&
      ball.x < b.x + brickW &&
      ball.y > b.y &&
      ball.y < b.y + brickH;

    if (hit) {
      ball.dy *= -1;
      b.alive = false;
      break;
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // draw ball
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();

  // draw paddle
  ctx.fillStyle = "white";
  ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);

  // draw bricks
  for (const b of bricks) {
    if (!b.alive) continue;
    ctx.fillRect(b.x, b.y, brickW, brickH);
  }

  // physics
  collideBricks();
  ball.x += ball.dx;
  ball.y += ball.dy;

  // wall bounce
  if (ball.x - ball.r < 0 || ball.x + ball.r > canvas.width) ball.dx *= -1;
  if (ball.y - ball.r < 0) ball.dy *= -1;

  // paddle / game over
  if (ball.y + ball.r > canvas.height) {
    const onPaddle = ball.x > paddle.x && ball.x < paddle.x + paddle.w;
    if (onPaddle && ball.y + ball.r >= paddle.y) {
      ball.dy *= -1;
      ball.y = paddle.y - ball.r; // prevent sticking
    } else {
      alert("Game Over");
      return;
    }
  }

  requestAnimationFrame(draw);
}

draw();