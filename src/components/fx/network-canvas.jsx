import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/hooks/use-motion";

const LINK_DISTANCE = 150;
const POINTER_DISTANCE = 180;

function readColors() {
  const style = getComputedStyle(document.documentElement);
  return {
    line: style.getPropertyValue("--foreground").trim() || "#888",
    brand: style.getPropertyValue("--brand").trim() || "#6366f1",
    brand2: style.getPropertyValue("--brand-2").trim() || "#22d3ee",
  };
}

function createNodes(width, height) {
  const count = Math.min(90, Math.max(28, Math.round((width * height) / 15000)));
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    hub: i % 9 === 0, // a few larger nodes: gateways, agents
  }));
}

/**
 * A slow-drifting network with "transactions" travelling between nodes.
 * Theme-aware, pauses off-screen and in background tabs, and draws a single
 * still frame when the visitor prefers reduced motion.
 */
export function NetworkCanvas({ className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let nodes = [];
    let packets = [];
    let colors = readColors();
    let frame = 0;
    let running = false;
    let visible = true;
    let lastSpawn = 0;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      packets = [];
      if (!running) draw(performance.now());
    };

    const spawnPacket = () => {
      const a = nodes[Math.floor(Math.random() * nodes.length)];
      const near = nodes.filter((b) => b !== a && Math.hypot(a.x - b.x, a.y - b.y) < LINK_DISTANCE);
      if (!near.length) return;
      const b = near[Math.floor(Math.random() * near.length)];
      packets.push({ a, b, t: 0, speed: 0.006 + Math.random() * 0.008, alt: Math.random() < 0.35 });
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Links between nearby nodes.
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DISTANCE) {
            ctx.globalAlpha = (1 - d / LINK_DISTANCE) * 0.16;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Links to the pointer.
      ctx.strokeStyle = colors.brand;
      for (const n of nodes) {
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (d < POINTER_DISTANCE) {
          ctx.globalAlpha = (1 - d / POINTER_DISTANCE) * 0.45;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // Nodes.
      for (const n of nodes) {
        ctx.globalAlpha = n.hub ? 0.9 : 0.35;
        ctx.fillStyle = n.hub ? colors.brand : colors.line;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.hub ? 2.4 : 1.4, 0, Math.PI * 2);
        ctx.fill();
        if (n.hub) {
          ctx.globalAlpha = 0.12 + 0.08 * Math.sin(now / 700 + n.x);
          ctx.beginPath();
          ctx.arc(n.x, n.y, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Packets with a short glowing tail.
      for (const p of packets) {
        const color = p.alt ? colors.brand2 : colors.brand;
        for (let k = 0; k < 6; k++) {
          const t = Math.max(0, p.t - k * 0.025);
          const x = p.a.x + (p.b.x - p.a.x) * t;
          const y = p.a.y + (p.b.y - p.a.y) * t;
          ctx.globalAlpha = (1 - k / 6) * 0.85;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, 2 - k * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const step = (now) => {
      if (!running) return;
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      if (now - lastSpawn > 260) {
        spawnPacket();
        lastSpawn = now;
      }
      packets = packets.filter((p) => (p.t += p.speed) < 1);
      draw(now);
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      frame = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    viewObserver.observe(canvas);

    // Re-read colors when the theme class on <html> changes.
    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      if (!running) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
