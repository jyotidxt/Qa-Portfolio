"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Sparkles, Terminal, Code, Cpu, Mail, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ["hero", "about", "skills", "qa-projects", "fullstack", "timeline", "bento", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "QA Engineering", href: "#qa-projects", highlight: true },
    { name: "Full Stack", href: "#fullstack" },
    { name: "Timeline", href: "#timeline" },
    { name: "Building", href: "#bento" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 bg-[#050816]/75 backdrop-blur-xl border-b border-white/10 shadow-2xl" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-neonPurple to-cyanGlow p-[1px] shadow-lg shadow-neonPurple/20 group-hover:shadow-cyanGlow/40 transition-all duration-300">
            <div className="w-full h-full bg-[#0B1023] rounded-[11px] flex items-center justify-center">
              <span className="font-bold text-lg text-gradient-purple-cyan">J</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-white tracking-wide group-hover:text-cyanGlow transition-colors">
              Jyoti
            </span>
            <span className="text-[10px] text-cyan-400/90 font-mono tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              QA + AI ENGINEER
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#0B1023]/80 p-1.5 rounded-full border border-white/10 backdrop-blur-md shadow-inner">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive ? "text-white font-semibold" : "text-textSecondary hover:text-white"
                } ${link.highlight ? "text-cyan-300" : ""}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-neonPurple/40 to-cyanGlow/40 rounded-full border border-cyan-400/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1">
                  {link.highlight && <Shield className="w-3 h-3 text-cyan-400" />}
                  {link.name}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right CTA Badge */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="relative group overflow-hidden px-4 py-2 rounded-full text-xs font-medium bg-gradient-to-r from-neonPurple to-electricBlue text-white shadow-lg shadow-neonPurple/25 hover:shadow-cyanGlow/40 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Hire Jyoti
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyanGlow to-softPink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B1023]/95 border-b border-white/10 backdrop-blur-2xl px-4 pt-3 pb-6 mt-2 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-textPrimary hover:bg-white/5 hover:text-cyanGlow transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  {link.highlight && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      QA Core
                    </span>
                  )}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 text-center py-3 rounded-xl bg-gradient-to-r from-neonPurple via-electricBlue to-cyanGlow text-white text-sm font-semibold shadow-lg shadow-neonPurple/30"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
