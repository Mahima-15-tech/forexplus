import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Zap, TrendingUp } from "lucide-react"; // Lucide icons

const features = [
  {
    id: "secure",
    title: "Regulated & Secure",
    subtitle: "Compliant execution with transparent performance tracking.",
    icon: <ShieldCheck className="w-7 h-7 text-green-300" />,
  },
  {
    id: "algos",
    title: "Proprietary Algos",
    subtitle: "ML-backed Forex strategies optimized for precision & low slippage.",
    icon: <Cpu className="w-7 h-7 text-green-300" />,
  },
  {
    id: "execution",
    title: "Real-time Execution",
    subtitle: "Low-latency trades, smart order routing, and VPS-ready setup.",
    icon: <Zap className="w-7 h-7 text-green-300" />,
  },
  {
    id: "risk",
    title: "Risk Management",
    subtitle: "Auto position sizing, drawdown limits, and portfolio-level controls.",
    icon: <TrendingUp className="w-7 h-7 text-green-300" />,
  },
];

const container = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.12, when: "beforeChildren" },
  },
};

const card = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function WhyUsPremium({ compact = false }) {
  return (
    <section className="relative overflow-hidden max-w-8xl mx-auto px-4 sm:px-6 lg:px-16 py-12 lg:py-20">
      {/* gradient background */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-[#071018]/20 to-[#000000] pointer-events-none" />

      <div className="relative z-10">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Why choose{" "}
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              iFOREX Premium
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Empower your Forex trading with institutional-grade algos, lightning-fast execution,
            and adaptive risk controls designed for consistent growth.
          </p>
        </div>

        {/* Feature Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          className={`mt-10 grid gap-6 ${
            compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {features.map((f, idx) => (
            <motion.article
              key={f.id}
              variants={card}
              whileHover={{ scale: 1.02 }}
              className="relative group rounded-2xl p-6 bg-[rgba(255,255,255,0.03)] border border-[#ffffff08] shadow-lg flex flex-col gap-5 hover:backdrop-blur-sm transition-all"
            >
              {/* Icon Section */}
              <div className="relative flex items-center gap-3">
                {/* glowing background behind icon */}
                <div className="absolute inset-0 w-14 h-14 bg-green-500/20 blur-xl rounded-full -z-10 opacity-70 group-hover:opacity-90 transition" />
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#0f161a] border border-[#ffffff06] shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                  {f.icon}
                </div>

                <div>
                  <h3 className="text-white text-lg font-semibold">{f.title}</h3>
                  <p className="text-slate-400 text-sm">{f.subtitle}</p>
                </div>
              </div>

              {/* Footer accent */}
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-8 h-1 rounded-full bg-linear opacity-90" />
                  <span className="text-xs text-slate-400">Backtested • Live-ready</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent flex items-center justify-center text-sm font-semibold">
                  {idx + 1}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="mt-10 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/algos"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-lg font-semibold bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent hover:scale-[1.02] transition-transform"
          >
            Explore Algo Strategies
          </a>
          <a href="/request-demo" className="text-sm text-slate-300 underline">
            Request a Demo
          </a>
        </div>
      </div>
    </section>
  );
}
