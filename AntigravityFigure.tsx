import { useEffect, useRef } from "react";

interface AntigravityFigureProps {
  className?: string;
  /** Vertical position of the figure centre (0..1 of canvas height) */
  centerY?: number;
  /** Size multiplier of the figure */
  scale?: number;
  /** Quality / particle density multiplier */
  density?: number;
}

interface Point {
  x: number;
  y: number;
  z: number;
  hue: number;
  seed: number;
}

interface Spark {
  x: number;
  y: number;
  vy: number;
  life: number;
  size: number;
  hue: number;
  phase: number;
}

const KNOT_P = 2;
const KNOT_Q = 3;

/** Points of a torus knot with a volumetric jitter, so it looks like a glowing solid */
function buildKnot(count: number): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const r = Math.cos(KNOT_Q * t) * 0.5 + 1.8;
    const cx = r * Math.cos(KNOT_P * t);
    const cy = r * Math.sin(KNOT_P * t);
    const cz = -Math.sin(KNOT_Q * t) * 1.1;

    const u = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const rad = Math.cbrt(Math.random()) * 0.3;
    const s = Math.sqrt(1 - u * u);

    pts.push({
      x: cx + rad * s * Math.cos(phi),
      y: cy + rad * s * Math.sin(phi),
      z: cz + rad * u,
      hue: 185 + (i / count) * 130,
      seed: Math.random() * 1000,
    });
  }
  return pts;
}

export default function AntigravityFigure({
  className = "",
  centerY = 0.5,
  scale = 1,
  density = 1,
}: AntigravityFigureProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = buildKnot(Math.round(1800 * density));
    const ringCount = Math.round(260 * density);
    const sparks: Spark[] = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    let width = 0;
    let height = 0;
    let raf = 0;
    let last = performance.now();
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer);

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - startTime) / 1000;

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      const scrollFactor = window.scrollY / Math.max(1, window.innerHeight);

      const cx = width * 0.5;
      const cy = height * centerY;
      const unit = Math.min(width, height) * 0.13 * scale;

      const ry = t * 0.32 + mouse.x * 0.6 + scrollFactor * 1.4;
      const rx = 0.42 + Math.sin(t * 0.45) * 0.12 + mouse.y * 0.35;
      const lift = Math.sin(t * 1.3) * 0.18; // levitation bob

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const p = 7 / (7 - z2);
        return { sx: cx + x1 * unit * p, sy: cy + (y1 + lift) * unit * p, depth: z2, p };
      };

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      // Ground halo: the figure "hovers" above it, so the halo shrinks with height
      const groundY = cy + unit * 3.1;
      const haloStrength = Math.max(0.12, 0.55 - lift * 1.2);
      ctx.save();
      ctx.translate(cx, groundY);
      ctx.scale(1, 0.2);
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, unit * 2.6);
      halo.addColorStop(0, `rgba(103, 232, 249, ${haloStrength * 0.6})`);
      halo.addColorStop(0.5, `rgba(168, 85, 247, ${haloStrength * 0.25})`);
      halo.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, unit * 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Orbit ring of particles around the figure (the "field")
      for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2 + t * 0.18;
        const rr = 3.4 + Math.sin(a * 3 + t) * 0.12;
        const q = project(Math.cos(a) * rr, Math.sin(a * 2) * 0.05, Math.sin(a) * rr);
        const d = (q.depth + 3) / 6;
        const alpha = 0.15 + Math.min(1, Math.max(0, d)) * 0.5;
        ctx.fillStyle = `hsla(${200 + Math.sin(a) * 30}, 100%, 75%, ${alpha})`;
        const r = 0.9 * q.p;
        ctx.fillRect(q.sx - r / 2, q.sy - r / 2, r, r);
      }

      // Main knot
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const wob = Math.sin(t * 1.5 + p.seed) * 0.035;
        const q = project(p.x, p.y + wob, p.z);
        const d = Math.min(1, Math.max(0, (q.depth + 2.6) / 5.2));
        const alpha = 0.22 + d * 0.78;
        const hue = (p.hue + t * 5) % 360;
        ctx.fillStyle = `hsla(${hue}, 95%, ${60 + d * 22}%, ${alpha})`;
        const r = (0.6 + d * 0.9) * q.p;
        ctx.fillRect(q.sx - r / 2, q.sy - r / 2, r, r);
      }

      // Rising anti-gravity sparks
      if (!reduceMotion && sparks.length < 220 * density && Math.random() < 0.85 * density) {
        sparks.push({
          x: cx + (Math.random() - 0.5) * unit * 3.6,
          y: groundY + Math.random() * unit * 0.2,
          vy: -(40 + Math.random() * 80),
          life: 1,
          size: 0.8 + Math.random() * 1.8,
          hue: 180 + Math.random() * 120,
          phase: Math.random() * Math.PI * 2,
        });
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= dt * 0.32;
        s.y += s.vy * dt;
        s.vy *= 0.995;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const x = s.x + Math.sin(t * 2 + s.phase) * 10 * (1 - s.life);
        const fade = Math.sin(s.life * Math.PI);
        ctx.fillStyle = `hsla(${s.hue}, 100%, 78%, ${fade * 0.85})`;
        ctx.beginPath();
        ctx.arc(x, s.y, s.size * (0.6 + s.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      if (!reduceMotion) {
        raf = requestAnimationFrame(frame);
      }
    };

    if (reduceMotion) {
      frame(performance.now());
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [centerY, scale, density]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
