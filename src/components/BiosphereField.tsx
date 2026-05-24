"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background — a living vertical farm rendered as a field of light. Faint
 * vertical grow-columns rise across the canvas; nutrient droplets travel UP each
 * column (water and minerals climbing to the canopy), and at intervals a leaf-node
 * blooms — a small radius of green light that swells and fades as a plant grows and
 * is harvested. Behind it all, soft magenta grow-light glows breathe in and out,
 * and pollen-like motes drift through. A luminous seed-core on the left emits
 * growth pulses outward. The visual thesis: agriculture turned into light and flow,
 * stacked into the sky and run as a system.
 */
export default function BiosphereField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = 0, h = 0, dpr = 1;
    let core = { x: 0, y: 0 };

    // leaf-green, nutrient-cyan, spectrum-magenta, solar-gold as rgb triples
    const COLORS = ["55,224,138", "42,210,221", "196,107,255", "245,179,41"];

    type Column = { x: number; w: number };
    type Node = { col: number; y: number; r: number; c: number; ph: number };
    type Drop = { col: number; t: number; sp: number; c: number };
    type Glow = { x: number; y: number; r: number; ph: number };
    type Mote = { x: number; y: number; vx: number; vy: number; r: number; c: number; ph: number };

    let columns: Column[] = [];
    let nodes: Node[] = [];
    let drops: Drop[] = [];
    let glows: Glow[] = [];
    let motes: Mote[] = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      core = { x: w * 0.2, y: h * 0.46 };

      // vertical grow-columns spaced across the field
      const count = Math.min(18, Math.max(6, Math.floor(w / 110)));
      columns = Array.from({ length: count }, (_, i) => {
        const x = (w / (count + 1)) * (i + 1) + (Math.random() - 0.5) * 24;
        return { x, w: 0.7 + Math.random() * 0.6 };
      });

      // leaf-nodes scattered along the columns
      nodes = [];
      for (let ci = 0; ci < columns.length; ci++) {
        const n = 2 + Math.floor(Math.random() * 4);
        for (let k = 0; k < n; k++) {
          nodes.push({
            col: ci,
            y: 0.1 * h + Math.random() * 0.85 * h,
            r: 2 + Math.random() * 4,
            c: Math.random() < 0.78 ? 0 : 2, // mostly green, some magenta
            ph: Math.random() * Math.PI * 2,
          });
        }
      }

      // nutrient droplets rising up the columns
      drops = Array.from({ length: Math.min(90, columns.length * 6) }, () => ({
        col: Math.floor(Math.random() * columns.length),
        t: Math.random(),
        sp: 0.0016 + Math.random() * 0.0042,
        c: Math.random() < 0.7 ? 1 : 0,
      }));

      // soft grow-light glows breathing behind the field
      glows = Array.from({ length: Math.min(7, Math.max(3, Math.floor(w / 280))) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 90 + Math.random() * 150,
        ph: Math.random() * Math.PI * 2,
      }));

      // drifting pollen motes
      const mn = Math.min(110, Math.floor((w * h) / 10000));
      motes = Array.from({ length: mn }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.14, vy: -0.05 - Math.random() * 0.16,
        r: Math.random() * 1.1 + 0.2, c: Math.floor(Math.random() * 4), ph: Math.random() * Math.PI * 2,
      }));
    }

    let t = 0;
    function frame() {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);

      // breathing grow-light glows (drawn first, behind everything)
      for (const gl of glows) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.8 + gl.ph);
        const g = ctx.createRadialGradient(gl.x, gl.y, 0, gl.x, gl.y, gl.r);
        g.addColorStop(0, `rgba(196,107,255,${0.05 * pulse})`);
        g.addColorStop(0.5, `rgba(154,63,224,${0.025 * pulse})`);
        g.addColorStop(1, "rgba(154,63,224,0)");
        ctx.fillStyle = g;
        ctx.fillRect(gl.x - gl.r, gl.y - gl.r, gl.r * 2, gl.r * 2);
      }

      // drifting motes
      for (const m of motes) {
        m.x += m.vx; m.y += m.vy;
        if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -10) m.x = w + 10; if (m.x > w + 10) m.x = -10;
        const a = 0.06 + 0.16 * (0.5 + 0.5 * Math.sin(t * 1.3 + m.ph));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[m.c]},${a})`;
        ctx.fill();
      }

      // vertical grow-columns (faint feed lines)
      for (const col of columns) {
        ctx.beginPath();
        ctx.moveTo(col.x, h * 0.04);
        ctx.lineTo(col.x, h * 0.98);
        ctx.strokeStyle = `rgba(166,248,207,${0.05 + 0.025 * Math.sin(t + col.x)})`;
        ctx.lineWidth = col.w;
        ctx.stroke();
      }

      // nutrient droplets rising up the columns
      for (const d of drops) {
        d.t -= d.sp; // travel upward
        if (d.t < 0) { d.t = 1; d.col = Math.floor(Math.random() * columns.length); }
        const col = columns[d.col];
        if (!col) continue;
        const y = h * 0.04 + (h * 0.94) * d.t;
        const colr = COLORS[d.c];
        ctx.beginPath();
        ctx.arc(col.x, y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colr},0.85)`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(col.x, y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colr},0.10)`;
        ctx.fill();
      }

      // leaf-nodes blooming and resetting along the columns
      for (const nd of nodes) {
        const col = columns[nd.col];
        if (!col) continue;
        nd.ph += 0.018;
        const bloom = 0.5 + 0.5 * Math.sin(nd.ph); // grow → harvest → regrow
        const colr = COLORS[nd.c];
        const rr = nd.r * (0.5 + bloom);
        ctx.beginPath();
        ctx.arc(col.x, nd.y, rr + 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colr},${0.05 + 0.07 * bloom})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(col.x, nd.y, rr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colr},${0.35 + 0.45 * bloom})`;
        ctx.fill();
      }

      // the seed-core — a luminous source emitting growth
      const pulse = 0.6 + 0.4 * Math.sin(t * 1.6);
      const g = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, 190);
      g.addColorStop(0, `rgba(166,248,207,${0.45 * pulse})`);
      g.addColorStop(0.22, `rgba(55,224,138,${0.18 * pulse})`);
      g.addColorStop(0.6, "rgba(21,168,102,0.05)");
      g.addColorStop(1, "rgba(21,168,102,0)");
      ctx.fillStyle = g;
      ctx.fillRect(core.x - 200, core.y - 200, 400, 400);

      // growth pulses spiralling out of the core
      for (let i = 0; i < 6; i++) {
        const ang = t * 0.5 + (i * Math.PI * 2) / 6;
        const rad = 26 + ((t * 40 + i * 26) % 120);
        const x = core.x + Math.cos(ang) * rad;
        const y = core.y + Math.sin(ang) * rad * 0.85;
        const fade = 1 - rad / 150;
        ctx.beginPath();
        ctx.arc(x, y, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(185,247,214,${0.8 * Math.max(0, fade)})`;
        ctx.fill();
      }

      // core itself
      ctx.beginPath();
      ctx.arc(core.x, core.y, 6.5 + pulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(230,255,240,0.95)";
      ctx.fill();

      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="h-full w-full" />;
}
