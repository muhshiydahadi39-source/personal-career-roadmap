import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    const starCount = Math.min(180, Math.floor((width * height) / 9500));
    let stars = [];
    let shootingStars = [];

    function initStars() {
      const count = Math.min(190, Math.floor((width * height) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.3,
        alpha: Math.random() * 0.75 + 0.25,
        twinkleSpeed: Math.random() * 0.015 + 0.004,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -Math.random() * 0.14 - 0.03,
        isBlue: Math.random() > 0.65,
      }));
    }

    initStars();

    let lastShootingTime = 0;

    function render(time) {
      ctx.clearRect(0, 0, width, height);

      // Draw drifting & twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha += s.twinkleSpeed * s.twinkleDir;

        if (s.alpha >= 1 || s.alpha <= 0.15) {
          s.twinkleDir *= -1;
        }
        if (s.y < -5) {
          s.y = height + 5;
          s.x = Math.random() * width;
        }
        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isBlue
          ? `rgba(96, 165, 250, ${s.alpha})`
          : `rgba(226, 232, 240, ${s.alpha})`;
        ctx.fill();

        if (s.radius > 1.35 && s.isBlue) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(44, 103, 237, ${s.alpha * 0.15})`;
          ctx.fill();
        }
      }

      // Occasional subtle shooting star
      if (time - lastShootingTime > 5200 && shootingStars.length < 2) {
        lastShootingTime = time;
        shootingStars.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.45,
          len: Math.random() * 80 + 60,
          speed: Math.random() * 6 + 7,
          alpha: 1,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const sh = shootingStars[i];
        const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * 0.45);
        grad.addColorStop(0, `rgba(147, 197, 253, ${sh.alpha})`);
        grad.addColorStop(1, 'rgba(44, 103, 237, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.45);
        ctx.stroke();

        sh.x += sh.speed;
        sh.y += sh.speed * 0.45;
        sh.alpha -= 0.018;

        if (sh.alpha <= 0 || sh.x > width + 100) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050816]">
      {/* Subtle cosmic grid */}
      <div className="cosmic-grid absolute inset-0 opacity-40" />

      {/* Galaxy Nebulae */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(44,103,237,0.28)_0%,rgba(15,23,42,0)_70%)] blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.05, 0.95, 1.05],
          opacity: [0.25, 0.42, 0.25],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,rgba(44,103,237,0.12)_40%,rgba(5,8,22,0)_70%)] blur-3xl"
      />
      <div className="absolute bottom-[-180px] left-1/3 h-[480px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(44,103,237,0.2)_0%,rgba(5,8,22,0)_70%)] blur-3xl" />

      {/* Distant Floating Ambient Planets */}
      <motion.div
        animate={{ y: [-12, 14, -12], x: [-6, 8, -6] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[18%] left-[7%] hidden h-14 w-14 rounded-full bg-gradient-to-br from-blue-400/30 via-[#2c67ed]/20 to-slate-950/90 shadow-[0_0_30px_rgba(44,103,237,0.25)] ring-1 ring-blue-400/20 lg:block"
      />
      <motion.div
        animate={{ y: [10, -16, 10], rotate: [0, 8, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[14%] right-[8%] hidden h-20 w-20 rounded-full bg-gradient-to-tr from-slate-950 via-[#1d4ed8]/30 to-sky-400/30 shadow-[0_0_40px_rgba(56,189,248,0.2)] ring-1 ring-sky-400/20 lg:block"
      >
        <div className="absolute inset-0 -rotate-12 scale-x-150 scale-y-[0.35] rounded-full border border-blue-400/25" />
      </motion.div>

      {/* Animated Starfield & Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
