import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import FeaturesSection from "../components/algoFeature";
import InfoBoxes from "../components/algoFeature";
import StepsSection from "../components/algoSteps";
import AnimatedTimeline from "../components/algoSteps";
import AlgoExchangeSection from "../components/algoexchangesection";
import RoadmapSection from "../components/RoadmapSection";
import PremiumFAQ from "../components/Faq";

/**
 * AlgoPage.jsx
 * Drop into src/pages and import in your router / App
 *
 * Replace image paths (/images/...) with your assets.
 * Uses Tailwind + framer-motion + useInView for scroll animations.
 */

const featureList = [
  {
    title: "Automated Cryptocurrency Trading",
    desc: "Execute trades 24/7 with cutting-edge automation and live risk management.",
    icon: "/images/icon-automation.svg",
  },
  {
    title: "Best Crypto Algo Trading Platform",
    desc: "A robust and reliable solution designed for professional traders with low latency execution.",
    icon: "/images/icon-platform.svg",
  },
  {
    title: "Prebuilt & Customizable Trading Strategies",
    desc: "Choose from ready-made strategies or build and backtest your own algorithms.",
    icon: "/images/icon-strategies.svg",
  },
  {
    title: "Crypto Scalping Algorithms",
    desc: "Maximize profits with high-frequency trading strategies.",
    icon: "/images/icon-scalping.svg",
  },
  {
    title: "Crypto Futures Trading",
    desc: "Trade futures effortlessly with precision-driven analytics.",
    icon: "/images/icon-futures.svg",
  },
  {
    title: "Algo-Based Trade Signals",
    desc: "Stay ahead of the market with real-time trade signals.",
    icon: "/images/icon-signals.svg",
  },
];

const integrations = [
  { name: "Delta Exchange", logo: "/images/ex-delta.svg" },
  { name: "CoinDCX", logo: "/images/ex-coindcx.svg" },
  { name: "CoinSwitch", logo: "/images/ex-coinswitch.svg" },
];

const stagger = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.2, 0.9, 0.25, 1] },
  }),
};

