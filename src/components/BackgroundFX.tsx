import { useEffect, useRef, useState, useCallback } from "react";
import { Sparkles, SparklesIcon } from "lucide-react";

/**
 * BackgroundFX — GPU-friendly canvas particle field with cursor reactivity.
 *
 * Customizable parameters (props):
 *  - particleCount      number of particles (auto-scaled on mobile)
 *  - speed              base drift speed (px/frame at 60fps)
 *  - colorPalette       array of CSS colors used for particles
 *  - linkDistance       max px distance to draw a connecting line
 *  - interactionRadius  cursor influence radius in px
 *  - interactionForce   strength of cursor push (0..1)
 *  - blur               canvas blur in px (0 disables, costs perf)
 *
 * Accessibility:
 *  - Respects `prefers-reduced-motion` (pauses motion, static dots).
 *  - Floating toggle button lets the user disable the FX entirely.
 *  - Preference is persisted in localStorage under `fx:enabled`.
 *  - Decorative only — marked aria-hidden, not in tab order.
 */
export type BackgroundFXProps = {
  particleCount?: number;
  speed?: number;
  colorPalette?: string[];
  linkDistance?: number;
  interactionRadius?: number;
  interactionForce?: number;
  blur?: number;
};

const STORAGE_KEY = "fx:enabled";

export function BackgroundFX({
  particleCount = 90,
  speed = 0.35,
  colorPalette = [
    "oklch(0.82 0.16 210)", // primary cyan
    "oklch(0.65 0.22 30)",  // accent ember
    "oklch(0.97 0.01 250)", // foreground
  ],
  linkDistance = 130,
  interactionRadius = 140,
  interactionForce = 0.04,
  blur = 0,
}: BackgroundFXProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointer = useRef({ x: -9999, y: -9999, active: false });

  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === "1";
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const toggle = useCallback(() => {
    setEnabled((v) => {
      const next = !v;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scale particle count for small screens — cheaper on mobile.
    const isSmall = window.innerWidth < 768;
    const count = Math.round(particleCount * (isSmall ? 0.45 : 1));

    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string };
    let particles: P[] = [];
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        r: Math.random() * 1.6 + 0.6,
        c: colorPalette[Math.floor(Math.random() * colorPalette.length)],
      }));
    };

    resize();
    spawn();

    const onResize = () => {
      resize();
      spawn();
    };
    window.addEventListener("resize", onResize);

    const onMove = (e: PointerEvent) => {
      pointer.current.x = e.clientX;
      pointer.current.y = e.clientY;
      pointer.current.active = true;
    };
    const onLeave = () => {
      pointer.current.active = false;
      pointer.current.x = -9999;
      pointer.current.y = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    let lastT = performance.now();

    const tick = (t: number) => {
      const dt = Math.min(2, (t - lastT) / 16.67); // frame-normalized
      lastT = t;

      ctx.clearRect(0, 0, width, height);

      // Update + draw particles
      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Cursor influence — gentle push away
          if (pointer.current.active) {
            const dx = p.x - pointer.current.x;
            const dy = p.y - pointer.current.y;
            const d2 = dx * dx + dy * dy;
            const r2 = interactionRadius * interactionRadius;
            if (d2 < r2 && d2 > 0.01) {
              const f = (1 - d2 / r2) * interactionForce;
              p.vx += (dx / Math.sqrt(d2)) * f;
              p.vy += (dy / Math.sqrt(d2)) * f;
            }
          }

          // Soft damping + speed cap
          p.vx *= 0.995;
          p.vy *= 0.995;

          // Wrap edges
          if (p.x < -10) p.x = width + 10;
          else if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          else if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.fillStyle = p.c;
        ctx.globalAlpha = 0.55;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connecting lines (O(n^2) but n is small)
      ctx.lineWidth = 0.6;
      const ld2 = linkDistance * linkDistance;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < ld2) {
            const alpha = (1 - d2 / ld2) * 0.18;
            ctx.strokeStyle = "oklch(0.82 0.16 210)";
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    // Pause when tab is hidden — saves battery.
    const onVis = () => {
      if (document.hidden && rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      } else if (!document.hidden && rafRef.current == null) {
        lastT = performance.now();
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled, particleCount, speed, colorPalette, linkDistance, interactionRadius, interactionForce]);

  return (
    <>
      {enabled && (
        <canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 size-full"
          style={{ filter: blur > 0 ? `blur(${blur}px)` : undefined }}
        />
      )}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={enabled ? "Disable background animation" : "Enable background animation"}
        title={enabled ? "Disable background animation" : "Enable background animation"}
        className="fixed bottom-5 right-5 z-50 inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/80 backdrop-blur-md text-muted-foreground hover:text-primary hover:border-primary/60 transition shadow-[var(--shadow-card)]"
      >
        {enabled ? <Sparkles className="size-4" /> : <SparklesIcon className="size-4 opacity-40" />}
      </button>
    </>
  );
}

export default BackgroundFX;
