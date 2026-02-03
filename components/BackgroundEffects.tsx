
import React, { useEffect, useRef } from 'react';

const BackgroundEffects: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 30000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          size: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.fillStyle = `rgba(100, 100, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Soft Animated Gradient */}
      <div 
        className="absolute inset-0 opacity-10 dark:opacity-20 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at 20% 30%, var(--primary) 0%, transparent 40%),
                       radial-gradient(circle at 80% 70%, var(--accent) 0%, transparent 40%)`,
          filter: 'blur(80px)',
          animation: 'float-bg 15s infinite alternate ease-in-out',
        }}
      />
      
      {/* Grid Shimmer Texture */}
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Light Field/Beam Texture */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          background: 'linear-gradient(45deg, transparent 45%, var(--primary) 46%, var(--primary) 47%, transparent 48%)',
          backgroundSize: '200% 200%',
          animation: 'beam-sweep 20s infinite linear'
        }}
      />

      {/* Slow Parallax Abstract Shapes */}
      <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-primary/5 rounded-full blur-[120px] animate-blob" />
      <div className="absolute bottom-[10%] right-[5%] w-[30vw] h-[30vw] bg-accent/5 rounded-full blur-[100px] animate-blob animation-delay-2000" />

      {/* Particle Drift Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      <style>{`
        @keyframes float-bg {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(2%, 2%) scale(1.05); }
        }
        @keyframes beam-sweep {
          0% { background-position: -100% -100%; }
          100% { background-position: 100% 100%; }
        }
        @keyframes blob {
          0% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0, 0) scale(1); }
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animate-blob { animation: blob 20s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default BackgroundEffects;
