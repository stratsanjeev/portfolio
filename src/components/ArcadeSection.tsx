import { useEffect, useRef, useState } from 'react';

const LETTER_PATTERNS: Record<string, string[]> = {
  H: ['1001', '1001', '1111', '1001', '1001'],
  E: ['1111', '1000', '1110', '1000', '1111'],
  L: ['1000', '1000', '1000', '1000', '1111'],
  O: ['1111', '1001', '1001', '1001', '1111'],
  W: ['10001', '10001', '10101', '11011', '10001'],
  R: ['1110', '1001', '1110', '1010', '1001'],
  D: ['1110', '1001', '1001', '1001', '1110'],
};

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
}

function buildHelloWorldBricks(canvasWidth: number): Brick[] {
  const bricks: Brick[] = [];
  const lines = [
    ['H', 'E', 'L', 'L', 'O'],
    ['W', 'O', 'R', 'L', 'D'],
  ];
  const cell = Math.max(8, Math.min(13, Math.floor(canvasWidth / 46)));
  const gap = 3;
  const letterGap = cell * 1.6;

  lines.forEach((letters, rowIdx) => {
    const totalCols = letters.reduce((acc, ch) => acc + LETTER_PATTERNS[ch][0].length, 0);
    const totalWidth =
      totalCols * (cell + gap) + (letters.length - 1) * letterGap;
    let cursorX = (canvasWidth - totalWidth) / 2;
    const startY = rowIdx === 0 ? 48 : 48 + 5 * (cell + gap) + cell * 2.2;

    letters.forEach((ch) => {
      const pat = LETTER_PATTERNS[ch];
      for (let r = 0; r < pat.length; r++) {
        for (let c = 0; c < pat[r].length; c++) {
          if (pat[r][c] === '1') {
            bricks.push({
              x: cursorX + c * (cell + gap),
              y: startY + r * (cell + gap),
              w: cell,
              h: cell,
              alive: true,
            });
          }
        }
      }
      cursorX += pat[0].length * (cell + gap) + letterGap;
    });
  });

  return bricks;
}

export function ArcadeSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');
  const [lives, setLives] = useState(3);
  const gameRef = useRef({
    running: false,
    paddleX: 300,
    paddleW: 110,
    ballX: 350,
    ballY: 360,
    vx: 3.4,
    vy: -3.8,
    bricks: [] as Brick[],
    lives: 3,
    keys: { left: false, right: false },
  });

  const resetGame = (startPlaying: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const g = gameRef.current;
    g.paddleW = Math.max(84, Math.min(125, w * 0.16));
    g.paddleX = (w - g.paddleW) / 2;
    g.ballX = w / 2;
    g.ballY = h - 75;
    g.vx = 3.5 * (Math.random() > 0.5 ? 1 : -1);
    g.vy = -3.9;
    g.bricks = buildHelloWorldBricks(w);
    g.lives = 3;
    g.running = startPlaying;
    setLives(3);
    setStatus(startPlaying ? 'playing' : 'idle');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = Math.min(760, parent.clientWidth);
      canvas.height = window.innerWidth < 640 ? 360 : 440;
      resetGame(false);
    };

    resize();
    window.addEventListener('resize', resize);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') gameRef.current.keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') gameRef.current.keys.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') gameRef.current.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') gameRef.current.keys.right = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let rafId = 0;
    const render = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const g = gameRef.current;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      if (g.running) {
        if (g.keys.left) g.paddleX -= 6.5;
        if (g.keys.right) g.paddleX += 6.5;
        g.paddleX = Math.max(8, Math.min(w - g.paddleW - 8, g.paddleX));

        g.ballX += g.vx;
        g.ballY += g.vy;

        if (g.ballX <= 7 || g.ballX >= w - 7) g.vx *= -1;
        if (g.ballY <= 7) g.vy *= -1;

        const paddleY = h - 30;
        if (
          g.ballY + 7 >= paddleY &&
          g.ballY - 7 <= paddleY + 10 &&
          g.ballX >= g.paddleX &&
          g.ballX <= g.paddleX + g.paddleW &&
          g.vy > 0
        ) {
          const hit = (g.ballX - (g.paddleX + g.paddleW / 2)) / (g.paddleW / 2);
          g.vx = hit * 4.8;
          g.vy = -Math.abs(g.vy);
        }

        for (const b of g.bricks) {
          if (!b.alive) continue;
          if (
            g.ballX + 6 > b.x &&
            g.ballX - 6 < b.x + b.w &&
            g.ballY + 6 > b.y &&
            g.ballY - 6 < b.y + b.h
          ) {
            b.alive = false;
            g.vy *= -1;
            break;
          }
        }

        if (g.bricks.every((b) => !b.alive)) {
          g.running = false;
          setStatus('won');
        }

        if (g.ballY > h + 12) {
          g.lives -= 1;
          setLives(g.lives);
          if (g.lives <= 0) {
            g.running = false;
            setStatus('lost');
          } else {
            g.ballX = g.paddleX + g.paddleW / 2;
            g.ballY = h - 55;
            g.vy = -3.8;
          }
        }
      }

      // Draw Bricks
      ctx.fillStyle = '#e8e4dc';
      for (const b of g.bricks) {
        if (b.alive) {
          ctx.beginPath();
          ctx.roundRect(b.x, b.y, b.w, b.h, 2);
          ctx.fill();
        }
      }

      // Draw Ball
      ctx.fillStyle = '#e8e4dc';
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, 7, 0, Math.PI * 2);
      ctx.fill();

      // Draw Paddle
      ctx.fillStyle = '#e8e4dc';
      ctx.beginPath();
      ctx.roundRect(g.paddleX, h - 30, g.paddleW, 10, 5);
      ctx.fill();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const g = gameRef.current;
    g.paddleX = Math.max(8, Math.min(canvas.width - g.paddleW - 8, x - g.paddleW / 2));
  };

  return (
    <section id="play" className="relative bg-[#050505] py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="border-b border-white/40 pb-1 text-sm font-medium text-zinc-200 sm:text-base">
            Break it if you can. It still ships.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5" aria-label={`Lives remaining: ${lives}`}>
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className={`h-2 w-2 rounded-full ${
                    dot < lives ? 'bg-[var(--accent)]' : 'bg-zinc-700'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => resetGame(true)}
              className="border border-white/25 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {status === 'playing' ? 'RESTART' : status === 'idle' ? 'PLAY' : 'PLAY AGAIN'}
            </button>
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-center">
          <canvas
            ref={canvasRef}
            role="application"
            aria-roledescription="brick breaker"
            onPointerMove={handlePointerMove}
            onClick={() => {
              if (status !== 'playing') resetGame(true);
            }}
            className="w-full max-w-[760px] cursor-crosshair touch-none"
          />

          {(status === 'won' || status === 'lost') && (
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent)]">
              {status === 'won' ? 'All bricks cleared — clean build.' : 'Out of lives — click PLAY AGAIN.'}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
