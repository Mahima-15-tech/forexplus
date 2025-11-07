import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Rocket,
  ShieldCheck,
  Users2,
  LineChart,
  Cpu,
  Lightbulb,
  Handshake,
  TrendingUp,
} from "lucide-react";

const fadeRight = (delay = 0) => ({
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay } },
});
const fadeLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: 28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay } },
});

const itemFromLeft = {
  hidden: { opacity: 0, x: -26, scale: 0.98 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const itemFromRight = {
  hidden: { opacity: 0, x: 26, scale: 0.98 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// ---------------------- VALUES SECTION ----------------------
const values = [
  {
    title: "Innovation",
    icon: <Lightbulb className="w-8 h-8 text-green-300" />,
    text:
      "We constantly evolve — blending AI, automation, and quantitative logic to help traders gain a sustainable edge.",
  },
  {
    title: "Transparency",
    icon: <ShieldCheck className="w-8 h-8 text-blue-300" />,
    text:
      "Every course, insight, and research report is backed by real data — with clarity and zero misleading promises.",
  },
  {
    title: "Partnership",
    icon: <Handshake className="w-8 h-8 text-purple-300" />,
    text:
      "We grow together through strong collaborations with traders, educators, and technology providers worldwide.",
  },
  {
    title: "Growth",
    icon: <TrendingUp className="w-8 h-8 text-emerald-300" />,
    text:
      "Our platform empowers consistent growth — in skill, discipline, and portfolio performance.",
  },
];

// ---------------------- POINTS SECTION ----------------------
const points = [
  {
    num: "01.",
    title: "Forex Education",
    text:
      "Master institutional-grade concepts with practical, real-market examples — from structure to execution.",
  },
  {
    num: "02.",
    title: "Research & Analytics",
    text:
      "We provide research-backed strategies and insights that support your decision-making and risk management.",
  },
  {
    num: "03.",
    title: "Technology",
    text:
      "Experience the power of automation and AI tools — fast, reliable, and seamlessly integrated with major brokers.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function AboutExtras() {
  const [ref, inView] = useInView({ threshold: 0.18, triggerOnce: false });
  const [refMission, inViewMission] = useInView({ threshold: 0.25, triggerOnce: false });
  const [refValues, inViewValues] = useInView({ threshold: 0.18, triggerOnce: false });

  return (
    <div className="bg-[#0b0b0d] text-white overflow-hidden">
      {/* ---------- SECTION 1: WE ARE DISRUPTING ---------- */}
      <section ref={ref} className="py-20 md:py-28 px-6 lg:px-16 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-extrabold text-4xl sm:text-5xl md:text-6xl mb-4"
        >
          We’re <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Redefining Trading</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-400 max-w-2xl text-base sm:text-lg"
        >
          Our goal is simple — to make advanced market education, AI tools, and actionable insights accessible to every trader.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {points.map((p, i) => (
            <motion.div
              key={p.num}
              variants={i % 2 === 0 ? fadeRight(0.1 * i) : fadeLeft(0.1 * i)}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex items-start gap-5"
            >
              <h2 className="text-5xl md:text-7xl font-extrabold text-green-400/80 leading-none">{p.num}</h2>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{p.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- SECTION 2: MISSION & VISION ---------- */}
      <section ref={refMission} className="relative py-16 md:py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-green-400/0 via-green-400/40 to-blue-400/0 blur-sm" />
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            variants={itemFromLeft}
            initial="hidden"
            animate={inViewMission ? "visible" : "hidden"}
          >
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">Our Mission & Vision</h3>
            <p className="text-gray-300 text-base sm:text-lg mb-4">
              We aim to empower traders with knowledge, discipline, and technology —
              not tips or luck. Every learner deserves access to high-quality education
              and research-driven trading systems.
            </p>
            <p className="text-gray-400 text-sm sm:text-base">
              Our mission is to blend innovation, ethics, and education to create a
              transparent trading culture across India.
            </p>
          </motion.div>

          <motion.div
            variants={itemFromRight}
            initial="hidden"
            animate={inViewMission ? "visible" : "hidden"}
            className="flex justify-center md:justify-end"
          >
            <div className="w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center rounded-full bg-[#10121a] border border-white/10 shadow-inner">
              <Rocket className="w-16 h-16 text-green-300" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------- SECTION 3: OUR VALUES ---------- */}
      <section ref={refValues} className="py-20 md:py-24 px-6 lg:px-16 bg-[#0b0b0d]">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={inViewValues ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-center"
        >
          Our <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Values</span>
        </motion.h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-center text-base sm:text-lg">
          Our foundation stands on four strong principles that drive how we build, educate, and inspire traders.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inViewValues ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 gap-8"
        >
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              variants={cardVariant}
              className="relative p-8 rounded-2xl bg-[#0f1116] border border-white/5 shadow-[0_8px_30px_rgba(2,6,23,0.5)]"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#1b1c24] shadow-inner">
                  {v.icon}
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">{v.title}</h4>
                  <p className="text-gray-300 text-sm sm:text-base">{v.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
