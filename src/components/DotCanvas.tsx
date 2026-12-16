import { useEffect, useRef } from "react";

export type DotShape = { image: string } | { text: string };

type Props = {
  /** Passe um array estável (definido fora do componente) */
  shapes: DotShape[];
  /** true = pontos coloridos (roxo → coral); false = cor do texto, turquesa só perto do mouse */
  colored?: boolean;
  className?: string;
};

type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; a: number; ta: number };

const STEP = 6;

/** Converte um token "H S% L%" do tema em RGB, para os pontos seguirem a paleta do CSS */
const token = (el: Element, name: string) => {
  const [h, s, l] = getComputedStyle(el).getPropertyValue(name).split(/\s+/).filter(Boolean).map(parseFloat);
  const k = (n: number) => (n + h / 30) % 12;
  const c = (s / 100) * Math.min(l / 100, 1 - l / 100);
  return [0, 8, 4].map((n) => Math.round(255 * (l / 100 - c * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))));
};
const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, Math.max(0, t)))).join(",")})`;

/** Desenho em retícula que muda de forma e reage ao mouse. Decorativo. */
const DotCanvas = ({ shapes, colored = true, className }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, timer = 0, index = 0, visible = true, alive = true;
    let particles: P[] = [];
    let targets: [number, number][][] = [];
    const trail: { x: number; y: number; life: number }[] = [];
    const mouse = { x: -999, y: -999 };

    const loadImage = (src: string) =>
      new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.src = src;
      });

    let main = [0, 0, 0], second = [0, 0, 0], ink = [0, 0, 0];

    const sample = async (shape: DotShape): Promise<[number, number][]> => {
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      if ("image" in shape) {
        const img = await loadImage(shape.image);
        const size = Math.min(w, h) * 0.9;
        o.drawImage(img, (w - size) / 2, (h - size) / 2, size, size);
      } else {
        const words = shape.text.split(" ");
        let size = Math.min(150, h / (words.length + 0.4));
        const font = () => `800 ${size}px 'Inter Variable', sans-serif`;
        o.font = font();
        const widest = Math.max(...words.map((t) => o.measureText(t).width));
        if (widest > w * 0.94) size *= (w * 0.94) / widest;
        o.font = font();
        o.textAlign = "center";
        o.textBaseline = "middle";
        words.forEach((t, i) => o.fillText(t, w / 2, h / 2 + (i - (words.length - 1) / 2) * size * 1.02));
      }
      const data = o.getImageData(0, 0, w, h).data;
      const points: [number, number][] = [];
      for (let y = STEP / 2; y < h; y += STEP)
        for (let x = STEP / 2; x < w; x += STEP)
          if (data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 80) points.push([x, y]);
      return points;
    };

    const morph = (i: number) => {
      const points = targets[i];
      if (!points) return;
      while (particles.length < points.length) {
        const x = Math.random() * w, y = Math.random() * h;
        particles.push({ x, y, vx: 0, vy: 0, tx: x, ty: y, a: 0, ta: 1 });
      }
      const order = [...points].sort(() => Math.random() - 0.5);
      particles.forEach((p, k) => {
        const t = order[k];
        if (t) {
          [p.tx, p.ty] = t;
          p.ta = 1;
        } else {
          p.tx = Math.random() * w;
          p.ty = Math.random() * h;
          p.ta = k % 6 === 0 ? 0.25 : 0;
        }
        if (reduced) {
          p.x = p.tx;
          p.y = p.ty;
          p.a = t ? 1 : 0;
        } else {
          p.vx += (Math.random() - 0.5) * 14;
          p.vy += (Math.random() - 0.5) * 14;
        }
      });
    };

    const draw = () => {
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, w, h);

      // Rastro do mouse: manchas de pontos que crescem e somem
      for (const t of trail) {
        const R = 90;
        for (let y = Math.floor((t.y - R) / 12) * 12; y < t.y + R; y += 12) {
          for (let x = Math.floor((t.x - R) / 12) * 12; x < t.x + R; x += 12) {
            const d = Math.hypot(x - t.x, y - t.y);
            if (d > R) continue;
            const s = (1 - d / R) * t.life;
            ctx.globalAlpha = s * 0.55;
            ctx.fillStyle = mix(second, main, d / R);
            ctx.beginPath();
            ctx.arc(x, y, s * 5.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      for (const p of particles) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        const near = d < 110 ? 1 - d / 110 : 0;
        if (!reduced) {
          if (near) {
            p.vx += (dx / (d || 1)) * near * 2.6;
            p.vy += (dy / (d || 1)) * near * 2.6;
          }
          p.vx = (p.vx + (p.tx - p.x) * 0.018) * 0.84;
          p.vy = (p.vy + (p.ty - p.y) * 0.018) * 0.84;
          p.x += p.vx;
          p.y += p.vy;
          p.a += (p.ta - p.a) * 0.05;
        }
        ctx.globalAlpha = p.a;
        ctx.fillStyle = colored ? mix(main, second, p.x / w + near) : mix(ink, second, near * 1.6);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.4 + near * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.035;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const setup = async () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.round(rect.width);
      h = Math.round(rect.height);
      if (!w || !h) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      await document.fonts.load("800 80px 'Inter Variable'");
      const next = await Promise.all(shapes.map(sample));
      if (!alive) return;
      targets = next;
      main = token(canvas, "--primary");
      second = token(canvas, "--brand-2");
      ink = token(canvas, "--foreground");
      particles = [];
      morph(index);
      draw();
    };

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (!reduced && mouse.x > -60 && mouse.x < w + 60 && mouse.y > -60 && mouse.y < h + 60) {
        const last = trail[trail.length - 1];
        if (!last || Math.hypot(last.x - mouse.x, last.y - mouse.y) > 22) trail.push({ x: mouse.x, y: mouse.y, life: 1 });
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && targets.length) draw();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    let resizeTimer = 0;
    let lastWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastWidth) return; // barra do navegador no celular
      lastWidth = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 200);
    };

    setup();
    if (!reduced && shapes.length > 1) {
      timer = window.setInterval(() => {
        if (!visible) return;
        index = (index + 1) % shapes.length;
        morph(index);
      }, 3600);
    }
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearInterval(timer);
      clearTimeout(resizeTimer);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [shapes, colored]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};

export default DotCanvas;
