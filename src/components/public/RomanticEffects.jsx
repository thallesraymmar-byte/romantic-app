import React from 'react';
import { motion } from 'framer-motion';

export function FloatingHearts() {
  const hearts = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDuration: `${Math.random() * 5 + 5}s`,
    animationDelay: `${Math.random() * 5}s`,
    size: `${Math.random() * 15 + 10}px`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-0 text-romantic-rose/40"
          initial={{ y: "100vh", opacity: 0, x: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 0],
            x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50],
          }}
          transition={{
            duration: parseFloat(heart.animationDuration),
            delay: parseFloat(heart.animationDelay),
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ left: heart.left, fontSize: heart.size }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
}

export function SoftParticles() {
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDuration: `${Math.random() * 10 + 10}s`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-white/40 rounded-full blur-[1px]"
          style={{ left: p.left, top: p.top }}
          animate={{
            y: [0, -50, 50, 0],
            x: [0, 50, -50, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: parseFloat(p.animationDuration),
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}

export function RomanticGlow() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-overlay">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--primary-color)] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--secondary-color)] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }} />
    </div>
  );
}
