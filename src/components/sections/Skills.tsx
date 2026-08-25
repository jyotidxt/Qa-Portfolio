"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Layout, Server, Sparkles, Terminal } from "lucide-react";
import { PORTFOLIO_DATA, SkillCategory } from "@/data/portfolioData";

const iconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
  Layout: <Layout className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2 block flex items-center justify-center gap-1.5">
          <Terminal className="w-4 h-4" /> TECHNICAL STACK & QA PROFICIENCY
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Technical Skills & Craft
        </h2>
        <p className="text-textSecondary text-sm sm:text-base mt-3 max-w-xl mx-auto">
          Categorized floating glass capsules with interactive hover illumination.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanGlow mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Grid of Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.skillCategories.map((cat: SkillCategory, idx: number) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="glass-card p-6 rounded-3xl border border-white/10 hover:border-cyanGlow/40 transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${cat.color} border shadow-lg`}>
                  {iconMap[cat.iconName] || <Cpu className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyanGlow transition-colors">
                    {cat.category}
                  </h3>
                  <span className="text-[11px] font-mono text-textSecondary">
                    {cat.skills.length} core competencies
                  </span>
                </div>
              </div>

              {/* Floating Glass Chips */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="glass-pill px-3.5 py-1.5 rounded-full text-xs font-medium text-textPrimary hover:text-cyanGlow hover:border-cyanGlow/50 hover:shadow-md hover:shadow-cyanGlow/20 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Glowing Accent Line */}
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-textSecondary">
              <span>Verified Proficiency</span>
              <span className="text-cyan-400">100% QA Standard</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
