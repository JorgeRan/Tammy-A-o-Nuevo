import { useEffect, useRef } from "react";
import "./Fireworks.css";

const COLORS = ["#ffd166", "#ef476f", "#06d6a0", "#118ab2", "#f78c6b", "#ffffff", "#c084fc"];

// A one-time fireworks burst, shown when the countdown hits zero.
// Calls "onDone" once the animation has fully faded out, so the parent can unmount it.
function Fireworks({ onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let fireworks = [];
    let particles = [];
    let rafId;
    let launches = 0;
    const maxLaunches = 7;
    let lastLaunchTime = 0;
    const startTime = performance.now();

    function launchFirework() {
      const x = width * (0.15 + Math.random() * 0.7);
      const targetY = height * (0.15 + Math.random() * 0.35);
      fireworks.push({
        x,
        y: height,
        targetY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      launches += 1;
    }

    function explode(fw) {
      const count = 50 + Math.floor(Math.random() * 25);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 2 + Math.random() * 3;
        particles.push({
          x: fw.x,
          y: fw.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: fw.color,
        });
      }
    }

    function tick(now) {
      // Slight translucent wash instead of a hard clear, so trails fade out smoothly.
      ctx.fillStyle = "rgba(5, 4, 15, 0.2)";
      ctx.fillRect(0, 0, width, height);

      const elapsed = now - startTime;
      if (launches < maxLaunches && elapsed - lastLaunchTime > 550) {
        launchFirework();
        lastLaunchTime = elapsed;
      }

      fireworks = fireworks.filter((fw) => {
        fw.y -= 7;
        ctx.beginPath();
        ctx.fillStyle = fw.color;
        ctx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        if (fw.y <= fw.targetY) {
          explode(fw);
          return false;
        }
        return true;
      });

      particles = particles.filter((p) => {
        p.vy += 0.045; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.012;
        if (p.alpha <= 0) return false;
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        return true;
      });

      const finishedLaunching = launches >= maxLaunches;
      const nothingLeft = fireworks.length === 0 && particles.length === 0;

      if (finishedLaunching && nothingLeft) {
        ctx.clearRect(0, 0, width, height);
        onDone?.();
        return;
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
    // Intentionally run once: re-triggering is handled by mounting/unmounting this component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={canvasRef} className="fireworks" aria-hidden="true" />;
}

export default Fireworks;
