import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Position {
    x: number;
    y: number;
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;

const SnakeGame: React.FC = () => {
    const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
    const [food, setFood] = useState<Position>({ x: 15, y: 15 });
    const [direction, setDirection] = useState<Direction>('RIGHT');
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);
    const directionRef = useRef<Direction>(direction);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const generateFood = useCallback((): Position => {
        let newFood: Position;
        do {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE),
            };
        } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        return newFood;
    }, [snake]);

    const resetGame = useCallback(() => {
        setSnake([{ x: 10, y: 10 }]);
        setFood({ x: 15, y: 15 });
        setDirection('RIGHT');
        directionRef.current = 'RIGHT';
        setGameOver(false);
        setScore(0);
        setIsPaused(false);
        setGameStarted(true);
    }, []);

    const moveSnake = useCallback(() => {
        if (gameOver || isPaused || !gameStarted) return;

        setSnake(prevSnake => {
            const head = { ...prevSnake[0] };
            const currentDirection = directionRef.current;

            switch (currentDirection) {
                case 'UP':
                    head.y -= 1;
                    break;
                case 'DOWN':
                    head.y += 1;
                    break;
                case 'LEFT':
                    head.x -= 1;
                    break;
                case 'RIGHT':
                    head.x += 1;
                    break;
            }

            // Check wall collision
            if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
                setGameOver(true);
                return prevSnake;
            }

            // Check self collision
            if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
                setGameOver(true);
                return prevSnake;
            }

            const newSnake = [head, ...prevSnake];

            // Check food collision
            if (head.x === food.x && head.y === food.y) {
                setScore(prev => prev + 10);
                setFood(generateFood());
            } else {
                newSnake.pop();
            }

            return newSnake;
        });
    }, [food, gameOver, isPaused, gameStarted, generateFood]);

    // Game loop
    useEffect(() => {
        if (!gameStarted || gameOver || isPaused) return;

        const gameInterval = setInterval(moveSnake, INITIAL_SPEED);
        return () => clearInterval(gameInterval);
    }, [moveSnake, gameStarted, gameOver, isPaused]);

    // Keyboard controls
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                e.preventDefault();
            }

            if (e.key === ' ') {
                if (gameOver) {
                    resetGame();
                } else if (gameStarted) {
                    setIsPaused(prev => !prev);
                } else {
                    setGameStarted(true);
                }
                return;
            }

            if (gameOver || isPaused || !gameStarted) return;

            const currentDir = directionRef.current;

            switch (e.key) {
                case 'ArrowUp':
                    if (currentDir !== 'DOWN') {
                        setDirection('UP');
                        directionRef.current = 'UP';
                    }
                    break;
                case 'ArrowDown':
                    if (currentDir !== 'UP') {
                        setDirection('DOWN');
                        directionRef.current = 'DOWN';
                    }
                    break;
                case 'ArrowLeft':
                    if (currentDir !== 'RIGHT') {
                        setDirection('LEFT');
                        directionRef.current = 'LEFT';
                    }
                    break;
                case 'ArrowRight':
                    if (currentDir !== 'LEFT') {
                        setDirection('RIGHT');
                        directionRef.current = 'RIGHT';
                    }
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [gameOver, isPaused, gameStarted, resetGame]);

    // Canvas rendering
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear canvas
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, GRID_SIZE * CELL_SIZE, GRID_SIZE * CELL_SIZE);

        // Draw grid
        ctx.strokeStyle = '#2d2d44';
        for (let i = 0; i <= GRID_SIZE; i++) {
            ctx.beginPath();
            ctx.moveTo(i * CELL_SIZE, 0);
            ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i * CELL_SIZE);
            ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE);
            ctx.stroke();
        }

        // Draw food
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(
            food.x * CELL_SIZE + CELL_SIZE / 2,
            food.y * CELL_SIZE + CELL_SIZE / 2,
            CELL_SIZE / 2 - 2,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Draw snake
        snake.forEach((segment, index) => {
            const gradient = ctx.createRadialGradient(
                segment.x * CELL_SIZE + CELL_SIZE / 2,
                segment.y * CELL_SIZE + CELL_SIZE / 2,
                0,
                segment.x * CELL_SIZE + CELL_SIZE / 2,
                segment.y * CELL_SIZE + CELL_SIZE / 2,
                CELL_SIZE / 2
            );

            if (index === 0) {
                gradient.addColorStop(0, '#4ade80');
                gradient.addColorStop(1, '#22c55e');
            } else {
                gradient.addColorStop(0, '#22c55e');
                gradient.addColorStop(1, '#16a34a');
            }

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(
                segment.x * CELL_SIZE + 1,
                segment.y * CELL_SIZE + 1,
                CELL_SIZE - 2,
                CELL_SIZE - 2,
                4
            );
            ctx.fill();
        });

    }, [snake, food]);

    return (
        <div className="flex flex-col items-center justify-center p-4 bg-gray-900 min-h-full">
            <h2 className="text-2xl font-bold text-white mb-4">Had</h2>

            <div className="mb-4 flex items-center gap-6">
                <span className="text-lg text-gray-300">
                    Skore: <span className="font-bold text-green-400">{score}</span>
                </span>
                {isPaused && gameStarted && !gameOver && (
                    <span className="text-yellow-400 font-semibold">PAUZA</span>
                )}
            </div>

            <div className="relative">
                <canvas
                    ref={canvasRef}
                    width={GRID_SIZE * CELL_SIZE}
                    height={GRID_SIZE * CELL_SIZE}
                    className="border-4 border-gray-700 rounded-lg shadow-2xl"
                />

                {!gameStarted && !gameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 rounded-lg">
                        <p className="text-white text-xl mb-4">Stiskni MEZERNIK pro start</p>
                        <p className="text-gray-400 text-sm">Ovladani: sipky</p>
                    </div>
                )}

                {gameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 rounded-lg">
                        <p className="text-red-500 text-3xl font-bold mb-2">KONEC HRY</p>
                        <p className="text-white text-xl mb-4">Skore: {score}</p>
                        <button
                            onClick={resetGame}
                            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
                        >
                            Hrat znovu
                        </button>
                        <p className="text-gray-400 text-sm mt-2">nebo stiskni MEZERNIK</p>
                    </div>
                )}
            </div>

            <div className="mt-6 text-gray-400 text-sm text-center">
                <p>Ovladani: Sipky pro pohyb, MEZERNIK pro pauzu</p>
            </div>

            {/* Mobile controls */}
            <div className="mt-4 grid grid-cols-3 gap-2 md:hidden">
                <div />
                <button
                    onClick={() => {
                        if (directionRef.current !== 'DOWN') {
                            setDirection('UP');
                            directionRef.current = 'UP';
                        }
                    }}
                    className="p-4 bg-gray-700 rounded-lg text-white text-2xl"
                >
                    ↑
                </button>
                <div />
                <button
                    onClick={() => {
                        if (directionRef.current !== 'RIGHT') {
                            setDirection('LEFT');
                            directionRef.current = 'LEFT';
                        }
                    }}
                    className="p-4 bg-gray-700 rounded-lg text-white text-2xl"
                >
                    ←
                </button>
                <button
                    onClick={() => {
                        if (gameOver) resetGame();
                        else if (gameStarted) setIsPaused(prev => !prev);
                        else setGameStarted(true);
                    }}
                    className="p-4 bg-gray-600 rounded-lg text-white text-sm"
                >
                    {gameOver ? 'Znovu' : isPaused ? 'Pokrac.' : gameStarted ? 'Pauza' : 'Start'}
                </button>
                <button
                    onClick={() => {
                        if (directionRef.current !== 'LEFT') {
                            setDirection('RIGHT');
                            directionRef.current = 'RIGHT';
                        }
                    }}
                    className="p-4 bg-gray-700 rounded-lg text-white text-2xl"
                >
                    →
                </button>
                <div />
                <button
                    onClick={() => {
                        if (directionRef.current !== 'UP') {
                            setDirection('DOWN');
                            directionRef.current = 'DOWN';
                        }
                    }}
                    className="p-4 bg-gray-700 rounded-lg text-white text-2xl"
                >
                    ↓
                </button>
                <div />
            </div>
        </div>
    );
};

export default SnakeGame;
