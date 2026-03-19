import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import TiltCard from "./TiltCard";
import AnimatedCounter from "./AnimatedCounter";

export default function LifeScoreGauge({ score = 78 }: { score?: number }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (animatedScore / 100) * circumference;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 300);
    return () => clearTimeout(timer);
  }, [score]);

  // Animated ring particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let animId: number;
    const particles: { angle: number; speed: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 20; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        speed: 0.003 + Math.random() * 0.005,
        size: 1 + Math.random() * 2,
        opacity: 0.2 + Math.random() * 0.5,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, 200, 200);
      particles.forEach((p) => {
        p.angle += p.speed;
        const x = 100 + Math.cos(p.angle) * 78;
        const y = 100 + Math.sin(p.angle) * 78;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(187, 100%, 50%, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <TiltCard className="glass-panel-glow p-6 flex flex-col items-center h-full" glowColor="187 100% 50%">
      <h3 className="font-display text-xs tracking-widest text-muted-foreground mb-4 uppercase">
        Life Score
      </h3>
      <div className="relative w-48 h-48">
        <canvas ref={canvasRef} width={200} height={200} className="absolute inset-0 w-full h-full" />
        <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 160 160">
          {/* Outer glow ring */}
          <circle cx="80" cy="80" r="74" stroke="hsl(187 100% 50% / 0.04)" strokeWidth="12" fill="none" />
          {/* Track */}
          <circle cx="80" cy="80" r="70" stroke="hsl(var(--muted) / 0.5)" strokeWidth="6" fill="none" />
          {/* Animated arc */}
          <motion.circle
            cx="80" cy="80" r="70"
            stroke="url(#gaugeGrad)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{ filter: "drop-shadow(0 0 10px hsl(187 100% 50% / 0.4))" }}
          />
          <defs>
            <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--neon-blue))" />
              <stop offset="50%" stopColor="hsl(var(--neon-purple))" />
              <stop offset="100%" stopColor="hsl(var(--neon-pink))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <AnimatedCounter
            value={animatedScore}
            className="text-5xl font-display font-bold text-gradient-neon"
            duration={2}
          />
          <span className="text-xs text-muted-foreground mt-1 font-display tracking-wider">/ 100</span>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
        <p className="text-xs text-muted-foreground font-display tracking-wider">LIVE PERFORMANCE</p>
      </div>
    </TiltCard>
  );
}
