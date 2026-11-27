import { useEffect, useRef, useState, useCallback } from "react";

const GRID = 20;
const CELL = 20;
const BOARD = GRID * CELL;
const INITIAL_SPEED = 150;

function Snake() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);

  const state = useRef({
    snake: [{ x: 10, y: 10 }],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    food: { x: 5, y: 5 },
    speed: INITIAL_SPEED,
    lastTime: 0,
  });

  const placeFood = useCallback(() => {
    const s = state.current;
    let pos;
    do {
      pos = {
        x: Math.floor(Math.random() * GRID),
        y: Math.floor(Math.random() * GRID),
      };
    } while (s.snake.some((seg) => seg.x === pos.x && seg.y === pos.y));
    s.food = pos;
  }, []);

  const reset = useCallback(() => {
    const s = state.current;
    s.snake = [{ x: 10, y: 10 }];
    s.dir = { x: 1, y: 0 };
    s.nextDir = { x: 1, y: 0 };
    s.speed = INITIAL_SPEED;
    s.lastTime = 0;
    setScore(0);
    setGameOver(false);
    setStarted(true);
    placeFood();
  }, [placeFood]);

  const handleKey = useCallback(
    (e) => {
      const s = state.current;
      switch (e.key) {
        case "ArrowUp":
        case "w":
          if (s.dir.y !== 1) s.nextDir = { x: 0, y: -1 };
          break;
        case "ArrowDown":
        case "s":
          if (s.dir.y !== -1) s.nextDir = { x: 0, y: 1 };
          break;
        case "ArrowLeft":
        case "a":
          if (s.dir.x !== 1) s.nextDir = { x: -1, y: 0 };
          break;
        case "ArrowRight":
        case "d":
          if (s.dir.x !== -1) s.nextDir = { x: 1, y: 0 };
          break;
        default:
          return;
      }
      e.preventDefault();
    },
    []
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => {
    if (!started || gameOver) return;
    let frameId;

    const tick = (now) => {
      const s = state.current;
      if (now - s.lastTime >= s.speed) {
        s.lastTime = now;
        s.dir = s.nextDir;

        const head = s.snake[0];
        const newHead = {
          x: (head.x + s.dir.x + GRID) % GRID,
          y: (head.y + s.dir.y + GRID) % GRID,
        };

        // Self collision
        if (s.snake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameOver(true);
          return;
        }

        s.snake.unshift(newHead);

        // Eat food
        if (newHead.x === s.food.x && newHead.y === s.food.y) {
          setScore((sc) => sc + 10);
          s.speed = Math.max(60, s.speed - 2);
          placeFood();
        } else {
          s.snake.pop();
        }
      }

      draw();
      frameId = requestAnimationFrame(tick);
    };

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const s = state.current;

      // Background
      ctx.fillStyle = "#1a1a2e";
      ctx.fillRect(0, 0, BOARD, BOARD);

      // Grid lines (subtle)
      ctx.strokeStyle = "#16213e";
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= GRID; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL, 0);
        ctx.lineTo(i * CELL, BOARD);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * CELL);
        ctx.lineTo(BOARD, i * CELL);
        ctx.stroke();
      }

      // Food
      ctx.fillStyle = "#e94560";
      ctx.beginPath();
      ctx.arc(
        s.food.x * CELL + CELL / 2,
        s.food.y * CELL + CELL / 2,
        CELL / 2 - 2,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Snake
      s.snake.forEach((seg, i) => {
        const brightness = 1 - i * 0.02;
        ctx.fillStyle = i === 0 ? "#4ecca3" : `rgba(78, 204, 163, ${brightness})`;
        ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2);
      });
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, gameOver, placeFood]);

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold text-white">Snake</h1>
      <p className="text-green-400 text-lg font-mono">Score: {score}</p>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={BOARD}
          height={BOARD}
          className="rounded-lg border-2 border-green-800"
        />

        {!started && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-lg">
            <button
              onClick={reset}
              className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-3 rounded-lg text-xl transition-colors"
            >
              Start Game
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/70 rounded-lg">
            <p className="text-red-500 text-3xl font-bold">Game Over</p>
            <p className="text-white text-lg">Score: {score}</p>
            <button
              onClick={reset}
              className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-2 rounded-lg transition-colors"
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      <p className="text-gray-400 text-sm">
        Arrow keys or WASD to move
      </p>
    </div>
  );
}

export default Snake;   