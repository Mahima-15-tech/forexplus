// src/components/RoadmapSticky.jsx
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

/**
 * RoadmapSticky.jsx
 *
 * - Neon label placed on the side opposite of the card (as requested).
 * - Active step: center dot shows outer pulsing ring; card + icon get glow & gradient.
 * - Smooth fade-in/out using framer-motion.
 *
 * Usage: <RoadmapSticky topOffset={72} />
 *
 * Note: Ensure parent elements do not use `overflow-hidden` that would clip the pulsing ring.
 */

const steps = [
  {
    id: 1,
    title: "Registration & Onboarding",
    subtitle: "Attend Your LIVE Orientation & Kick Off Session",
    text:
      "New cohorts start every Sunday at 7pm. Learn capital & risk management and an introduction to professional trading.",
    neon: { text: "Step 1", color: "rgba(255,178,95,0.98)", glow: "0 22px 68px rgba(255,140,50,0.12)" },
  },
  {
    id: 2,
    title: "Super Trader Program Starts",
    subtitle: "Start Course with Daily LIVE Trading Support",
    text:
      "Learn concepts across 20+ modules and apply learnings LIVE with SEBI-registered research analysts.",
    neon: { text: "Step 2", color: "#00f3ff", glow: "0 22px 68px rgba(0,200,255,0.10)" },
  },
  {
    id: 3,
    title: "Apply 10+ Institutional Strategies",
    subtitle: "Start Trading Like A Professional Trader",
    text:
      "Access 10+ institutional-grade strategies for equity, futures, options and commodities.",
    neon: { text: "Step 3", color: "#c78bff", glow: "0 22px 68px rgba(199,139,255,0.10)" },
  },
  {
    id: 4,
    title: "Optimize & Improve Trading Statistics",
    subtitle: "Create Generational Income",
    text:
      "Improve win-rate, reward-to-risk and profit factor — trade independently and sustainably.",
    neon: { text: "Step 4", color: "#62ff9a", glow: "0 22px 68px rgba(98,255,154,0.10)" },
  },
];

const cardAnim = {
  hidden: { opacity: 0, y: 14, scale: 0.995 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.52, ease: [0.2, 0.9, 0.25, 1] } },
};

