import React, { useEffect, useRef } from "react";
import { SiReact, SiNodedotjs, SiExpress, SiMysql, SiMongodb } from "react-icons/si";
import { MdPhoneIphone } from "react-icons/md";
import "./NodeNetwork.css";

// Signature hero visual: a small animated graph of iconified stack nodes
// linked by pulsing connections — a nod to the microservice / systems
// architecture side of the work. The canvas draws the connecting lines
// and traveling pulses; the icons themselves are real DOM elements so
// they render crisp at any zoom and can carry their own float animation.
const NODES = [
  { label: "React", x: 0.18, y: 0.22, Icon: SiReact },
  { label: "React Native", x: 0.5, y: 0.1, Icon: MdPhoneIphone },
  { label: "Node.js", x: 0.82, y: 0.24, Icon: SiNodedotjs },
  { label: "Express", x: 0.78, y: 0.58, Icon: SiExpress },
  { label: "MySQL", x: 0.2, y: 0.62, Icon: SiMysql },
  { label: "MongoDB", x: 0.46, y: 0.86, Icon: SiMongodb },
];

const EDGES = [
  [0, 1], [1, 2], [0, 4], [2, 3], [3, 4], [3, 5], [4, 5], [1, 3],
];

export default function NodeNetwork() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const ctx = canvas.getContext("2d");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = null;
    let t = 0;

    function resize() {
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getStyle(varName) {
      return getComputedStyle(document.documentElement)
        .getPropertyValue(varName)
        .trim();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const accent = getStyle("--accent-2-rgb") || "91,141,239";
      const amber = getStyle("--accent-rgb") || "232,163,61";

      const pts = NODES.map((n, i) => {
        const bob = prefersReduced ? 0 : Math.sin(t / 900 + i * 1.3) * 6;
        return {
          x: n.x * width,
          y: n.y * height + bob,
        };
      });

      // edges
      EDGES.forEach(([a, b], i) => {
        const p1 = pts[a];
        const p2 = pts[b];
        const pulse = prefersReduced
          ? 0.5
          : (Math.sin(t / 700 + i) + 1) / 2;
        ctx.strokeStyle = `rgba(${accent}, ${0.12 + pulse * 0.22})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // traveling pulse dot
        if (!prefersReduced) {
          const tt = (t / 1600 + i * 0.17) % 1;
          const px = p1.x + (p2.x - p1.x) * tt;
          const py = p1.y + (p2.y - p1.y) * tt;
          ctx.fillStyle = `rgba(${amber}, 0.85)`;
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      t += 16;
      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="node-network" ref={wrapRef}>
      <canvas ref={canvasRef} />
      <div className="node-network-icons" aria-hidden="true">
        {NODES.map((n, i) => (
          <div
            key={n.label}
            className="stack-node"
            style={{
              left: `${n.x * 100}%`,
              top: `${n.y * 100}%`,
              animationDelay: `${i * 0.35}s`,
            }}
          >
            <span className="stack-node-icon">
              <n.Icon />
            </span>
            <span className="stack-node-label">{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