export default function AlgoPage() {
  const [refHero, inViewHero] = useInView({ threshold: 0.25, triggerOnce: false });
  const [refFeatures, inViewFeatures] = useInView({ threshold: 0.12, triggerOnce: false });
  const [refStrat, inViewStrat] = useInView({ threshold: 0.15, triggerOnce: false });

  return (
    <div className="bg-[#0b0b0d] text-white">
      {/* HERO */}
     {/* ===== REPLACE THE HEADER IN AlgoPage.jsx WITH THIS BLOCK ===== */}
{/* ===== VISIBLE GREEN RING TEXTURE HEADER (paste in AlgoPage.jsx) ===== */}
<header
  ref={refHero}
  className="relative overflow-hidden pt-24 pb-20"
>
  {/* ===== brighter inline ring texture SVG tuned for dark bg ===== */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-end"
    style={{ opacity: 0.32, mixBlendMode: "screen" }}
  >
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
    >
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22c55e" stopOpacity="0.98" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0.95" />
        </linearGradient>

       
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22c55e" stopOpacity="0.5" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0.55" />
        </linearGradient>

      
        <filter id="fGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* big soft gradient blob behind right side (green) */}
      <ellipse cx="980" cy="220" rx="420" ry="280" fill="url(#g1)" opacity="0.24" filter="url(#fGlow)" />

      {/* concentric solid rings (high-visibility green) */}
      <g transform="translate(920, 220)" opacity="0.98">
        <circle r="300" fill="none" stroke="#22c55e" strokeWidth="2.6" strokeOpacity="0.95" />
        <circle r="240" fill="none" stroke="#25d07f" strokeWidth="2.2" strokeOpacity="0.9" />
        <circle r="180" fill="none" stroke="#34d399" strokeWidth="1.6" strokeOpacity="0.85" />
      </g>

      {/* dotted rings for texture (brighter) */}
      <g transform="translate(920, 220)" stroke="#34d399" strokeOpacity="0.85" strokeWidth="1" fill="none">
        <circle r="360" strokeDasharray="2 8" />
        <circle r="420" strokeDasharray="3 10" />
      </g>

      {/* two small glowing orbiting dots (accent green) */}
      <g transform="translate(920, 220)">
        <circle cx="0" cy="-310" r="10" fill="#a7f3d0" opacity="1" filter="url(#fGlow)" />
        <circle cx="-270" cy="0" r="9" fill="#a7f3d0" opacity="0.98" filter="url(#fGlow)" />
        {/* additional subtle halo */}
        <circle cx="0" cy="-310" r="22" fill="#22c55e" opacity="0.06" />
        <circle cx="-270" cy="0" r="18" fill="#22c55e" opacity="0.05" />
      </g>
    </svg>
  </div>

  {/* main decorative blob (keeps previous effect) */}
  <div
    className="pointer-events-none absolute -right-20 -top-10 w-[680px] h-[520px] opacity-40 blur-[28px]"
    style={{
      background: "linear-gradient(120deg, rgba(34,197,94,0.36), rgba(59,130,246,0.22))",
      borderRadius: "40% 60% 50% 50% / 60% 40% 50% 50%",
      mixBlendMode: "screen",
      zIndex: -9,
    }}
  />

  <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
      <div className="md:col-span-6">
        <motion.h1
          initial={{ opacity: 0, x: -28 }}
          animate={inViewHero ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Algo{" "}
          <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Trading
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={inViewHero ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="text-lg text-gray-300 mt-4 max-w-xl"
        >
          Turn strategies into live automated execution — build, backtest and deploy institutional-grade
          algos across major crypto exchanges.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inViewHero ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-8 flex gap-4"
        >
          <a
            href="/strategies"
            className="inline-flex items-center justify-center bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-6 py-3 rounded-lg shadow-lg hover:scale-[1.02] transition"
          >
            Start Algo Trading
          </a>

          <a
            href="/marketplace"
            className="inline-flex items-center justify-center border border-white/10 text-white/90 px-5 py-3 rounded-lg hover:bg-white/5 transition"
          >
            Explore Prebuilt Strategies
          </a>
        </motion.div>
      </div>

      {/* right - image / mockup */}
      <div className="md:col-span-6 flex justify-center md:justify-end">
        <motion.div
          className="w-[360px] sm:w-[420px] md:w-[520px] rounded-2xl overflow-hidden border border-white/6 shadow-2xl bg-[#0f1116]"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inViewHero ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.06 }}
        >
          <img
            src="/images/algoimg.jpeg"
            alt="algo mockup"
            className="w-full h-80 object-cover"
          />
          <div className="p-4 bg-linear-to-t from-black/70 to-transparent">
            <div className="text-sm text-gray-300">Live backtest preview • latency 12ms</div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
</header>
{/* ===== end header replacement ===== */}

{/* ===== end header replacement ===== */}


      {/* FEATURES grid (animated cards) - content from your doc. */}
      <InfoBoxes/>

  <AnimatedTimeline/>

  <AlgoExchangeSection/>

  <RoadmapSection/>

      {/* STRATEGIES section (big, showcase + steps) */}
      <section ref={refStrat} className="py-20 border-t border-white/6">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <motion.h3
              initial={{ opacity: 0, x: -28 }}
              animate={inViewStrat ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-3xl font-extrabold mb-4"
            >
              Strategies
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, x: -18 }}
              animate={inViewStrat ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="text-gray-300 mb-6 max-w-lg"
            >
              Deploy prebuilt or custom strategies (scalping, momentum, mean-reversion,
              futures algorithms). Backtest at scale with accurate tick data and walk-forward
              validation.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              initial="hidden"
              animate={inViewStrat ? "visible" : "hidden"}
            >
              <motion.div variants={stagger} custom={1} className="p-4 rounded-xl bg-[#0f1116] border border-white/6">
                <h4 className="font-semibold">Crypto Scalping</h4>
                <p className="text-gray-300 text-sm mt-2">Ultra-fast signals with micro risk controls.</p>
              </motion.div>

              <motion.div variants={stagger} custom={2} className="p-4 rounded-xl bg-[#0f1116] border border-white/6">
                <h4 className="font-semibold">Futures Strategies</h4>
                <p className="text-gray-300 text-sm mt-2">Position sizing, margin control & portfolio level risk.</p>
              </motion.div>

              <motion.div variants={stagger} custom={3} className="p-4 rounded-xl bg-[#0f1116] border border-white/6">
                <h4 className="font-semibold">Signal & Alert Algos</h4>
                <p className="text-gray-300 text-sm mt-2">High-quality alerts with suggested entry/exit.</p>
              </motion.div>

              <motion.div variants={stagger} custom={4} className="p-4 rounded-xl bg-[#0f1116] border border-white/6">
                <h4 className="font-semibold">Custom Strategy Builder</h4>
                <p className="text-gray-300 text-sm mt-2">No-code blocks + code-friendly SDK for advanced quant traders.</p>
              </motion.div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={inViewStrat ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden border border-white/6 shadow-2xl bg-[#0f1116]"
              style={{ width: 520 }}
            >
              <img src="/images/strategy-demo.png" alt="strategy demo" className="w-full h-[360px] object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integrations & CTA */}
      <section className="py-38">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="text-2xl font-semibold mb-2">Connect to exchanges</h4>
            <p className="text-gray-300 max-w-xl">
              Automated crypto exchange integration with secure API keys and monitoring.
            </p>
            <div className="flex gap-4 mt-6">
              <a className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold" href="/connect">
                Connect Exchange
              </a>
              <a className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10" href="/docs">
                Docs & API
              </a>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {integrations.map((m) => (
              <div key={m.name} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-lg bg-[#0f1116] border border-white/6 flex items-center justify-center">
                  <img src={m.logo} alt={m.name} className="w-12 h-12 object-contain" />
                </div>
                <div className="text-sm text-gray-300 mt-2">{m.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 border-t border-white/6">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold">Ready to run your first algo?</h3>
            <p className="text-gray-300">Backtest, simulate and deploy with confidence — start with prebuilt or build your own.</p>
          </div>
          <div className="flex gap-4">
            <a href="/signup" className="inline-flex items-center px-6 py-3 rounded-lg bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold">Start Free Trial</a>
            <a href="/contact" className="inline-flex items-center px-6 py-3 rounded-lg border border-white/10">Talk to Sales</a>
          </div>
        </div>
      </section>

      <PremiumFAQ/>
    </div>
  );
}
