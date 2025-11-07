import React from "react";
import { motion } from "framer-motion";

/**
 * AlgoExchangeSection.jsx
 * - Drop into src/components and import where needed
 * - Requires: tailwindcss + framer-motion
 * - Swap logos at /images/*.svg to your assets
 */

const exchanges = [
  {
    id: "delta",
    title: "Delta Exchange",
    desc:
      "Experience ultra-fast execution and access to advanced crypto derivatives — built for pro-level algo strategies.",
    logo: "/images/ex-delta.svg",
  },
  {
    id: "coindcx",
    title: "CoinDCX",
    desc:
      "India’s leading crypto exchange with deep liquidity, wide asset coverage and secure integration for automated workflows.",
    logo: "/images/ex-coindcx.svg",
  },
  {
    id: "coinswitch",
    title: "CoinSwitch",
    desc:
      "A beginner-friendly yet powerful exchange — easy connectivity for algorithmic trades with speed and convenience.",
    logo: "/images/ex-coinswitch.svg",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.995 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.08 * i, duration: 0.56, ease: [0.2, 0.9, 0.25, 1] },
  }),
};

export default function AlgoExchangeSection() {
  return (
    <section className="bg-[#0b0b0d] text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* HERO */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Get Started with Fully Automated{" "}
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Algo Trading
            </span>
          </h1>

          <p className="mt-6 text-gray-300 text-base md:text-lg">
            Maximize your trading potential with our fully automated prebuilt strategies and
            algorithm-driven execution tools.
          </p>

          <h3 className="mt-10 text-xl md:text-2xl font-semibold text-gray-100">
            What is Crypto Algo Trading?
          </h3>
          <p className="mt-3 text-gray-400 max-w-3xl mx-auto">
            Algo trading uses <strong>predefined rule-based strategies</strong> and automated trade
            execution to analyze market conditions and optimize trading performance.
          </p>

          <h4 className="mt-10 text-lg md:text-xl font-semibold text-gray-200">
            Seamless Exchange Integration
          </h4>
          <p className="mt-3 text-gray-400 max-w-3xl mx-auto">
            We support powerful integrations with top crypto exchanges to ensure smooth, fast and
            reliable execution of your automated trades.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {exchanges.map((ex, i) => (
            <motion.article
              key={ex.id}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.2 }}
              variants={cardVariants}
              className="relative overflow-hidden rounded-2xl p-8 border border-white/6 shadow-2xl"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
                transformStyle: "preserve-3d",
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            >
              {/* top decorative stripe */}
              <div
                aria-hidden
                className="absolute left-0 top-0 right-0 h-2"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(34,197,94,0.9), rgba(59,130,246,0.85))",
                  opacity: 0.95,
                }}
              />

              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(34,197,94,0.12), rgba(59,130,246,0.08))",
                    border: "1px solid rgba(255,255,255,0.03)",
                    boxShadow: "0 8px 30px rgba(3,7,18,0.6)",
                  }}
                >
                  {/* logo: use svg or image; fallback circle if missing */}
                  {ex.logo ? (
                    <img src={ex.logo} alt={ex.title} className="w-10 h-10 object-contain" />
                  ) : (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <circle cx="12" cy="12" r="10" stroke="#9AE6B4" strokeWidth="1.2" />
                    </svg>
                  )}
                </div>

                <h3 className="text-xl font-semibold">{ex.title}</h3>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">{ex.desc}</p>

              {/* CTA / badge row */}
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/6 text-sm text-gray-200">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="opacity-90">
                    <path d="M5 12h14" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M12 5v14" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                  API & Secure Keys
                </span>

                <a
                  href={`/connect?exchange=${ex.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold shadow"
                >
                  Connect
                </a>
              </div>

              {/* subtle shine layer */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(255,255,255,0.02), rgba(255,255,255,0.00))",
                  mixBlendMode: "overlay",
                }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
