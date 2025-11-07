// src/components/FeaturesAdvanced.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * FeaturesAdvanced.jsx
 * - TailwindCSS required
 * - Framer Motion optional (used for subtle reveal)
 *
 * Usage: <FeaturesAdvanced />
 */

const FEATURES = [
  {
    title: "100% Automation",
    desc: "SpeedBot handles the full trade cycle from signal to execution without manual intervention.",
  },
  {
    title: "No-Code Strategy Builder",
    desc: "Design trading logic with visual tools — no programming skills required.",
  },
  {
    title: "TradingView Signal → Live Execution",
    desc: "Convert TradingView alerts into live trades on top brokers instantly and reliably.",
  },
  {
    title: "Ready-Made Algo Templates",
    desc: "Launch expert templates for options, futures and intraday trading in a few clicks.",
  },
  {
    title: "Advanced Risk Controls",
    desc: "Protect capital with automated stop-loss, targets, trailing SL and daily risk limits.",
  },
  {
    title: "Live P&L & Performance Tracking",
    desc: "Track every trade in real time with clear metrics, logs and profitability insights.",
  },
  {
    title: "Mobile-Friendly, Cloud-Based",
    desc: "Use SpeedBot from desktop or mobile anytime — zero downloads, cloud execution.",
  },
  {
    title: "Multi-Broker Support",
    desc: "Trade across Zerodha, Angel One, MT5 and more — all from a single platform.",
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = {
  hidden: { opacity: 0, y: 10, scale: 0.995 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.2, 0.9, 0.25, 1] } },
};

export default function FeaturesAdvanced() {
  return (
    <section className="py-16 bg-gradient-to-b from-[#070709] via-[#0b0b0d] to-[#060607]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              SpeedBot
            </span>{" "}
            Algo Trading Features That Matter
          </h2>
          <p className="mt-3 text-gray-400 max-w-2xl mx-auto">
            Automation, low-latency execution, advanced risk controls and platform integrations —
            everything traders need to go live and scale.
          </p>
        </div>

        {/* Card wrapper */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="bg-gradient-to-tr from-white/2 via-white/1 to-transparent border border-white/6 rounded-2xl p-6 md:p-10 shadow-[0_20px_80px_rgba(2,6,23,0.6)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {FEATURES.map((f, idx) => (
              <motion.div
                key={f.title}
                variants={item}
                className="flex items-start gap-4 md:gap-6 p-4 md:p-5 rounded-xl hover:translate-y-[-4px] transition-transform"
              >
                {/* gradient circular check icon */}
                <div className="shrink-0">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(59,130,246,0.06), rgba(16,185,129,0.04))",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.03)",
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <defs>
                        <linearGradient id={`g-${idx}`} x1="0" x2="1" y1="0" y2="1">
                          <stop offset="0" stopColor="#5EEAD4" />
                          <stop offset="1" stopColor="#60A5FA" />
                        </linearGradient>
                      </defs>
                      <circle cx="12" cy="12" r="10" stroke={`url(#g-${idx})`} strokeWidth="1.6" fill="transparent" opacity="0.95" />
                      <path d="M7 12.5l2.5 2.5L17 8" stroke={`url(#g-${idx})`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                {/* text */}
                <div>
                  <h4 className="text-sm md:text-lg font-semibold text-white">{f.title}</h4>
                  <p className="mt-1 text-[13px] md:text-sm text-gray-300 max-w-xl">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* subtle footer / CTA */}
          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm">
              Trusted by systematic traders — built for reliability and low latency.
            </div>

            <div className="flex gap-3">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-4 py-2 rounded-full shadow-lg hover:scale-[1.02] transition"
              >
                Get a Demo
              </a>
              <a href="/docs" className="text-sm text-gray-300 underline hidden md:inline">
                View Docs
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
