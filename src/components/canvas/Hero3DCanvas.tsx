"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Pure CSS + Canvas animated holographic sphere — no Three.js needed
const HolographicSphere = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = 500;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const particles: {
      x: number;
      y: number;
      radius: number;
      speed: number;
      angle: number;
      orbitRadius: number;
      color: string;
      opacity: number;
    }[] = [];

    const colors = ["#8B5CF6", "#3B82F6", "#22D3EE", "#EC4899", "#6366F1"];

    // Create orbiting particles
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: 0,
        y: 0,
        radius: Math.random() * 2.5 + 0.5,
        speed: (Math.random() * 0.008 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
        angle: Math.random() * Math.PI * 2,
        orbitRadius: Math.random() * 160 + 40,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.7 + 0.3,
      });
    }

    const cx = size / 2;
    const cy = size / 2;

    const animate = () => {
      ctx.clearRect(0, 0, size, size);
      frameRef.current++;
      const t = frameRef.current * 0.01;

      const mx = mouseRef.current.x * 0.15;
      const my = mouseRef.current.y * 0.15;

      // --- Outer glow ring ---
      const glowGrad = ctx.createRadialGradient(cx + mx, cy + my, 60, cx + mx, cy + my, 200);
      glowGrad.addColorStop(0, "rgba(139, 92, 246, 0.15)");
      glowGrad.addColorStop(0.5, "rgba(34, 211, 238, 0.08)");
      glowGrad.addColorStop(1, "rgba(5, 8, 22, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, size, size);

      // --- Wireframe icosahedron-like lines ---
      ctx.save();
      ctx.translate(cx + mx, cy + my);

      const vertexCount = 12;
      const mainRadius = 90;
      const vertices: [number, number][] = [];

      for (let i = 0; i < vertexCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / vertexCount);
        const theta = Math.sqrt(vertexCount * Math.PI) * phi + t * 0.8;
        const x = mainRadius * Math.cos(theta) * Math.sin(phi);
        const y = mainRadius * Math.sin(theta) * Math.sin(phi) * 0.9;
        vertices.push([x, y]);
      }

      // Draw wireframe connections
      ctx.strokeStyle = "rgba(139, 92, 246, 0.25)";
      ctx.lineWidth = 0.8;
      for (let i = 0; i < vertices.length; i++) {
        for (let j = i + 1; j < vertices.length; j++) {
          const dx = vertices[i][0] - vertices[j][0];
          const dy = vertices[i][1] - vertices[j][1];
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mainRadius * 1.4) {
            ctx.beginPath();
            ctx.moveTo(vertices[i][0], vertices[i][1]);
            ctx.lineTo(vertices[j][0], vertices[j][1]);
            ctx.globalAlpha = 0.2 + 0.15 * Math.sin(t + i);
            ctx.stroke();
          }
        }
      }

      // Draw vertex dots
      vertices.forEach(([x, y], i) => {
        ctx.beginPath();
        ctx.arc(x, y, 2.5 + Math.sin(t * 2 + i) * 1, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#8B5CF6" : "#22D3EE";
        ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t + i);
        ctx.fill();
      });

      ctx.restore();

      // --- Inner glowing core sphere ---
      const coreGrad = ctx.createRadialGradient(cx + mx, cy + my, 0, cx + mx, cy + my, 70);
      coreGrad.addColorStop(0, "rgba(34, 211, 238, 0.4)");
      coreGrad.addColorStop(0.4, "rgba(139, 92, 246, 0.2)");
      coreGrad.addColorStop(0.7, "rgba(236, 72, 153, 0.1)");
      coreGrad.addColorStop(1, "rgba(5, 8, 22, 0)");
      ctx.globalAlpha = 0.6 + 0.2 * Math.sin(t * 1.5);
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx + mx, cy + my, 70, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // --- Orbiting particles ---
      particles.forEach((p) => {
        p.angle += p.speed;
        const wobble = Math.sin(t * 2 + p.angle * 3) * 8;
        p.x = cx + mx + Math.cos(p.angle) * (p.orbitRadius + wobble);
        p.y = cy + my + Math.sin(p.angle) * (p.orbitRadius * 0.6 + wobble);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity * (0.5 + 0.5 * Math.sin(t + p.angle));
        ctx.fill();
      });

      ctx.globalAlpha = 1;

      // --- Futuristic orbit ring ---
      ctx.save();
      ctx.translate(cx + mx, cy + my);
      ctx.rotate(t * 0.3);
      ctx.scale(1, 0.35);
      ctx.beginPath();
      ctx.arc(0, 0, 170, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(236, 72, 153, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Second ring
      ctx.save();
      ctx.translate(cx + mx, cy + my);
      ctx.rotate(-t * 0.2);
      ctx.scale(1, 0.35);
      ctx.beginPath();
      ctx.arc(0, 0, 195, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(34, 211, 238, 0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = (e.clientX - rect.left - rect.width / 2) * 0.5;
      mouseRef.current.y = (e.clientY - rect.top - rect.height / 2) * 0.5;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    const raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full max-w-[500px] max-h-[500px]"
      style={{ width: 500, height: 500 }}
    />
  );
};

export const Hero3DCanvas = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-full min-h-[400px] flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-cyanGlow/30 animate-pulse flex items-center justify-center">
          <span className="text-xs font-mono text-cyanGlow">LOADING 3D CORE...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[450px] sm:h-[550px] lg:h-[650px] relative flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <HolographicSphere />
      </motion.div>

      {/* Floating 3D Badge Overlay */}
      <div className="absolute bottom-4 right-4 glass-pill px-3 py-1.5 rounded-full flex items-center gap-2 pointer-events-none text-[11px] font-mono text-cyan-300">
        <span className="w-2 h-2 rounded-full bg-cyanGlow animate-ping" />
        Interactive Holographic AI Sphere
      </div>
    </div>
  );
};
