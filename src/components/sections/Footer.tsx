"use client";

import React from "react";
import { Heart, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export const FooterSection = () => {
  return (
    <footer className="relative z-10 pt-12 pb-8 border-t border-white/10 bg-[#050816]">
      {/* Top Glowing Divider Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-textSecondary">
        {/* Left */}
        <div className="flex items-center gap-1.5 text-textPrimary">
          Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" /> by{" "}
          <span className="font-bold text-gradient-purple-cyan">{PORTFOLIO_DATA.personal.name}</span>
        </div>

        {/* Center Tag */}
        <div className="flex items-center gap-2 text-cyan-400/80">
          <Sparkles className="w-3.5 h-3.5 text-cyanGlow" />
          <span>Quality Analyst • Full Stack • AI Engineer</span>
        </div>

        {/* Right */}
        <div>© 2026 Jyoti. All rights reserved.</div>
      </div>
    </footer>
  );
};
