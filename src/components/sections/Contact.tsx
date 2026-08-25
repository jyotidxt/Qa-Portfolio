"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Github, Linkedin, Sparkles, CheckCircle2, MessageSquare } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import confetti from "canvas-confetti";

export const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#8B5CF6", "#3B82F6", "#22D3EE", "#EC4899"],
      });
      setFormData({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2 block flex items-center justify-center gap-1.5">
          <Mail className="w-4 h-4" /> GET IN TOUCH
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Let's build something meaningful.
        </h2>
        <p className="text-textSecondary text-sm sm:text-base mt-3 max-w-lg mx-auto">
          Available for 2026 Quality Assurance, Full Stack, and AI Engineering Internships.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanGlow mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Glassmorphic Contact Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-card p-8 sm:p-12 rounded-3xl border border-white/10 hover:border-cyanGlow/40 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-purple-600/20 via-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        {status === "success" ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-12 space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold text-white">Message Transmitted Successfully!</h3>
            <p className="text-textSecondary text-sm max-w-md mx-auto">
              Thank you for connecting! Jyoti will review your message and reply promptly.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-4 px-6 py-2.5 rounded-xl bg-white/10 text-xs font-mono text-cyan-300 hover:bg-white/20 transition-colors"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name Field */}
              <div>
                <label className="block text-xs font-mono text-textSecondary mb-2 uppercase">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#070C1E]/80 border border-white/10 text-white placeholder-textSecondary/50 text-sm focus:outline-none focus:border-cyanGlow/60 focus:ring-1 focus:ring-cyanGlow/60 transition-all"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-xs font-mono text-textSecondary mb-2 uppercase">
                  Your Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="sarah@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#070C1E]/80 border border-white/10 text-white placeholder-textSecondary/50 text-sm focus:outline-none focus:border-cyanGlow/60 focus:ring-1 focus:ring-cyanGlow/60 transition-all"
                />
              </div>
            </div>

            {/* Message Field */}
            <div>
              <label className="block text-xs font-mono text-textSecondary mb-2 uppercase">
                Your Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Tell me about your QA or Engineering internship opportunity..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#070C1E]/80 border border-white/10 text-white placeholder-textSecondary/50 text-sm focus:outline-none focus:border-cyanGlow/60 focus:ring-1 focus:ring-cyanGlow/60 transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-neonPurple via-electricBlue to-cyanGlow text-white font-semibold text-sm shadow-xl shadow-neonPurple/30 hover:shadow-cyanGlow/50 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {status === "submitting" ? (
                <span>Transmitting...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Floating Social Links Footer inside Contact Card */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-textSecondary">
          <span className="flex items-center gap-2 text-cyan-300">
            <Mail className="w-4 h-4 text-cyanGlow" />
            {PORTFOLIO_DATA.personal.email}
          </span>

          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 hover:text-cyanGlow transition-colors border border-white/10"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 hover:text-cyanGlow transition-colors border border-white/10"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
