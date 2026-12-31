import React, { useEffect, useRef } from "react";

const WIDTH = 440;
const HEIGHT = 370;
const STEPS = 12;
const TRAIL = 5;
const STEP_MS = 130;
const MAX_WALKERS = 9;
const GAP_X = 28;
const GAP_Y = 14;
const BAR_X = 24 + STEPS * GAP_X + 14;
const BAR_MAX = 60;

const nodeX = (step: number) => 24 + step * GAP_X;
const nodeY = (step: number, ups: number) => HEIGHT / 2 + (step - 2 * ups) * GAP_Y;

/** Expected share of paths ending on each node, used to seed the bars. */
const binomial = () => {
  const row = [1];
  for (let k = 0; k < STEPS; k++) row.push((row[k] * (STEPS - k)) / (k + 1));
  return row;
};

/**
 * A binomial lattice, the structure behind the option pricing project. Random
 * paths run left to right and stack up as bars where they finish. The pointer's
 * height sets the odds of an up move.
 */
export default function Lattice() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = WIDTH * ratio;
    canvas.height = HEIGHT * ratio;
    ctx.scale(ratio, ratio);

    let upOdds = 0.5;
    let walkers: { start: number; ups: number[] }[] = [];
    let counts = binomial();
    let lastSpawn = 0;
    let frame = 0;

    const newPath = () => {
      const ups = [0];
      for (let i = 0; i < STEPS; i++) {
        ups.push(ups[i] + (Math.random() < upOdds ? 1 : 0));
      }
      return ups;
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      ctx.strokeStyle = "rgba(157, 187, 147, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < STEPS; i++) {
        for (let j = 0; j <= i; j++) {
          for (const next of [j, j + 1]) {
            ctx.moveTo(nodeX(i), nodeY(i, j));
            ctx.lineTo(nodeX(i + 1), nodeY(i + 1, next));
          }
        }
      }
      ctx.stroke();

      ctx.fillStyle = "rgba(176, 169, 149, 0.55)";
      for (let i = 0; i <= STEPS; i++) {
        for (let j = 0; j <= i; j++) {
          ctx.beginPath();
          ctx.arc(nodeX(i), nodeY(i, j), 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const peak = Math.max(...counts);
      ctx.fillStyle = "rgba(157, 187, 147, 0.75)";
      counts.forEach((count, j) => {
        ctx.fillRect(BAR_X, nodeY(STEPS, j) - 4, (count / peak) * BAR_MAX, 8);
      });

      ctx.lineCap = "round";
      for (const { start, ups } of walkers) {
        const position = (now - start) / STEP_MS;
        for (let i = 0; i < STEPS; i++) {
          const age = position - i;
          if (age <= 0 || age > TRAIL) continue;
          const part = Math.min(age, 1);
          const [x0, y0] = [nodeX(i), nodeY(i, ups[i])];
          const [x1, y1] = [nodeX(i + 1), nodeY(i + 1, ups[i + 1])];
          ctx.strokeStyle = `rgba(237, 230, 216, ${0.9 * (1 - age / TRAIL)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x0 + (x1 - x0) * part, y0 + (y1 - y0) * part);
          ctx.stroke();
        }
      }
    };

    const tick = (now: number) => {
      if (now - lastSpawn > 260 && walkers.length < MAX_WALKERS) {
        walkers.push({ start: now, ups: newPath() });
        lastSpawn = now;
      }
      walkers = walkers.filter(({ start, ups }) => {
        if (now - start < (STEPS + TRAIL) * STEP_MS) return true;
        // Old paths fade out of the bars so they follow the current odds.
        counts = counts.map((count) => count * 0.94);
        counts[ups[STEPS]] += 250;
        return false;
      });
      draw(now);
      frame = requestAnimationFrame(tick);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(0);
      return;
    }

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const height = 1 - (event.clientY - box.top) / box.height;
      upOdds = Math.min(0.85, Math.max(0.15, height));
    };
    const onLeave = () => {
      upOdds = 0.5;
    };

    // Only animate while the canvas is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        walkers = [];
        frame = requestAnimationFrame(tick);
      }
    });

    observer.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden="true" className="aspect-[44/37] w-full" />
  );
}
