"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Code2, Sparkles, Rocket, Clock } from "lucide-react";
import { PORTFOLIO_DATA, TimelineItem } from "@/data/portfolioData";

const iconMap: Record<string, React.ReactNode> = {
  ShieldAlert: <ShieldAlert className="w-5 h-5 text-purple-400" />,
  Code2: <Code2 className="w-5 h-5 text-cyan-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-pink-400" />,
  Rocket: <Rocket className="w-5 h-5 text-emerald-400" />,
};

export const TimelineSection = () => {
  return (
    <section id="timeline" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2 block flex items-center justify-center gap-1.5">
          <Clock className="w-4 h-4" /> CAREER EVOLUTION
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Experience & Growth Timeline
        </h2>
        <p className="text-textSecondary text-sm sm:text-base mt-3 max-w-xl mx-auto">
          From manual test execution to full stack automation and AI engineering.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanGlow mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Vertical Glowing Line Container */}
      <div className="relative border-l-2 border-purple-500/30 ml-4 sm:ml-32 space-y-12 pl-6 sm:pl-10">
        {PORTFOLIO_DATA.timeline.map((item: TimelineItem, idx: number) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="relative group"
          >
            {/* Year Label - Desktop Absolute Left */}
            <div className="hidden sm:block absolute -left-[14rem] top-1 text-right w-44 pr-6">
              <span className="text-xs font-mono font-bold text-cyan-300 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 inline-block shadow">
                {item.year}
              </span>
            </div>

            {/* Glowing Timeline Node Indicator Dot */}
            <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#050816] border-2 border-cyanGlow flex items-center justify-center group-hover:scale-125 group-hover:border-purple-400 group-hover:shadow-lg group-hover:shadow-cyanGlow/50 transition-all">
              <div className="w-2 h-2 rounded-full bg-cyanGlow animate-ping" />
            </div>

            {/* Content Glass Card */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-cyanGlow/40 transition-all duration-300 shadow-xl group-hover:translate-x-1">
              {/* Year Label - Mobile */}
              <div className="sm:hidden mb-3">
                <span className="text-[11px] font-mono font-bold text-cyan-300 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30">
                  {item.year}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-[#0B1023] border border-white/10">
                  {iconMap[item.icon] || <Rocket className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyanGlow transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs font-mono text-cyan-400">{item.role}</span>
                </div>
              </div>

              <p className="text-textSecondary text-xs sm:text-sm leading-relaxed mb-4 mt-2">
                {item.description}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                {item.badges.map((badge) => (
                  <span
                    key={badge}
                    className="glass-pill px-3 py-1 rounded-full text-[11px] font-mono text-textPrimary"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
