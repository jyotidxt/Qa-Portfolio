"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Terminal, ShieldCheck } from "lucide-react";

export const LoadingScreen = ({ onComplete }: { onComplete?: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING QA & AI ENGINES...");
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    const statuses = [
      "INITIALIZING QA & AI ENGINES...",
      "LOADING PLAYWRIGHT & TESTPILOT AI MODULES...",
      "CONFIGURING 3D HOLOGRAPHIC CANVAS...",
      "OPTIMIZING NEXT.JS 15 RUNTIME...",
      "READY FOR 2026 INTERNSHIP EVALUATION.",
    ];

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 4;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        setStatusText("SYSTEM READY — WELCOME TO JYOTI'S PORTFOLIO");
        clearInterval(interval);
        setTimeout(() => {
          setLoadingComplete(true);
          if (onComplete) onComplete();
        }, 600);
      } else {
        setProgress(current);
        const idx = Math.min(Math.floor((current / 100) * statuses.length), statuses.length - 1);
        setStatusText(statuses[idx]);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!loadingComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-white p-6"
        >
          {/* Glowing Central Element */}
          <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
            {/* Spinning Outer Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-neonPurple/40 animate-spin-slow" />
            <div className="absolute inset-2 rounded-full border-2 border-cyanGlow/40 animate-pulse" />
            
            {/* Glow Core */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neonPurple to-cyanGlow p-[1px] shadow-2xl shadow-neonPurple/50 animate-bounce">
              <div className="w-full h-full bg-[#0B1023] rounded-[15px] flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-cyanGlow" />
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl md:text-2xl font-bold tracking-wider mb-2 text-center text-gradient-purple-cyan">
            JYOTI • PORTFOLIO 2026
          </h2>
          <p className="text-xs font-mono text-cyan-400/80 mb-6 tracking-widest uppercase">
            Quality Analyst + Full Stack + AI Engineer
          </p>

          {/* Progress Bar Container */}
          <div className="w-full max-w-md bg-[#0B1023] p-1.5 rounded-full border border-white/10 shadow-inner mb-4 relative overflow-hidden">
            <motion.div
              className="h-2.5 rounded-full bg-gradient-to-r from-neonPurple via-electricBlue to-cyanGlow shadow-lg shadow-cyanGlow/50"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          {/* Status Details */}
          <div className="flex items-center justify-between w-full max-w-md text-xs font-mono text-textSecondary px-1">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <Terminal className="w-3.5 h-3.5" />
              {statusText}
            </span>
            <span className="font-bold text-white text-sm">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
