# Brick Breaker - Mechanics v1.0

This document defines the authoritative gameplay mechanics.
Implementation must follow these rules.

---

## 1. Coordinate System
- Origin (0,0) is the top-left of the canvas.
- +x to the right, +y downward.
- All positions are in canvas pixels.

---

## 2. Game Objects

### 2.1 Ball
State:
- position: (x, y)
- velocity: (vx, vy)
- radius: r

Constraints:
- r > 0
- (vx, vy) must not both be 0.

### 2.2 Paddle
State:
- x (left position)
- y (fixed near bottom)
- width w
- height h

Constraints:
- Paddle must be clamped to canvas bounds:
  - x >= 0
  - x + w <= canvasWidth

### 2.3 Brick
State:
- position: (x, y)
- size: (bw, bh)
- alive: boolean

Bricks are arranged in a grid at initialization.

---

## 3. Game States
- RUNNING
- GAME_OVER
- CLEAR

Transitions:
- RUNNING -> GAME_OVER: Ball crosses bottom boundary after paddle miss.
- RUNNING -> CLEAR: All bricks are destroyed.
- Once GAME_OVER or CLEAR, the game loop must stop updating motion/collisions.

---

## 4. Per-frame Update Order (Authoritative)
For each animation frame while RUNNING:
1) Apply input to paddle (mouse-driven), then clamp within bounds.
2) Move ball by velocity: x += vx, y += vy
3) Resolve wall collisions
4) Resolve paddle collision
5) Resolve brick collisions
6) Evaluate win/lose conditions
7) Render current state

Note:
- Collision resolution happens after movement in this v1.0 mechanic.

---

## 5. Collisions

### 5.1 Wall Collisions
Let canvas width = W, height = H.

- Left wall:
  - If (x - r) <= 0 then set x = r and invert vx.
- Right wall:
  - If (x + r) >= W then set x = W - r and invert vx.
- Top wall:
  - If (y - r) <= 0 then set y = r and invert vy.

### 5.2 Bottom Boundary (Lose Check)
- If (y - r) > H then the ball is fully below the canvas → GAME_OVER.
  - (Equivalent implementation: if y + r > H AND ball did not collide with paddle this frame, then GAME_OVER.)

### 5.3 Paddle Collision
Paddle rectangle:
- left = paddle.x
- right = paddle.x + paddle.w
- top = paddle.y
- bottom = paddle.y + paddle.h

A paddle hit occurs if, after movement, the ball overlaps the paddle region:
- (x is within [left, right]) AND (y + r is within [top, bottom])

On hit:
- Set y = top - r (prevent sticking)
- Invert vy (vy = -abs(vy))
- Optional (Allowed enhancement within v1.0):
  - Adjust vx based on hit position:
    - hitRatio = (x - (left + w/2)) / (w/2)  // range approx [-1, 1]
    - vx = vx + hitRatio * k
  - Keep overall speed roughly constant (do not explode speed).

### 5.4 Brick Collision (v1.0 simple rule)
A brick hit occurs if the ball center is inside the brick rectangle:
- brick.x < x < brick.x + bw
- brick.y < y < brick.y + bh
- and brick.alive == true

On hit:
- brick.alive = false
- Invert vy
- Only one brick may be destroyed per frame (stop after first hit).

Rationale:
- This is a simplified collision model for MVP.
- Corner/edge physics perfection is not required.

---

## 6. Win Condition
- If all bricks have alive == false, then CLEAR.

---

## 7. Render Rules (Minimal)
- Ball: filled circle
- Paddle: filled rectangle
- Brick: filled rectangle for alive bricks only
- Optional: text overlay for GAME_OVER / CLEAR

---

## 8. Allowed Variations (Still compliant)
- Brick collision can be improved later (AABB overlap, side detection), but must preserve:
  - brick toggles alive -> false on hit
  - consistent bounce behavior
  - "one brick per frame" rule unless mechanics are updated