export default function RoadmapSticky({ topOffset = 72 }) {
  // one inView hook per step
  const hooks = steps.map(() =>
    useInView({
      threshold: 0.36,
      triggerOnce: false,
    })
  );

  // sticky section detection (keeps header pinned while section visible)
  const [sectionRef] = useInView({
    threshold: 0,
    rootMargin: `-${topOffset}px 0px -30% 0px`,
  });

  return (
    <section ref={sectionRef} className="bg-[#0b0b0d] text-white py-12 md:py-24 relative">
      {/* Sticky heading */}
      <div className="sticky" style={{ top: `${topOffset}px`, zIndex: 42, WebkitBackdropFilter: "saturate(120%) blur(4px)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-4  bg-[#0b0b0d]">
          <h2 className="text-center text-5xl md:text-8xl font-extrabold leading-tight">
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Roadmap</span>
          </h2>
          <p className="text-center text-xl text-gray-400 max-w-4xl mx-auto mt-3">
            Here's a customized tailormade roadmap to take you from an amateur to a professional super trader.
          </p>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-6 lg:px-16 mt-10">
        <div className="relative">
          {/* Center dotted/golden line (desktop only) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5  -translate-x-1/2 z-0 pointer-events-none">
            <div
              style={{
                backgroundImage:
                  "linear-gradient(to bottom,rgba(255, 220, 90, 0.95) 0%, rgba(255, 220, 90, 0.95)10%, rgba(221,190,95,0.12) 30%, rgba(221,190,95,0.08) 60%, rgba(221,190,95,0) 100%)",
                backgroundSize: "1px 14px",
                backgroundRepeat: "repeat-y",
              }}
              className="h-full w-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-1" />

            <div className="md:col-span-10 relative">
              <div className="space-y-20 md:space-y-28 mt-8 md:mt-12">
                {steps.map((s, i) => {
                  const isLeft = i % 2 === 0;
                  const [ref, inView] = hooks[i];

                  // center dot visual styles
                  const centerBorder = inView ? `2px solid rgba(255, 220, 90, 0.95)
                  ` : `2px solid rgba(255,255,255,0.06)`;
                  const centerInner = inView ? `rgba(255, 220, 90, 0.95)` : "rgba(255, 220, 90, 0.95)                  ";

                  // card active visuals
                  const activeCardBg = inView
                    ? `linear-gradient(90deg, ${s.neon.color}18 0%, rgba(255,255,255,0.02) 60%)`
                    : "transparent";
                  const activeCardShadow = inView ? `${s.neon.glow}, 0 42px 72px rgba(0,0,0,0.6)` : "0 6px 18px rgba(0,0,0,0.5)";

                  const iconStroke = inView ? s.neon.color : "rgba(255, 220, 90, 0.95) ";

                  // label should appear on the opposite side of the card:
                  // if card is left => label appears to the right of center line; vice versa.
                  const labelSideClass = isLeft ? "md:right-10 text-right md:text-right" : "md:left-10 text-left md:text-left";

                  return (
                    <div key={s.id} className="relative">
                      {/* center marker with pulsing outer ring */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 top-0 md:top-6 z-40 pointer-events-none">
                        <motion.div
                          initial={{ opacity: 0.28, scale: 0.98 }}
                          animate={{ opacity: inView ? 1 : 0.28, scale: inView ? 1.06 : 0.96 }}
                          transition={{ duration: 0.45 }}
                          className="relative flex items-center justify-center"
                          style={{ width: 44, height: 44 }}
                        >
                          {/* pulsing ring - only visible while active */}
                          <motion.span
                            aria-hidden
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 0.48, scale: [1, 1.5, 2], rotate: 0 } : { opacity: 0 }}
                            transition={inView ? { repeat: Infinity, duration: 2.2, ease: "easeInOut" } : { duration: 0.2 }}
                            style={{
                              position: "absolute",
                              borderRadius: 9999,
                              width: 46,
                              height: 46,
                              boxShadow: inView ? `0 0 48px ${s.neon.color}33` : "none",
                              background: "transparent",
                            }}
                          />

                          <div
                            role="img"
                            aria-label={`Timeline step ${s.id}`}
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: 9999,
                              background: "#0b0b0d",
                              border: centerBorder,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              boxShadow: inView ? `0 12px 42px ${s.neon.glow}` : "none",
                            }}
                          >
                            <div
                              style={{
                                width: 10,
                                height: 10,
                                borderRadius: 9999,
                                background: centerInner,
                                boxShadow: inView ? `0 0 22px ${s.neon.color}` : "none",
                                transition: "all 260ms ease",
                              }}
                            />
                          </div>
                        </motion.div>
                      </div>

                      {/* NEON LABEL (placed on OPPOSITE side of the card) */}
                      <motion.div
                        ref={ref}
                        initial={{ opacity: 0.25, scale: 0.96, y: -4 }}
                        animate={{ opacity: inView ? 1 : 0.22, scale: inView ? 1.04 : 0.96, y: inView ? 0 : -6 }}
                        transition={{ duration: 0.45 }}
                        className={`absolute z-30 top-6 md:top-6 ml-42 mr-42 ${labelSideClass}`}
                      >
                        <div
                          className="font-extrabold tracking-tight"
                          style={{
                            // bigger, heavier neon look (matches screen recorder)
                            fontSize: isLeft ? "42px" : "42px",
                            lineHeight: 1,
                            color: s.neon.color,
                            textShadow: inView
                              ? `${s.neon.glow}, 0 0 10px rgba(0,0,0,0.8), 0 0 6px ${s.neon.color}33`
                              : "none",
                            transition: "all 300ms ease",
                          }}
                        >
                          {s.neon.text}
                        </div>
                      </motion.div>

                      {/* alternating card */}
                      <div
  className={`w-full md:w-5/12 ${
    isLeft ? "md:ml-0 md:mr-auto md:pl-8" : "md:ml-186 md:pr-8"
  }`}
>
  <motion.article
    initial="hidden"
    animate={inView ? "visible" : "hidden"}
    variants={cardAnim}
    transition={{ duration: 0.5 }}
    className="map-box relative border border-white/10 backdrop-blur-sm"
    style={{
      // replicate .map-box CSS
      background:
        "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 100%)",
      borderRadius: 20,
      padding: 20,
      position: "relative",
      marginTop: 0,
      marginLeft: isLeft ? -90 : -90, // apply margin-left only for left boxes
      marginBottom: 60,
      minHeight: 160,
      boxShadow: inView
        ? `0 0 70px rgba(0,0,0,0.4), ${s.neon.glow}`
        : "0 6px 78px rgba(0,0,0,0.5)",
      transition: "all 320ms ease",
    }}
  >
    {/* card content */}
    <div className="flex items-start gap-4">
      <motion.div
        layout
        initial={{ opacity: 0.72, scale: 0.98 }}
        animate={{
          opacity: inView ? 1 : 0.72,
          scale: inView ? 1.03 : 0.98,
          boxShadow: inView
            ? `0 10px 36px ${s.neon.color}22, inset 0 0 18px rgba(255,255,255,0.02)`
            : "inset 0 1px 0 rgba(255,255,255,0.02)",
        }}
        transition={{ duration: 0.42 }}
        className="w-12 h-12 rounded-md flex items-center justify-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
          border: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        {/* Icon: stroke glows when active */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M3 12h6l3-8 3 16 3-8 3 4"
            stroke={iconStroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      <div>
        <h4 className="text-lg md:text-2xl font-bold">{s.title}</h4>
        <div className="text-md text-gray-300 mt-1">{s.subtitle}</div>
      </div>
    </div>

    <p className="text-gray-400 mt-4 leading-relaxed text-sm md:text-lg">
      {s.text}
    </p>

    <div className="mt-6 flex justify-center">
      <div
        style={{ width: 16, height: 8, transform: "rotate(90deg)" }}
        className="bg-white/6 rounded-md"
      />
    </div>
  </motion.article>
</div>

                    </div>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
