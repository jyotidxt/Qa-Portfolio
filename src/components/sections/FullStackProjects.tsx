"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, Sparkles, ShoppingBag, Mic, Bot } from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolioData";

const iconMap: Record<string, React.ReactNode> = {
  velora: <ShoppingBag className="w-5 h-5 text-pink-400" />,
  bolobiz: <Mic className="w-5 h-5 text-cyan-400" />,
  "personal-ai-orchestrator": <Bot className="w-5 h-5 text-purple-400" />,
};

export const FullStackProjectsSection = () => {
  return (
    <section id="fullstack" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2 block flex items-center justify-center gap-1.5">
          <Code2 className="w-4 h-4" /> FULL STACK & AI APPLICATIONS
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Full Stack & AI Projects
        </h2>
        <p className="text-textSecondary text-sm sm:text-base mt-3 max-w-xl mx-auto">
          High-impact web products combining React 19, Next.js, Gemini API, and clean scalable backend architecture.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanGlow mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PORTFOLIO_DATA.fullStackProjects.map((project: Project, idx: number) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="glass-card rounded-3xl p-6 border border-white/10 hover:border-cyanGlow/40 shadow-xl flex flex-col justify-between group transition-all relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-purple-500/10 via-cyan-500/10 to-transparent rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />

            <div>
              {/* Card Top Icon & Title */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-[#0B1023] border border-white/10 shadow-inner">
                  {iconMap[project.id] || <Sparkles className="w-5 h-5 text-cyanGlow" />}
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-textSecondary uppercase">
                  {project.category}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyanGlow transition-colors">
                {project.title}
              </h3>

              <p className="text-textSecondary text-xs sm:text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Impact Callout */}
              {project.impact && (
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs mb-4">
                  <span className="font-semibold text-cyan-300">Impact: </span>
                  {project.impact}
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-pill px-2.5 py-1 rounded-md text-[11px] font-mono text-textPrimary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-cyanGlow hover:text-white flex items-center gap-1 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-textSecondary hover:text-white flex items-center gap-1 transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
