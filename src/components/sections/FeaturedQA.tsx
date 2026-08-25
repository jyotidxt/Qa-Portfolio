"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ExternalLink,
  Github,
  Play,
  Activity,
  Cpu,
  Database,
  CheckCircle,
  AlertTriangle,
  FileCode,
  BarChart3,
  Layers,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolioData";
import confetti from "canvas-confetti";

export const FeaturedQASection = () => {
  const [activeTabCard1, setActiveTabCard1] = useState<"heatmap" | "suite" | "ai">("heatmap");
  const [activeTabCard2, setActiveTabCard2] = useState<"api" | "sql" | "playwright">("api");
  const [testRunStatus, setTestRunStatus] = useState<"idle" | "running" | "success">("idle");

  const handleSimulateTestRun = () => {
    setTestRunStatus("running");
    setTimeout(() => {
      setTestRunStatus("success");
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#8B5CF6", "#3B82F6", "#22D3EE"],
      });
    }, 1200);
  };

  const card1 = PORTFOLIO_DATA.featuredQAProjects[0]; // TestPilot AI
  const card2 = PORTFOLIO_DATA.featuredQAProjects[1]; // NeoBank QA

  return (
    <section id="qa-projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-3">
          <ShieldCheck className="w-4 h-4 text-cyanGlow" /> PRIMARY HIGHLIGHT
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Featured Quality Engineering Projects
        </h2>
        <p className="text-textSecondary text-sm sm:text-base mt-3 max-w-2xl mx-auto">
          Deep-dive interactive showcases proving manual precision, automated Playwright execution, and AI test generation.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-neonPurple via-electricBlue to-cyanGlow mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="space-y-16">
        {/* CARD 1: TESTPILOT AI */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          className="glass-card rounded-3xl p-6 sm:p-10 border border-white/10 hover:border-purple-500/50 shadow-2xl relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-600/20 via-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none group-hover:opacity-100 opacity-60 transition-opacity" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full">
              <div>
                {/* Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {card1.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/30 flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 group-hover:text-cyanGlow transition-colors">
                  {card1.title}
                </h3>

                {/* Description */}
                <p className="text-textSecondary text-base leading-relaxed mb-6">
                  {card1.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-2xl bg-[#0B1023]/80 border border-white/5">
                  {card1.metrics?.map((m) => (
                    <div key={m.label} className="text-center">
                      <div className="text-lg sm:text-xl font-bold font-mono text-cyanGlow">{m.value}</div>
                      <div className="text-[11px] text-textSecondary">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2 mb-8 text-xs text-textPrimary">
                  {card1.highlights?.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href={card1.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-neonPurple to-cyanGlow text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-neonPurple/25 hover:shadow-cyanGlow/40 transition-all"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
                <a
                  href={card1.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl glass-pill text-white font-semibold text-xs flex items-center gap-2 border border-white/10 hover:border-cyanGlow/40 transition-all"
                >
                  <Github className="w-4 h-4" /> View GitHub Repository
                </a>
              </div>
            </div>

            {/* Right Interactive QA Preview Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#070C1E] border border-white/15 p-4 shadow-2xl relative overflow-hidden">
                {/* Mockup Header Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="text-xs font-mono text-textSecondary ml-2">
                      testpilot-ai.engine // v2.4
                    </span>
                  </div>

                  {/* Interactive Tab Switcher */}
                  <div className="flex gap-1 bg-[#0B1023] p-1 rounded-lg border border-white/10 text-[11px] font-mono">
                    <button
                      onClick={() => setActiveTabCard1("heatmap")}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        activeTabCard1 === "heatmap" ? "bg-purple-500/30 text-purple-300" : "text-textSecondary"
                      }`}
                    >
                      Heatmap
                    </button>
                    <button
                      onClick={() => setActiveTabCard1("suite")}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        activeTabCard1 === "suite" ? "bg-cyan-500/30 text-cyan-300" : "text-textSecondary"
                      }`}
                    >
                      Playwright Spec
                    </button>
                  </div>
                </div>

                {/* Tab Content Display */}
                {activeTabCard1 === "heatmap" ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-textSecondary font-mono">
                      <span>Application Risk Surface</span>
                      <span className="text-emerald-400">98% Coverage</span>
                    </div>

                    {/* Interactive Heatmap Matrix Grid */}
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { name: "Auth API", risk: "Low", score: 98, color: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300" },
                        { name: "Payment Edge", risk: "Medium", score: 85, color: "bg-amber-500/20 border-amber-500/40 text-amber-300" },
                        { name: "Gemini Sync", risk: "Low", score: 96, color: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300" },
                        { name: "User DB", risk: "Critical Check", score: 100, color: "bg-purple-500/20 border-purple-500/40 text-purple-300" },
                      ].map((item) => (
                        <div key={item.name} className={`p-3 rounded-xl border ${item.color} flex flex-col justify-between`}>
                          <span className="text-[11px] font-semibold">{item.name}</span>
                          <span className="text-xs font-mono font-bold mt-2">{item.score}%</span>
                        </div>
                      ))}
                    </div>

                    {/* Live Simulation Runner Button */}
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs text-textSecondary font-mono flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-cyan-400" /> Live Playwright Test Suite
                      </span>
                      <button
                        onClick={handleSimulateTestRun}
                        disabled={testRunStatus === "running"}
                        className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-neonPurple to-cyanGlow text-white text-xs font-mono font-semibold flex items-center gap-1.5 shadow"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        {testRunStatus === "running"
                          ? "Executing..."
                          : testRunStatus === "success"
                          ? "Passed (0.8s)"
                          : "Run Specs"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#050816] p-3 rounded-xl text-[11px] font-mono text-cyan-300 overflow-x-auto border border-white/5 space-y-1">
                    <p className="text-purple-400">// Playwright E2E Automated Spec generated by Gemini API</p>
                    <p>import &#123; test, expect &#125; from '@playwright/test';</p>
                    <p className="pt-1 text-white">test('Verify AI testcase scenario generation', async (&#123; page &#125;) =&gt; &#123;</p>
                    <p className="pl-4 text-emerald-400">await page.goto('https://testpilot.ai/dashboard');</p>
                    <p className="pl-4 text-emerald-400">await page.click('button#generate-matrix');</p>
                    <p className="pl-4 text-cyan-400">await expect(page.locator('.risk-heatmap')).toBeVisible();</p>
                    <p className="text-white">&#125;);</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* CARD 2: NEOBANK QA SUITE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          className="glass-card rounded-3xl p-6 sm:p-10 border border-white/10 hover:border-cyan-500/50 shadow-2xl relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-cyan-600/20 via-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none group-hover:opacity-100 opacity-60 transition-opacity" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Interactive QA Analytics Preview */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-2xl bg-[#070C1E] border border-white/15 p-4 shadow-2xl relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-cyanGlow" />
                    <span className="text-xs font-mono text-white font-semibold">
                      neobank.qa-validator // SQL & API Suite
                    </span>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-1 bg-[#0B1023] p-1 rounded-lg border border-white/10 text-[11px] font-mono">
                    <button
                      onClick={() => setActiveTabCard2("api")}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        activeTabCard2 === "api" ? "bg-cyan-500/30 text-cyan-300" : "text-textSecondary"
                      }`}
                    >
                      API Suite
                    </button>
                    <button
                      onClick={() => setActiveTabCard2("sql")}
                      className={`px-2.5 py-1 rounded transition-colors ${
                        activeTabCard2 === "sql" ? "bg-purple-500/30 text-purple-300" : "text-textSecondary"
                      }`}
                    >
                      SQL Audit
                    </button>
                  </div>
                </div>

                {/* Display */}
                {activeTabCard2 === "api" ? (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                      <span className="flex items-center gap-2 font-bold">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-[10px]">POST</span>
                        /api/v1/ledger/transfer
                      </span>
                      <span className="text-[11px]">200 OK • 42ms</span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                      <span className="flex items-center gap-2 font-bold">
                        <span className="px-1.5 py-0.5 rounded bg-cyan-500/30 text-[10px]">GET</span>
                        /api/v1/accounts/balance
                      </span>
                      <span className="text-[11px]">200 OK • 18ms</span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300">
                      <span className="flex items-center gap-2 font-bold">
                        <span className="px-1.5 py-0.5 rounded bg-purple-500/30 text-[10px]">POST</span>
                        /api/v1/auth/oauth2
                      </span>
                      <span className="text-[11px]">201 Created • 31ms</span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#050816] p-3 rounded-xl text-[11px] font-mono text-cyan-300 border border-white/5 space-y-1">
                    <p className="text-purple-400">-- PostgreSQL Double-Entry Ledger Verification Query</p>
                    <p className="text-white">SELECT sender_id, receiver_id, amount, timestamp</p>
                    <p className="text-white">FROM ledger_transactions</p>
                    <p className="text-emerald-400">WHERE status = 'COMPLETED' AND amount &gt; 10000</p>
                    <p className="text-amber-300">ORDER BY timestamp DESC;</p>
                    <p className="pt-2 text-textSecondary">// Result: 0 anomalies, 100% ACID double-entry balance</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Info Column */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between h-full">
              <div>
                {/* Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {card2.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 flex items-center gap-1"
                    >
                      <ShieldCheck className="w-3 h-3 text-cyan-400" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 group-hover:text-cyanGlow transition-colors">
                  {card2.title}
                </h3>

                {/* Description */}
                <p className="text-textSecondary text-base leading-relaxed mb-6">
                  {card2.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-2xl bg-[#0B1023]/80 border border-white/5">
                  {card2.metrics?.map((m) => (
                    <div key={m.label} className="text-center">
                      <div className="text-lg sm:text-xl font-bold font-mono text-cyanGlow">{m.value}</div>
                      <div className="text-[11px] text-textSecondary">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2 mb-8 text-xs text-textPrimary">
                  {card2.highlights?.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href={card2.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-electricBlue to-cyanGlow text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-electricBlue/25 hover:shadow-cyanGlow/40 transition-all"
                >
                  <ExternalLink className="w-4 h-4" /> Live Suite Demo
                </a>
                <a
                  href={card2.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl glass-pill text-white font-semibold text-xs flex items-center gap-2 border border-white/10 hover:border-cyanGlow/40 transition-all"
                >
                  <Github className="w-4 h-4" /> View GitHub Repository
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
