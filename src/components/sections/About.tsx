"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserCheck, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

// Animated counter hook
const CountUp = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // ms
      const steps = 60;
      const increment = end / steps;
      const stepTime = duration / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <span ref={ref} className="font-extrabold text-3xl sm:text-4xl text-gradient-purple-cyan font-mono">
      {count}
      {suffix}
    </span>
  );
};

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Title Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2 block flex items-center justify-center gap-1.5">
          <UserCheck className="w-4 h-4" /> ABOUT ME
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          {PORTFOLIO_DATA.personal.aboutHeading}
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanGlow mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Story & Quality Mindset */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <div className="glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neonPurple/10 rounded-full blur-2xl group-hover:bg-cyanGlow/20 transition-all duration-500" />

            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-cyanGlow" />
              Bridging Software Quality & Modern AI Engineering
            </h3>

            <p className="text-textSecondary leading-relaxed text-base sm:text-lg mb-6">
              {PORTFOLIO_DATA.personal.aboutBody}
            </p>

            {/* Quality Mindset Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10 text-sm">
              {[
                "Zero-Flaw Quality Mindset",
                "Automated Playwright Pipelines",
                "Full Stack React / Next.js Craft",
                "Gemini API & AI Workflows",
                "API & SQL Database Validation",
                "2026 Internship Candidate",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-textPrimary">
                  <CheckCircle2 className="w-4 h-4 text-cyanGlow shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Animated Statistics Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 grid grid-cols-2 gap-4"
        >
          {PORTFOLIO_DATA.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col items-start justify-center hover:border-cyanGlow/40 hover:shadow-lg hover:shadow-cyanGlow/10 transition-all group"
            >
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 mb-3 group-hover:bg-cyan-500/20 group-hover:text-cyan-300 transition-colors">
                <Award className="w-5 h-5" />
              </div>
              <CountUp end={stat.value} suffix={stat.suffix} />
              <span className="text-xs font-medium text-textSecondary mt-2 tracking-wide">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
