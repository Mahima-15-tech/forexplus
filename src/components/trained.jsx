import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react"; // optional: install lucide-react or replace with an inline SVG

export default function GettingStartedSection() {
  const list = [
    "1-on-1 onboarding & algo setup",
    "Hands-on walkthrough with live market examples",
    "Access to our AI signals, execution support & risk controls",
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
  };

  const item = {
    hidden: { opacity: 0, x: -18 },
    show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <section className="relative overflow-hidden bg-[#0b0b0d] text-white py-16 px-4 sm:px-6 lg:px-16 xl:px-32">
      {/* subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.06] bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/images/hero-texture.jpg')" }}
        aria-hidden
      />

      <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
        {/* LEFT: content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 space-y-6 text-center lg:text-left"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Get Started with{" "}
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Smarter Algo Trading
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-md mx-auto lg:mx-0">
            Deploy production-ready Forex algorithms built for real markets. From onboarding and strategy setup to low-latency execution and automated risk controls — we make algo trading accessible and reliable.
          </p>

          {/* features list with staggered animation */}
          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-3 text-slate-300 text-sm sm:text-base max-w-md mx-auto lg:mx-0"
          >
            {list.map((text, i) => (
              <motion.li
                key={i}
                variants={item}
                className="flex items-center gap-3 justify-center lg:justify-start"
              >
                <motion.span
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  whileInView={{ scale: [1, 1.15, 1], opacity: 1 }}
                  transition={{ duration: 0.8, repeat: 0 }}
                  className="w-3.5 h-3.5 rounded-full bg-linear-to-r from-green-400 to-teal-300 shadow-[0_6px_18px_rgba(34,197,94,0.14)]"
                />
                <span>{text}</span>
              </motion.li>
            ))}
          </motion.ul>

          {/* CTA row */}
          <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 6, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              viewport={{ once: true }}
              href="/algos"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-lg font-semibold shadow-2xl focus:outline-none"
              style={{
                background: "linear-gradient(90deg, #10b981 0%, #06b6d4 100%)",
                color: "#06121a",
              }}
              aria-label="Explore Algo Strategies"
            >
              <span className="text-base">Explore Algo Strategies</span>
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="inline-flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4 text-white/90" />
              </motion.span>
            </motion.a>

            <a
              href="/request-demo"
              className="text-sm text-slate-300 underline hover:text-slate-100"
            >
              Talk to an expert
            </a>
          </div>
        </motion.div>

        {/* RIGHT: image with floating/tilt animation */}
        <motion.div
          initial={{ opacity: 0, x: 30, rotate: -2 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end"
        >
          <motion.img
            src="/images/forexcircle.png"
            alt="Learn > Train > Trade cycle"
            className="max-w-[420px] w-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.45)]"
            animate={{ y: [0, -8, 0], rotate: [0, 1.2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
