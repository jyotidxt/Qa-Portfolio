"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, CheckCircle2, LayoutTemplate, Server, Palette, Workflow, Sparkles, ArrowUpRight, X } from "lucide-react";
import { PORTFOLIO_DATA, BentoItem } from "@/data/portfolioData";

const iconMap: Record<string, React.ReactNode> = {
  Bot: <Bot className="w-6 h-6 text-purple-400" />,
  CheckCircle2: <CheckCircle2 className="w-6 h-6 text-cyan-400" />,
  LayoutTemplate: <LayoutTemplate className="w-6 h-6 text-pink-400" />,
  Server: <Server className="w-6 h-6 text-emerald-400" />,
  Palette: <Palette className="w-6 h-6 text-amber-400" />,
  Workflow: <Workflow className="w-6 h-6 text-blue-400" />,
};

export const BentoGridSection = () => {
  const [selectedItem, setSelectedItem] = useState<BentoItem | null>(null);

  return (
    <section id="bento" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2 block flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4" /> CORE PASSIONS & ENGINEERING PILLARS
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          What I Love Building
        </h2>
        <p className="text-textSecondary text-sm sm:text-base mt-3 max-w-xl mx-auto">
          Interactive Bento cards illustrating my multi-disciplinary engineering approach.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanGlow mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.bentoGrid.map((item: BentoItem, idx: number) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            onClick={() => setSelectedItem(item)}
            className={`${item.colSpan} glass-card p-8 rounded-3xl border border-white/10 hover:border-cyanGlow/50 shadow-xl relative overflow-hidden group cursor-pointer flex flex-col justify-between min-h-[220px] transition-all`}
          >
            {/* Background Gradient Mesh */}
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

            <div>
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="p-3 rounded-2xl bg-[#0B1023]/90 border border-white/10 shadow-lg">
                  {iconMap[item.icon] || <Sparkles className="w-6 h-6" />}
                </div>
                <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/10 text-cyan-300 border border-white/10 uppercase tracking-wide">
                  {item.tag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyanGlow transition-colors relative z-10">
                {item.title}
              </h3>
              <p className="text-xs font-mono text-cyan-400 mb-3 relative z-10">{item.subtitle}</p>
              <p className="text-textSecondary text-xs sm:text-sm leading-relaxed relative z-10">
                {item.description}
              </p>
            </div>

            {/* Bottom Interaction Cue */}
            <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-textSecondary relative z-10 group-hover:text-white transition-colors">
              <span>Click to view details</span>
              <ArrowUpRight className="w-4 h-4 text-cyanGlow group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Micro-modal for Bento Item Details */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#050816]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-w-lg w-full p-8 rounded-3xl border border-cyanGlow/40 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#0B1023] border border-white/10">
                  {iconMap[selectedItem.icon]}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{selectedItem.title}</h3>
                  <span className="text-xs font-mono text-cyan-400">{selectedItem.tag}</span>
                </div>
              </div>

              <p className="text-textSecondary leading-relaxed mb-6 text-sm">
                {selectedItem.description}
              </p>

              <div className="p-4 rounded-2xl bg-[#0B1023] border border-white/10 text-xs font-mono text-cyan-300">
                <p className="text-purple-400 font-bold mb-1">// Jyoti's Philosophy:</p>
                <p>
                  "Quality engineering is not an afterthought; it is built into the architecture from day zero."
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
