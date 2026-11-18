'use client';

import React, { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  layer: 'bg' | 'mid' | 'fg';
  opacity: number;
  speedY: number;
  speedX: number;
  swing: number;
  swingSpeed: number;
  twinkleSpeed: number;
}

interface SnowCanvasProps {
  className?: string;
}

export const SnowCanvas: React.FC<SnowCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePosRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mousePosRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  }, []);

  const handleMouseLeave = useCallback(() => {
    mousePosRef.current.active = false;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // High quality balanced snow density
    const particleCount = 160;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const rand = Math.random();
      let layer: 'bg' | 'mid' | 'fg' = 'mid';
      let radius = 2;
      let speedY = 1.0;
      let opacity = 0.6;

      if (rand < 0.5) {
        // Background tiny flakes
        layer = 'bg';
        radius = Math.random() * 1.5 + 0.6;
        speedY = Math.random() * 0.7 + 0.3;
        opacity = Math.random() * 0.4 + 0.2;
      } else if (rand < 0.85) {
        // Midground crisp flakes
        layer = 'mid';
        radius = Math.random() * 2.5 + 1.5;
        speedY = Math.random() * 1.2 + 0.7;
        opacity = Math.random() * 0.5 + 0.4;
      } else {
        // Foreground soft bokeh flakes
        layer = 'fg';
        radius = Math.random() * 4.5 + 3.0;
        speedY = Math.random() * 1.8 + 1.2;
        opacity = Math.random() * 0.4 + 0.35;
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        layer,
        opacity,
        speedY,
        speedX: Math.random() * 0.4 - 0.2,
        swing: Math.random() * Math.PI * 2,
        swingSpeed: Math.random() * 0.02 + 0.008,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
      });
    }

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      time += 0.015;

      // Soft crisp winter background ambient gradient
      const bgGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        20,
        width * 0.5,
        height * 0.35,
        width * 0.75
      );
      bgGlow.addColorStop(0, 'rgba(224, 242, 254, 0.45)');
      bgGlow.addColorStop(0.5, 'rgba(186, 230, 253, 0.2)');
      bgGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      // Render snow particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.swing += p.swingSpeed;
        let dx = Math.sin(p.swing) * (p.layer === 'fg' ? 1.0 : 0.6) + p.speedX;
        let dy = p.speedY;

        // Mouse breeze repulsion/attraction effect
        if (mousePosRef.current.active) {
          const distX = p.x - mousePosRef.current.x;
          const distY = p.y - mousePosRef.current.y;
          const dist = Math.sqrt(distX * distX + distY * distY);
          if (dist < 160 && dist > 0) {
            const force = (160 - dist) / 160;
            dx += (distX / dist) * force * 1.5;
            dy += (distY / dist) * force * 0.8;
          }
        }

        p.x += dx;
        p.y += dy;

        // Reset particle if it leaves bounds
        if (p.y > height + 15) {
          p.x = Math.random() * (width + 50) - 25;
          p.y = -12;
        }
        if (p.x > width + 20) {
          p.x = -15;
        } else if (p.x < -20) {
          p.x = width + 15;
        }

        // Calculate opacity with gentle twinkle
        const currentOpacity = Math.min(
          1,
          Math.max(0.1, p.opacity + Math.sin(time * 5 + i) * 0.15)
        );

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2, false);

        if (p.layer === 'fg') {
          // Soft glowing aura for foreground flakes
          const flakeGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.2);
          flakeGrad.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity})`);
          flakeGrad.addColorStop(0.4, `rgba(224, 242, 254, ${currentOpacity * 0.8})`);
          flakeGrad.addColorStop(0.8, `rgba(56, 189, 248, ${currentOpacity * 0.4})`);
          flakeGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
          ctx.fillStyle = flakeGrad;
          ctx.fill();
        } else {
          // Mid & background flakes
          const flakeGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 1.8);
          flakeGrad.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity})`);
          flakeGrad.addColorStop(0.5, `rgba(224, 242, 254, ${currentOpacity * 0.9})`);
          flakeGrad.addColorStop(1, `rgba(186, 230, 253, ${currentOpacity * 0.3})`);
          ctx.fillStyle = flakeGrad;
          ctx.fill();

          // Subtle sky-blue outline for high-definition contrast on white canvas
          ctx.strokeStyle = `rgba(2, 132, 199, ${currentOpacity * 0.25})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className={`snow-canvas-container ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <canvas ref={canvasRef} className="snow-canvas-element" />
    </div>
  );
};
