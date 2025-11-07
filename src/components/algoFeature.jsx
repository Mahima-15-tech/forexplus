// src/components/InfoBoxes.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * InfoBoxes.jsx
 * - 3 columns on desktop, 2 on md, 1 on sm
 * - left circular icon overlaps card (absolute inside a negative margin)
 * - accessible, keyboard-focusable
 * - framer-motion for subtle reveal animation (optional)
 */

const ITEMS = [
  { id: 1, title: "What is Forex?", subtitle: "Basics of currency trading", icon: forexIcon },
  { id: 2, title: "What is CFD Trading?", subtitle: "Contract for difference overview", icon: cfdIcon },
  { id: 3, title: "What is Leverage?", subtitle: "How leverage works", icon: leverageIcon },
  { id: 4, title: "What is Stop Loss?", subtitle: "Protect capital with SL", icon: stopLossIcon },
  { id: 5, title: "Simple Trading Example", subtitle: "A walk-through trade example", icon: exampleIcon },
  { id: 6, title: "Online Trading", subtitle: "Platforms & execution", icon: onlineIcon },
  { id: 7, title: "What is ETF Trading?", subtitle: "ETF basics & usage", icon: etfIcon },
  { id: 8, title: "What is Bitcoin?", subtitle: "Intro to Bitcoin", icon: bitcoinIcon },
  { id: 9, title: "Cryptocurrency Trading", subtitle: "Trade crypto safely", icon: cryptoIcon },
];

// ---------- Inline SVG icon components (simple, change as needed) ----------
function forexIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <path d="M7 7h10M7 12h10M7 17h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function cfdIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 6v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function leverageIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <path d="M6 18l6-12 6 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function stopLossIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <path d="M12 8v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 12h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
function exampleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function onlineIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 20h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function etfIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <path d="M12 3v18M3 9h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function bitcoinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 8h2a2 2 0 010 4h-2v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function cryptoIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" {...props}>
      <rect x="4" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 20h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// ---------- Card component ----------
function InfoCard({ item, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="relative group"
    >
      {/* container */}
      <div
        tabIndex={0}
        className="relative rounded-lg border border-gray-200 bg-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-400 transition-transform transform hover:-translate-y-1"
        style={{ minHeight: 96 }}
      >
        {/* left circle icon (overlapping) */}
        <div className="absolute -left-6 top-1/2 -translate-y-1/2">
          <div className="w-20 h-20 rounded-full bg-gray-200 border border-gray-100 shadow flex items-center justify-center">
            <div className="text-slate-700">
              {/* render icon with a subtle gradient color */}
              <div className="w-7 h-7 bg-linear-to-r from-green-400 to-blue-400 bg-clip-text ">{item.icon({})}</div>
            </div>
          </div>
        </div>

        {/* content area -> add left padding to avoid overlap */}
        <div className="pl-20 pr-6 py-6">
          <h4 className="text-lg md:text-xl font-semibold text-slate-900">{item.title}</h4>
          <p className="mt-2 text-sm text-slate-800">{item.subtitle}</p>
        </div>

        {/* subtle right arrow on hover */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-400">
            <path d="M5 12h14M13 5l6 7-6 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </motion.article>
  );
}

// ---------- Main exported component ----------
export default function InfoBoxes() {
  return (
    <section className="py-34 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* optional heading */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-6xl font-extrabold bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Learn Trading Basics</h2>
          <p className="text-sm text-slate-200 mt-2 max-w-2xl">Short guides to trading concepts and platform features.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {ITEMS.map((it, idx) => (
            <InfoCard key={it.id} item={it} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
