"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, ArrowRight, Github, Linkedin, Terminal } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Hero3DCanvas } from "@/components/canvas/Hero3DCanvas";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Top Internship Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill border border-cyanGlow/30 mb-6 group cursor-pointer hover:border-cyanGlow/60 shadow-lg shadow-cyanGlow/10"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-cyanGlow animate-ping" />
            <span className="text-xs font-mono text-cyan-300 font-medium tracking-wide">
              {PORTFOLIO_DATA.personal.badge}
            </span>
          </motion.div>

          {/* Main Hero Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Hi, I'm <span className="text-gradient-hero">Jyoti</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl sm:text-2xl font-medium text-textPrimary mb-4 leading-snug max-w-2xl"
          >
            I build AI products, test software like a quality analyst, and design experiences people love.
          </motion.p>

          {/* Short Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base sm:text-lg text-textSecondary mb-8 max-w-xl font-normal leading-relaxed"
          >
            {PORTFOLIO_DATA.personal.heroDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#qa-projects"
              className="relative group overflow-hidden px-8 py-4 rounded-xl bg-gradient-to-r from-neonPurple via-electricBlue to-cyanGlow text-white font-semibold text-sm shadow-xl shadow-neonPurple/30 hover:shadow-cyanGlow/50 transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <ShieldCheck className="w-5 h-5 text-cyanGlow" />
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-xl glass-pill text-white font-semibold text-sm hover:border-cyanGlow/50 transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto border border-white/10"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Quick Social & Tech Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 pt-6 border-t border-white/10 flex items-center gap-6 text-textSecondary text-xs font-mono"
          >
            <span className="flex items-center gap-2 text-cyan-400">
              <Terminal className="w-4 h-4" />
              QA + Full Stack + AI
            </span>
            <span className="text-white/20">|</span>
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyanGlow flex items-center gap-1 transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyanGlow flex items-center gap-1 transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </motion.div>
        </motion.div>

        {/* Right 3D Interactive Canvas Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          <div className="w-full relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-neonPurple/20 to-cyanGlow/20 rounded-full blur-3xl -z-10 animate-pulse-glow" />
            <Hero3DCanvas />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
