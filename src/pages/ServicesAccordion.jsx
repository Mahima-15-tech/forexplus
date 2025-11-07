import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
/**
 * ServicesAccordion (content updated)
 * - Clicking "Explore" or Read more navigates to /services/{id} (pages added below)
 * - Replace images at /images/services/... as required
 */

export default function ServicesAccordion({
  services = [
    {
      id: "foundations",
      title: "Market Foundations",
      short: "Core market structure, price discovery & order flow basics.",
      content: `Market Foundations teaches you how markets actually move — not myths and buzzwords. You'll learn how liquidity, order books, bid-ask dynamics, and market participants interact to create price. We break down timeframes, typical intraday micro-structures, and how to read raw tape and level data to identify structural edges. The emphasis is practical: every concept is paired with simple, reproducible checks you can run against live feeds or historical ticks. By the end of this module you'll be able to explain why a move happened, where the likely liquidity nodes sit, and where a smart, rules-based participant would place orders.`,
      img: "/images/grid1.webp",
      icon: "/images/grid1.webp",
    },

    {
      id: "strategy-design",
      title: "Quantitative Strategy Design",
      short: "From hypotheses to repeatable, measurable algo strategies.",
      content: `Strategy Design shows you how to convert trading ideas into robust, testable strategies. We cover hypothesis framing, signal construction, feature selection, and rule-based entry & exit logic. The module emphasizes defensible decisions — how to avoid curve-fitting, select realistic execution assumptions, and build parameterized strategies that survive walk-forward tests. Example strategy blueprints include mean-reversion, momentum breakout, volatility targeting and multi-timeframe signal fusion, with pseudocode and step-by-step rationale for each.`,
      img: "/images/services/strategy-design.jpg",
      icon: "/images/icons/strategy.svg",
    },

    {
      id: "backtesting",
      title: "Backtesting & Validation",
      short: "Data hygiene, backtest design, walk-forward and robustness suites.",
      content: `Backtesting & Validation teaches the architecture of trustworthy historical testing. You'll learn data sourcing and cleaning, realistic slippage & transaction-cost models, event-driven vs vectorized backtests, and techniques like walk-forward analysis, Monte Carlo resampling, and ensemble testing to measure fragility. We include checklists to spot common biases (look-ahead, survivorship, label leakage) and real examples that show how a superficially attractive result can vanish once proper controls are applied.`,
      img: "/images/services/backtesting.jpg",
      icon: "/images/icons/backtesting.svg",
    },

    {
      id: "risk-portfolio",
      title: "Risk & Portfolio Management",
      short: "Position sizing, risk budgeting and portfolio-level controls.",
      content: `Risk & Portfolio Management reframes trading from 'single-trade' thinking to portfolio orchestration. Topics include position sizing methods, Kelly vs fixed fractional, volatility scaling, drawdown control, tail-risk mitigation, and simple stress-test frameworks. We show how to build allocation templates that balance correlation, capacity, and risk of ruin, plus how to implement automated limits and circuit-breakers so your algos behave conservatively under regime shifts.`,
      img: "/images/services/risk-portfolio.jpg",
      icon: "/images/icons/risk.svg",
    },

    {
      id: "execution",
      title: "Execution & Infrastructure",
      short: "Smart order routing, brokers, market-impact and latency tradeoffs.",
      content: `Execution & Infrastructure covers the engineering side of profitable automation. Learn practical approaches to order sizing, child-order slicing, limit vs market trade-offs, and how different brokers & APIs affect slippage and fill quality. We discuss supervised vs unmanaged execution, backtests that include execution simulation, monitoring, and how to instrument systems for observability and safe failover. The goal is to make execution predictable and auditable rather than a hidden source of losses.`,
      img: "/images/services/execution.jpg",
      icon: "/images/icons/execution.svg",
    },

    {
      id: "dev-practice",
      title: "Algo Development Lab",
      short: "Hands-on development patterns for building, testing and deploying algos.",
      content: `The Algo Development Lab is a workshop-style module focused on engineering reproducibility. We walk through project layouts, version-controlled backtests, unit tests for signal functions, data contracts, CI for strategy regressions, and safe deployment practices (feature flags, canary runs, replay-based QA). Example notebooks and templates are provided so you can take an idea from prototype to a deployable service with clear rollback and monitoring hooks.`,
      img: "/images/services/dev-lab.jpg",
      icon: "/images/icons/devlab.svg",
    },

    {
      id: "trading-mindset",
      title: "Trader Mindset & Decision Science",
      short: "Cognitive biases, process-driven decisions and behavioral resilience.",
      content: `Trader Mindset & Decision Science examines how human factors affect systematic trading. We explain common cognitive biases (recency, confirmation, overfitting to noise), construct decision frameworks to reduce emotional intervention, and build routines for post-trade review and continual improvement. Exercises include creating a personal trading checklist, logging schemas for decisions vs outcomes, and ways to integrate human oversight without harming statistical consistency.`,
      img: "/images/services/mindset.jpg",
      icon: "/images/icons/mindset.svg",
    },
  ],
  defaultOpenId = "foundations",
}) {
  const [openId, setOpenId] = useState(defaultOpenId);
  const headingRefs = useRef({});

  useEffect(() => {
    const nodes = Object.values(headingRefs.current).filter(Boolean);
    const onKey = (e) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
      const idx = nodes.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      if (e.key === "ArrowDown") {
        const next = nodes[idx + 1] || nodes[0];
        next?.focus();
      } else if (e.key === "ArrowUp") {
        const prev = nodes[idx - 1] || nodes[nodes.length - 1];
        prev?.focus();
      } else if (e.key === "Home") {
        nodes[0]?.focus();
      } else if (e.key === "End") {
        nodes[nodes.length - 1]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const panelVariants = {
    hidden: { opacity: 0, height: 0 },
    show: { opacity: 1, height: "auto" },
  };

  return (
    <section className="bg-[#151518] text-white py-16">
      <div className="max-w-8xl mx-auto px-6 lg:px-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Our{" "}
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Education & Services
            </span>
          </h2>
          <p className="text-gray-300 max-w-2xl mt-3">
            Premium-grade services built for traders — written, practical and engineered for reproducible outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4 md:col-span-1">
            {services.map((s, i) => {
              const active = openId === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setOpenId(s.id)}
                  className={`w-full text-left p-4 rounded-2xl transition transform focus:outline-none
                    ${active ? "bg-[#0f1116] border border-white/8 shadow-[0_10px_30px_rgba(8,200,150,0.06)]" : "bg-[#0f1116]/40 border border-white/6 hover:scale-[1.01]"}`}
                  aria-expanded={active}
                >
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 mt-1">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center
                        ${active ? "bg-linear-to-r from-green-400 to-blue-400 text-black" : "bg-white/6 text-gray-200"}`}
                        style={{ boxShadow: active ? "inset 0 0 26px rgba(0,0,0,0.35)" : undefined }}
                      >
                        {s.icon ? (
                          <img src={s.icon} alt="" className="w-6 h-6" />
                        ) : (
                          <span className="font-semibold">{s.title.charAt(0)}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-md md:text-lg font-semibold">{s.title}</h3>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${active ? "rotate-180 text-green-400" : "text-gray-400"}`}
                        />
                      </div>
                      <p className="text-sm text-gray-300 mt-1 line-clamp-2">{s.short}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-2">
            <div className="space-y-6">
              {services.map((s) => {
                const isOpen = openId === s.id;
                return (
                  <article key={s.id} className="rounded-2xl overflow-hidden bg-transparent border border-white/6 shadow-lg">
                    <header>
                      <button
                        ref={(el) => (headingRefs.current[s.id] = el)}
                        onClick={() => setOpenId((prev) => (prev === s.id ? null : s.id))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setOpenId((prev) => (prev === s.id ? null : s.id));
                          }
                        }}
                        aria-expanded={isOpen}
                        aria-controls={`panel-${s.id}`}
                        className="w-full flex items-center justify-between p-4 md:p-6 focus:outline-none"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl bg-linear-to-r from-green-400 to-blue-400 flex items-center justify-center text-black font-bold text-lg">
                            {s.title.split(" ").slice(0, 2).map((t) => t[0]).join("")}
                          </div>

                          <div>
                            <h4 className="text-lg md:text-2xl font-semibold">{s.title}</h4>
                            <p className="text-sm text-gray-300 mt-1 line-clamp-2 md:line-clamp-3">{s.short}</p>
                          </div>
                        </div>

                        <div className="text-sm text-gray-400 hidden md:block">{isOpen ? "Close" : "Read more"}</div>
                      </button>
                    </header>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`panel-${s.id}`}
                          key="panel"
                          initial="hidden"
                          animate="show"
                          exit="hidden"
                          variants={panelVariants}
                          transition={{ duration: 0.36, ease: "easeInOut" }}
                          className="px-4 md:px-6 pb-6 md:pb-8"
                        >
                          {s.img && (
                            <div className="w-full rounded-xl overflow-hidden mb-4">
                              <img
                                src={s.img}
                                alt={s.title}
                                className="w-full h-44 md:h-56 object-cover rounded-lg"
                                draggable={false}
                              />
                            </div>
                          )}

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="md:col-span-2 space-y-4 text-gray-300">
                              <p className="leading-relaxed">{s.content}</p>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="p-4 rounded-lg bg-[#0b0b0d]/50 border border-white/4">
                                  <h5 className="font-semibold mb-1">What you get</h5>
                                  <ul className="text-sm text-gray-300 list-disc pl-5 space-y-1">
                                    <li>Hands-on labs & example strategies</li>
                                    <li>Downloadable notes & checklists</li>
                                    <li>Code templates & reproducible tests</li>
                                  </ul>
                                </div>

                                <div className="p-4 rounded-lg bg-[#0b0b0d]/50 border border-white/4">
                                  <h5 className="font-semibold mb-1">Who it's for</h5>
                                  <p className="text-sm text-gray-300">Traders and builders seeking repeatable, measurable results through written, practice-centered learning.</p>
                                </div>
                              </div>

                              <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                              <Link to={`/services/${s.id}`} className="inline-flex items-center justify-center bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-5 py-2 rounded-lg shadow hover:scale-[1.02] transition">
  Explore {s.title}
</Link>

                                <a href="/contact" className="text-sm text-gray-400 underline">
                                  Contact Sales
                                </a>
                              </div>
                            </div>

                            <aside className="md:col-span-1">
                              <div className="p-4 rounded-xl bg-[#0f1116] border border-white/6">
                                <h6 className="text-sm text-gray-300 mb-2">Quick facts</h6>
                                <ul className="text-sm text-gray-300 space-y-2">
                                  <li><strong>Format:</strong> Written modules & labs</li>
                                  <li><strong>Duration:</strong> Self-paced (estimated 2–8 weeks)</li>
                                  <li><strong>Level:</strong> Beginner → Advanced</li>
                                  <li><strong>Access:</strong> Lifetime read access & updates</li>
                                </ul>
                                <div className="mt-4">
                                  <a href={`/services/${s.id}`} className="block text-center text-sm px-3 py-2 rounded bg-white/5 hover:bg-white/8">
                                    View full details
                                  </a>
                                </div>
                              </div>
                            </aside>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
