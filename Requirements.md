# Brick Breaker - Requirements v1.0

## 0. Scope
This project implements a minimal Brick Breaker game in a web browser using HTML Canvas and JavaScript.
The goal is a small, testable MVP that can be iterated using Roo Code roles.

## 1. Target Platform
- Runs in modern desktop browsers (Chrome/Edge/Safari/Firefox).
- No server logic required (static files).

## 2. Must-have Features (MVP)
### R-MVP-1 Canvas Rendering
- The game must render on an HTML `<canvas>` element.
- The canvas size must be fixed (default 480x320), configurable in `index.html`.

### R-MVP-2 Core Objects
The game must include:
- Ball (position, radius, velocity)
- Paddle (position, size)
- Bricks (grid, each brick can be destroyed)

### R-MVP-3 Controls
- The paddle must be controllable by mouse movement.
- Paddle movement must be clamped to the canvas bounds (cannot leave the canvas).

### R-MVP-4 Game Loop
- The game must update and render continuously using `requestAnimationFrame`.
- Each frame must:
  1) apply input,
  2) update physics,
  3) resolve collisions,
  4) render.

### R-MVP-5 Collisions
- Ball must bounce off:
  - Left wall / Right wall
  - Top wall
  - Paddle
- Ball must collide with bricks and destroy them.

### R-MVP-6 Lose Condition
- If the ball passes below the bottom boundary (misses paddle), the game must end as "Game Over".
- Game Over must stop the game loop.

### R-MVP-7 Win Condition
- If all bricks are destroyed, the game must end as "Clear".
- Clear must stop the game loop.

## 3. Nice-to-have (Not required in MVP)
- Score / Lives
- Levels
- Keyboard controls
- Sound effects
- Mobile/touch controls
- Power-ups / multi-ball
- Pause/Resume

## 4. Acceptance Criteria (Test Checklist)
- AC-1: Paddle follows mouse smoothly and never leaves canvas.
- AC-2: Ball visibly moves and bounces off walls and paddle.
- AC-3: Ball destroys bricks on contact; destroyed bricks disappear.
- AC-4: When ball misses paddle and crosses bottom edge → Game Over and animation stops.
- AC-5: When all bricks are destroyed → Clear and animation stops.

## 5. Non-Goals
- Perfect physics simulation (e.g., continuous collision detection) is not required.
- Advanced UI/menus are not required.