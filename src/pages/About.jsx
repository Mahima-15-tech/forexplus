// src/components/AboutSection.jsx
import React, { useEffect,useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import AboutExtras from "../components/Aboutsection";

const timeline = [
  { id: 1, title: "Automated Cryptocurrency Trading", desc: "Execute trades 24/7 with cutting-edge automation and live risk management." },
  { id: 2, title: "Best Crypto Algo Trading Platform", desc: "A robust and reliable solution designed for professional traders with low latency execution." },
  { id: 3, title: "Prebuilt & Customizable Trading Strategies", desc: "Choose from ready-made strategies or build and backtest your own algorithms." },
  { id: 4, title: "Backtesting & Analytics", desc: "Historical performance, risk metrics and scenario analysis to verify the strategy." },
  { id: 5, title: "Broker Integration & Live Execution", desc: "Seamless integration with popular brokers, secure order routing and monitoring." },
  { id: 6, title: "Backtesting & Analytics", desc: "Historical performance, risk metrics and scenario analysis to verify the strategy." },
];

export default function AboutSection() {
  const leftRef = useRef(null);          // placeholder original left box
  const timelineRef = useRef(null);      // wrapper for timeline section
  const topSentinelRef = useRef(null);   // top marker (inside timeline)
  const bottomSentinelRef = useRef(null);// bottom marker (in flow, after items)
  const [isFixed, setIsFixed] = useState(false);
  const [fixedGeom, setFixedGeom] = useState({ left: 0, width: 0, height: 0 });

  // top offset: Tailwind top-24 = 6rem = 96px. Change if your header differs.
  const TOP_OFFSET_PX = 96;

  // compute geometry for fixed clone (useLayoutEffect for synchronous layout read)
  useLayoutEffect(() => {
    const compute = () => {
      if (!leftRef.current) return;
      const rect = leftRef.current.getBoundingClientRect();
      setFixedGeom({
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    };

    // initial compute
    compute();

    // recompute on resize
    window.addEventListener("resize", compute);

    // watch leftRef size changes
    let ro;
    if (typeof ResizeObserver !== "undefined" && leftRef.current) {
      ro = new ResizeObserver(compute);
      ro.observe(leftRef.current);
    }

    return () => {
      window.removeEventListener("resize", compute);
      if (ro) ro.disconnect();
    };
  }, [leftRef.current]);

  // scroll handler determines whether to fix the left box
  useEffect(() => {
    const isDesktop = () => window.innerWidth >= 768;
    const check = () => {
      if (!isDesktop()) {
        setIsFixed(false);
        return;
      }
      if (!topSentinelRef.current || !bottomSentinelRef.current) {
        setIsFixed(false);
        return;
      }

      const topRect = topSentinelRef.current.getBoundingClientRect();
      const bottomRect = bottomSentinelRef.current.getBoundingClientRect();

      // condition: top sentinel scrolled above offset AND bottom sentinel still below offset
      const topPassed = topRect.top <= TOP_OFFSET_PX;
      const bottomBelow = bottomRect.top > TOP_OFFSET_PX; // bottom hasn't reached offset yet

      setIsFixed(topPassed && bottomBelow);
    };

    // run initially and on scroll/resize
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);

    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [topSentinelRef.current, bottomSentinelRef.current]);


  return (
    <div className="relative bg-[#0b0b0d] text-white">
      {/* HERO TOP */}
      <section className="py-16 md:py-24 bg-[#0b0b0d] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* LEFT CONTENT */}
          <div className="md:col-span-6 space-y-5 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="inline-block bg-[#14151a] text-green-400 px-3 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
                Advanced Forex Education
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                Empowering{" "}
                <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  Smarter Traders
                </span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-5 max-w-xl mx-auto md:mx-0">
                Learn how algorithms, market structure, and macro fundamentals
                shape modern trading. Build discipline, strategy, and confidence
                — with hands-on mentorship and live insights.
              </p>

              <ul className="space-y-3 text-gray-300 text-sm sm:text-base mb-6 max-w-xl mx-auto md:mx-0">
                <li className="flex items-start gap-3 justify-center md:justify-start">
                  <span className="mt-1 text-green-400">✔</span>
                  <span>Learn institutional concepts simplified for retail traders</span>
                </li>
                <li className="flex items-start gap-3 justify-center md:justify-start">
                  <span className="mt-1 text-green-400">✔</span>
                  <span>Explore automated & rule-based strategy building</span>
                </li>
                <li className="flex items-start gap-3 justify-center md:justify-start">
                  <span className="mt-1 text-green-400">✔</span>
                  <span>Join live sessions & apply concepts in real markets</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-6">
                <a
                  href="/courses"
                  className="inline-flex items-center justify-center bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-8 py-3 rounded-lg shadow-lg hover:scale-[1.03] transition-transform"
                >
                  Start Learning
                </a>

                <a
                  href="/contact"
                  className="text-sm text-gray-400 underline hover:text-gray-200 text-center sm:text-left"
                >
                  Talk to an Expert
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="md:col-span-6 flex justify-center md:justify-end relative mt-12 md:mt-0">
            {/* Gradient blob (auto scales for mobile) */}
            <div
              className="absolute -right-16 top-10 w-[320px] sm:w-[420px] md:w-[520px] h-[300px] sm:h-[380px] md:h-[460px]"
              aria-hidden
            >
              <div
                className="absolute inset-0 bg-linear-to-tr from-green-400 via-emerald-400 to-blue-400 opacity-70 blur-[80px]"
                style={{
                  borderRadius: "60% 10% 40% 60% / 60% 50% 50% 40%",
                }}
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative z-30 w-[280px] sm:w-[360px] md:w-[440px] overflow-hidden rounded-2xl border border-white/10 shadow-xl"
            >
              <img
                src="/images/aboutimg.jpeg"
                alt="Forex Trading Learning Setup"
                className="w-full h-[260px] sm:h-[340px] md:h-[400px] object-cover"
                draggable={false}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>

      {/* TIMELINE SECTION */}
      <section ref={timelineRef} className="py-24 " aria-label="Why choose our platform">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* LEFT placeholder (kept in flow) */}
            <div className="md:col-span-4 lg:col-span-4 relative">
              <div ref={leftRef} className="relative">
                {/* hide original while fixed to avoid jump */}
                <div style={{ visibility: isFixed ? "hidden" : "visible" }}>
                  {/* <span className="inline-block bg-[#0f1116] text-green-400 px-3 py-1 rounded-full text-xs font-medium mb-6">SEBI Registered - INH000020767</span> */}
                  <h3 className="text-2xl sm:text-3xl md:text-3xl font-extrabold leading-tight mb-4">
                    Why Choose <br />
                    <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Our Algo Platform</span>
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">We combine institutional-grade research, live execution and reliable automation so traders of all levels can scale their strategies with confidence.</p>
                  <div className="flex gap-4 items-center mb-6">
                    <a href="/features" className="inline-flex items-center justify-center bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-5 py-3 rounded-lg shadow-lg hover:scale-[1.02] transition">Explore Prebuilt Strategies</a>
                  </div>
                  <div className="mt-4 flex gap-6">
                    <div><div className="text-2xl font-bold">3000+</div><div className="text-sm text-gray-400">Hours content</div></div>
                    <div><div className="text-2xl font-bold">4.6/5</div><div className="text-sm text-gray-400">Avg rating</div></div>
                  </div>
                </div>
              </div>

              {/* fixed clone rendered only when isFixed */}
              {isFixed && (
                <div
                  aria-hidden
                  style={{
                    position: "fixed",
                    top: TOP_OFFSET_PX,
                    left: fixedGeom.left,
                    width: fixedGeom.width,
                    zIndex: 1200,
                  }}
                >
                  <div className="bg-transparent">
                    {/* <span className="inline-block bg-[#0f1116] text-green-400 px-3 py-1 rounded-full text-xs font-medium mb-6">SEBI Registered - INH000020767</span> */}
                    <h3 className="text-2xl sm:text-3xl md:text-3xl font-extrabold leading-tight -mb-1">
                      Why Choose <br />
                      <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Our Algo Platform</span>
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">We combine institutional-grade research, live execution and reliable automation so traders of all levels can scale their strategies with confidence.</p>
                    <div className="flex gap-4 items-center mb-6">
                      <a href="/features" className="inline-flex items-center justify-center bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-5 py-3 rounded-lg shadow-lg hover:scale-[1.02] transition">Explore Prebuilt Strategies</a>
                    </div>
                    <div className="mt-4 flex gap-6">
                      <div><div className="text-2xl font-bold">3000+</div><div className="text-sm text-gray-400">Hours content</div></div>
                      <div><div className="text-2xl font-bold">4.6/5</div><div className="text-sm text-gray-400">Avg rating</div></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT timeline area */}
            <div className="md:col-span-8 lg:col-span-8">
              <div className="relative pl-8 md:pl-12">
                {/* place top sentinel for geometry checks */}
                <div ref={topSentinelRef} style={{ position: "absolute", top: 0, height: 1, width: 1 }} />
                <div className="hidden md:block absolute left-6 top-0 bottom-0 w-0.5 bg-white/10" />

                <div className="space-y-10">
                  {timeline.map((item, idx) => (
                    <motion.article key={item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.6, delay: idx * 0.06 }} className="relative">
                      <div className="absolute left-0 top-0 md:left-0 md:-translate-x-1/2">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-[#111214] border border-white/8 flex items-center justify-center text-white font-semibold shadow">{item.id}</div>
                        </div>
                      </div>

                      <div className="ml-0 md:ml-14 p-6 rounded-2xl bg-[#0f1116] border border-white/6 shadow-lg" style={{ backdropFilter: "blur(6px)" }}>
                        <h4 className="text-xl md:text-2xl font-bold mb-2">{item.title}</h4>
                        <p className="text-gray-300 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.article>
                  ))}
                </div>

                {/* bottom sentinel placed AFTER the list (in normal flow) */}
                <div ref={bottomSentinelRef} style={{ height: 1, width: 1 }} />

                <div className="h-20 md:h-72 " />
              </div>
            </div>
          </div>
        </div>

        {/* section-3 */}
        <AboutExtras/>
      </section>
    </div>
  );
}
