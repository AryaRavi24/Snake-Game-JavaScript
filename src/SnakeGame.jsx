import { useEffect, useRef, useState } from "react";

export default function SnakeGame() {
  const canvasRef = useRef(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  // Game settings
  const tileSize = 20;
  const canvasWidth = 400;
  const canvasHeight = 400;

  // Snake state
  let snake = [{ x: 200, y: 200 }];
  let dx = tileSize;
  let dy = 0;

  // Food position
  let food = {
    x: Math.floor(Math.random() * (canvasWidth / tileSize)) * tileSize,
    y: Math.floor(Math.random() * (canvasHeight / tileSize)) * tileSize,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    let gameInterval = setInterval(updateGame, 100);

    function updateGame() {
      if (gameOver) return;

      // Move snake
      const head = { x: snake[0].x + dx, y: snake[0].y + dy };
      snake.unshift(head);

      // Check wall collision
      if (
        head.x < 0 ||
        head.x >= canvasWidth ||
        head.y < 0 ||
        head.y >= canvasHeight
      ) {
        setGameOver(true);
      }

      // Check self collision
      for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
          setGameOver(true);
        }
      }

      // Food eaten
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 1);

        // Generate new food
        food = {
          x:
            Math.floor(Math.random() * (canvasWidth / tileSize)) * tileSize,
          y:
            Math.floor(Math.random() * (canvasHeight / tileSize)) * tileSize,
        };
      } else {
        snake.pop();
      }

      drawGame();
    }

    function drawGame() {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Draw food
        ctx.beginPath();
        ctx.arc(food.x, food.y, 8, 0, Math.PI * 2);  // x, y, radius
        ctx.fillStyle = "red";
        ctx.fill();


      // Draw snake
      ctx.fillStyle = "green";
      snake.forEach((part) => {
               const radius = 10;
                ctx.beginPath();
                ctx.arc(part.x + radius, part.y + radius, radius, 0, Math.PI * 2);
                ctx.fill();
      });
    }

    // Keyboard movement
    function handleKey(e) {
      if (e.key === "ArrowUp" && dy === 0) {
        dx = 0;
        dy = -tileSize;
      }
      if (e.key === "ArrowDown" && dy === 0) {
        dx = 0;
        dy = tileSize;
      }
      if (e.key === "ArrowLeft" && dx === 0) {
        dx = -tileSize;
        dy = 0;
      }
      if (e.key === "ArrowRight" && dx === 0) {
        dx = tileSize;
        dy = 0;
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      clearInterval(gameInterval);
      window.removeEventListener("keydown", handleKey);
    };
  }, [gameOver]);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-gray-900 h-screen text-white relative">
      {/* <h1 className="text-3xl font-bold">Snake Game</h1> */}
      <p className="text-xl">Score: {score}</p>


      <canvas
        ref={canvasRef}
        className="border border-gray-500 rounded-md mt-10"
      ></canvas>

            {gameOver && <p className="text-red-400 text-xl absolute top-70">Game Over!</p>}

    </div>
  );
}
