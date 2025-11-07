import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineChevronDown } from "react-icons/hi";

/**
 * PremiumFAQ.jsx
 * - TailwindCSS classes used (dark theme).
 * - Replace `faqs` array with your questions/answers.
 */

const faqs = [
  {
    q: "What is Algo trading and how does it work here?",
    a:
      "Algo trading automates trade execution using predefined rules. Our platform supports backtesting, live execution, and risk rules so you can deploy strategies with confidence across supported exchanges.",
  },
  {
    q: "Is my API key secure when I connect an exchange?",
    a:
      "Yes — API keys are encrypted in transit and at rest. We never store withdrawal permissions and follow best-practice key handling. You can revoke access anytime.",
  },
  {
    q: "Can I customize prebuilt strategies or add my own logic?",
    a:
      "Absolutely — use our no-code strategy blocks or the SDK for custom algorithms. You can backtest and simulate before going live to validate performance.",
  },
  {
    q: "Do you provide risk management controls?",
    a:
      "Yes. Per-strategy stop-loss, take-profit, position-sizing, max drawdown limits and portfolio-level rules are supported out of the box.",
  },
  {
    q: "How do I get support if something goes wrong?",
    a:
      "We provide live chat support, enterprise on-call for premium plans, and a detailed docs & tutorials center. Critical incidents have escalation paths to engineering and trading ops.",
  },
];

const questionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.45 } }),
};

export default function PremiumFAQ({ items = faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="bg-[#0b0b0d] text-white py-42">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2">
            Frequently Asked <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Answers to the questions we get asked most. Still stuck? Reach out and we'll help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, i) => {
            const isOpen = i === openIndex;
            return (
              <motion.div
                key={i}
                initial="hidden"
                animate="visible"
                custom={i}
                variants={questionVariants}
                className="relative rounded-2xl bg-[#0f1116] border border-white/6 shadow-lg p-1"
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="w-full text-left flex items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-br from-black/40 to-transparent hover:from-white/2 transition"
                >
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden
                      className="flex items-center justify-center w-12 h-12 rounded-md"
                      style={{
                        background: "linear-gradient(135deg, rgba(34,197,94,0.08), rgba(59,130,246,0.06))",
                        border: "1px solid rgba(255,255,255,0.04)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
                      }}
                    >
                      {/* small decorative icon */}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M2 12a10 10 0 0116-8.66L22 4" stroke="#9ff8e0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>

                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-base md:text-lg font-semibold leading-tight">{item.q}</h3>
                        {isOpen && <span className="text-sm text-green-300 ml-1">•</span>}
                      </div>
                      <p className="text-sm text-gray-400 mt-1 hidden md:block" style={{ maxWidth: 520 }}>
                        {/* short preview: first 60 chars */}
                        {item.a.length > 80 ? item.a.slice(0, 80) + "…" : item.a}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className="text-gray-300"
                    >
                      <HiOutlineChevronDown size={22} />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.2, 0.9, 0.25, 1] }}
                      className="px-5 pb-5 overflow-hidden"
                    >
                      <div className="mt-2 text-gray-300 text-sm leading-relaxed">
                        {item.a}
                      </div>

                      {/* CTA inside expanded panel */}
                      <div className="mt-4 flex items-center gap-3">
                        <a
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold"
                          href="/contact"
                        >
                          Contact Support
                        </a>
                        <a className="text-sm text-gray-400 underline" href="/docs">
                          Read Docs
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* small footnote */}
        <div className="text-center mt-8 text-sm text-gray-500">
          Can't find your question? <a href="/contact" className="underline text-white">Contact us</a>.
        </div>
      </div>
    </section>
  );
}
