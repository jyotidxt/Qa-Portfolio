"use client";

import React from "react";
import { motion } from "framer-motion";

export const AuroraBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050816]">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Aurora Glow Blob 1 - Purple */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute -top-[10%] left-[15%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-neonPurple/25 via-indigo-600/15 to-transparent blur-[120px]"
      />

      {/* Aurora Glow Blob 2 - Cyan / Electric Blue */}
      <motion.div
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 60, -40, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute top-[35%] right-[10%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-cyanGlow/20 via-electricBlue/15 to-transparent blur-[130px]"
      />

      {/* Aurora Glow Blob 3 - Soft Pink Accent */}
      <motion.div
        animate={{
          x: [0, 30, -40, 0],
          y: [0, -30, 50, 0],
          scale: [1, 1.15, 0.85, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] left-[25%] w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-softPink/15 via-purple-600/10 to-transparent blur-[140px]"
      />

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050816]/50 to-[#050816]" />
    </div>
  );
};
