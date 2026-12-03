'use client';

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDarkMode } from "./UseDarkMode";

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const darkMode = useDarkMode();

  const animationRef = useRef<number | null>(null);
  const wavePointsRef = useRef<{ amplitude: number; frequency: number; phase: number; speed: number; yOffset: number; opacity: number; thickness: number }[]>([]);
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; radius: number; opacity: number; pulseSpeed: number; pulseOffset: number }[]>([]);
  const orbitingParticlesRef = useRef<{ angle: number; radius: number; speed: number; centerX: number; centerY: number; size: number; opacity: number }[]>([]);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize advanced wave layers with depth
    const waveCount = 5;
    wavePointsRef.current = Array.from({ length: waveCount }, (_, i) => ({
      amplitude: 60 + i * 25,
      frequency: 0.001 + i * 0.0005,
      phase: i * Math.PI / 2.5,
      speed: 0.3 + i * 0.12,
      yOffset: canvas.height * (0.15 + i * 0.18),
      opacity: 0.15 - i * 0.02,
      thickness: 4 - i * 0.5,
    }));

    // Floating ambient particles
    const particleCount = 50;
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      radius: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.4 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    // Orbiting accent particles
    const orbitCount = 8;
    orbitingParticlesRef.current = Array.from({ length: orbitCount }, (_, i) => ({
      angle: (i / orbitCount) * Math.PI * 2,
      radius: 150 + Math.random() * 100,
      speed: 0.0008 + Math.random() * 0.0004,
      centerX: canvas.width * (0.2 + Math.random() * 0.6),
      centerY: canvas.height * (0.3 + Math.random() * 0.4),
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.3,
    }));

    // Animation loop
    const animate = () => {
      timeRef.current += 0.01;
      
      // Clear with slight fade for trails
      ctx.fillStyle = darkMode 
        ? 'rgba(15, 23, 42, 0.08)' 
        : 'rgba(255, 255, 255, 0.18)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw atmospheric glow zones
      const glowCenters = [
        { x: canvas.width * 0.2, y: canvas.height * 0.3, radius: 300 },
        { x: canvas.width * 0.8, y: canvas.height * 0.7, radius: 350 },
      ];

      glowCenters.forEach(glow => {
        const gradient = ctx.createRadialGradient(
          glow.x, glow.y, 0,
          glow.x, glow.y, glow.radius
        );
        
        if (darkMode) {
          gradient.addColorStop(0, 'rgba(168, 85, 247, 0.03)');
          gradient.addColorStop(0.5, 'rgba(249, 115, 22, 0.02)');
          gradient.addColorStop(1, 'transparent');
        } else {
          gradient.addColorStop(0, 'rgba(99, 102, 241, 0.2)');
          gradient.addColorStop(0.5, 'rgba(249, 115, 22, 0.15)');
          gradient.addColorStop(1, 'transparent');
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      // Update and draw ambient particles
      particlesRef.current.forEach((particle, i) => {
        // Gentle drift with noise
        particle.x += particle.vx + Math.sin(timeRef.current * 0.5 + i) * 0.05;
        particle.y += particle.vy + Math.cos(timeRef.current * 0.3 + i) * 0.05;

        // Wrap around
        if (particle.x < -50) particle.x = canvas.width + 50;
        if (particle.x > canvas.width + 50) particle.x = -50;
        if (particle.y < -50) particle.y = canvas.height + 50;
        if (particle.y > canvas.height + 50) particle.y = -50;

        // Pulsing opacity
        const pulse = Math.sin(timeRef.current * particle.pulseSpeed + particle.pulseOffset) * 0.3;
        const currentOpacity = particle.opacity + pulse;

        // Draw with gradient glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius * 6
        );
        
        if (darkMode) {
          gradient.addColorStop(0, `rgba(249, 115, 22, ${currentOpacity * 0.8})`);
          gradient.addColorStop(0.4, `rgba(168, 85, 247, ${currentOpacity * 0.4})`);
          gradient.addColorStop(1, 'transparent');
        } else {
          gradient.addColorStop(0, `rgba(99, 102, 241, ${currentOpacity * 2})`);
          gradient.addColorStop(0.4, `rgba(249, 115, 22, ${currentOpacity * 1.5})`);
          gradient.addColorStop(1, 'transparent');
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 6, 0, Math.PI * 2);
        ctx.fill();

        // Draw core
        ctx.fillStyle = darkMode 
          ? `rgba(249, 115, 22, ${currentOpacity})` 
          : `rgba(99, 102, 241, ${currentOpacity * 2.5})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw connections between close particles
      particlesRef.current.forEach((p1, i) => {
        particlesRef.current.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 200) {
            const opacity = (1 - distance / 200) * 0.2;
            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            
            if (darkMode) {
              gradient.addColorStop(0, `rgba(249, 115, 22, ${opacity})`);
              gradient.addColorStop(1, `rgba(168, 85, 247, ${opacity})`);
            } else {
              gradient.addColorStop(0, `rgba(99, 102, 241, ${opacity * 3})`);
              gradient.addColorStop(1, `rgba(249, 115, 22, ${opacity * 3})`);
            }
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = darkMode ? 0.8 : 1.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      // Update and draw orbiting particles
      orbitingParticlesRef.current.forEach(particle => {
        particle.angle += particle.speed;
        const x = particle.centerX + Math.cos(particle.angle) * particle.radius;
        const y = particle.centerY + Math.sin(particle.angle) * particle.radius;

        // Orbital trail
        ctx.strokeStyle = darkMode 
          ? `rgba(168, 85, 247, ${particle.opacity * 0.1})` 
          : `rgba(99, 102, 241, ${particle.opacity * 0.4})`;
        ctx.lineWidth = darkMode ? 1 : 1.5;
        ctx.beginPath();
        ctx.arc(particle.centerX, particle.centerY, particle.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Particle with glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, particle.size * 4);
        if (darkMode) {
          gradient.addColorStop(0, `rgba(168, 85, 247, ${particle.opacity})`);
          gradient.addColorStop(1, 'transparent');
        } else {
          gradient.addColorStop(0, `rgba(99, 102, 241, ${particle.opacity * 2.5})`);
          gradient.addColorStop(0.5, `rgba(168, 85, 247, ${particle.opacity * 1.2})`);
          gradient.addColorStop(1, 'transparent');
        }
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, particle.size * 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw enhanced flowing waves with depth
      wavePointsRef.current.forEach((wave, index) => {
        ctx.save();
        
        // Create layered wave path
        ctx.beginPath();
        
        for (let x = 0; x <= canvas.width; x += 3) {
          const y = wave.yOffset + 
            Math.sin(x * wave.frequency + timeRef.current * wave.speed + wave.phase) * wave.amplitude +
            Math.sin(x * wave.frequency * 2 + timeRef.current * wave.speed * 1.3) * (wave.amplitude * 0.4) +
            Math.cos(x * wave.frequency * 0.5 + timeRef.current * wave.speed * 0.8) * (wave.amplitude * 0.2);
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Main wave stroke with gradient
        const gradient = ctx.createLinearGradient(0, wave.yOffset - 100, 0, wave.yOffset + 100);
        
        if (darkMode) {
          gradient.addColorStop(0, `rgba(249, 115, 22, ${wave.opacity * 0.4})`);
          gradient.addColorStop(0.5, `rgba(168, 85, 247, ${wave.opacity})`);
          gradient.addColorStop(1, `rgba(139, 92, 246, ${wave.opacity * 0.4})`);
        } else {
          gradient.addColorStop(0, `rgba(99, 102, 241, ${wave.opacity * 2.5})`);
          gradient.addColorStop(0.5, `rgba(249, 115, 22, ${wave.opacity * 3})`);
          gradient.addColorStop(1, `rgba(168, 85, 247, ${wave.opacity * 2.5})`);
        }
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = darkMode ? wave.thickness : wave.thickness * 1.8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Glow layer
        ctx.shadowBlur = darkMode ? 25 : 35;
        ctx.shadowColor = darkMode 
          ? `rgba(168, 85, 247, ${wave.opacity * 0.6})` 
          : `rgba(249, 115, 22, ${wave.opacity * 2.5})`;
        ctx.stroke();

        // Extra glow for front waves
        if (index < 2) {
          ctx.shadowBlur = darkMode ? 40 : 50;
          ctx.shadowColor = darkMode 
            ? `rgba(249, 115, 22, ${wave.opacity * 0.4})` 
            : `rgba(99, 102, 241, ${wave.opacity * 2})`;
          ctx.stroke();
        }
        
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [darkMode]);

  return (
    <motion.div 
      className={`relative w-full h-full overflow-hidden ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      {/* Animated Canvas Background */}
      <motion.canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      {/* Rich gradient overlays with Framer Motion */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          className={`absolute inset-0 ${
            darkMode 
              ? 'bg-gradient-to-br from-purple-950/40 via-slate-900 to-orange-950/30' 
              : 'bg-gradient-to-br from-indigo-100/60 via-white to-orange-100/50'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        />
        <motion.div 
          className={`absolute inset-0 ${
            darkMode 
              ? 'bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent' 
              : 'bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-200/50 via-transparent to-transparent'
          }`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
        <motion.div 
          className={`absolute inset-0 ${
            darkMode 
              ? 'bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-orange-900/20 via-transparent to-transparent' 
              : 'bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-orange-200/50 via-transparent to-transparent'
          }`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
      </div>

      {/* Depth vignette */}
      <motion.div 
        className={`absolute inset-0 ${
          darkMode 
            ? 'bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(15,23,42,0.5)_100%)]' 
            : 'bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(255,255,255,0.6)_100%)]'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.7 }}
      />

      {/* Animated toggle button */}
      <AnimatePresence mode="wait">
        <motion.button
          key={darkMode ? 'dark' : 'light'}
          className={`fixed top-4 right-4 p-2 rounded-lg backdrop-blur-md z-50 ${
            darkMode 
              ? 'bg-white/5 hover:bg-white/10 text-white border border-white/10' 
              : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-900 border border-slate-900/10'
          }`}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20 
          }}
          aria-label="Toggle theme"
        >
          {darkMode ? (
            <motion.svg 
              className="w-5 h-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              initial={{ rotate: -90 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </motion.svg>
          ) : (
            <motion.svg 
              className="w-5 h-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              initial={{ rotate: 90 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </motion.svg>
          )}
        </motion.button>
      </AnimatePresence>
    </motion.div>
  );
}