import React, { useState, useEffect, useRef } from "react";

/**
 * ExpandingCards.jsx
 * - Desktop: horizontal row of tall panels; click expands width and reveals content
 * - Mobile: stacked column; click expands height and reveals content
 *
 * This full file includes:
 *  - Updated CARDS matching your images (last 3 updated per your request)
 *  - Panel implementation that shows the full artwork when expanded (object-contain + padding)
 *  - Keyboard navigation (ArrowLeft/ArrowRight/Home/End) and Enter/Space activation
 */

const CARDS = [
  {
    id: "investment",
    title: "Investment Growth",
    desc:
      "Long-term compounding strategies and asset allocation frameworks to grow capital while managing drawdowns.",
    img: "/images/invest.jpeg",
  },
  {
    id: "signals",
    title: "High-Probability Signals",
    desc:
      "Curated Forex trade setups and signal alerts built from statistical edge and real-time momentum filters.",
    img: "/images/chart.jpeg",
  },
  {
    id: "live",
    title: "Live Market Charts",
    desc:
      "Interactive, low-latency charts and price-action tools for monitoring entries, confirmations and intraday moves.",
    img: "/images/current-rate.jpeg",
  },

  // --- last 3 updated according to the images you provided ---
  {
    id: "risk-illustration",
    title: "Risk Awareness",
    desc:
      "Visualise the impact of unmanaged risk — our systems prioritise drawdown controls so strategies stay resilient under pressure.",
    img: "/images/risk.jpeg", // replace with your actual filename if different
  },
  {
    id: "saving-investing",
    title: "Saving → Investing",
    desc:
      "Turn disciplined savings into a structured investment plan — rules-based allocation that grows capital with consistent contributions.",
    img: "/images/saving.jpeg", // replace with your actual filename if different
  },
  {
    id: "consistency",
    title: "Consistency is the Key",
    desc:
      "Small, consistent edges compound — our focus is on repeatable process, trade management and long-term performance.",
    img: "/images/flow.jpeg", // replace with your actual filename if different
  },
];

export default function ExpandingCards() {
  const [active, setActive] = useState(CARDS[0].id);
  const containerRef = useRef(null);

  // keyboard navigation: ArrowRight, ArrowLeft, Home, End
  useEffect(() => {
    const onKey = (e) => {
      const idx = CARDS.findIndex((c) => c.id === active);
      if (e.key === "ArrowRight") {
        setActive(CARDS[(idx + 1) % CARDS.length].id);
      } else if (e.key === "ArrowLeft") {
        setActive(CARDS[(idx - 1 + CARDS.length) % CARDS.length].id);
      } else if (e.key === "Home") {
        setActive(CARDS[0].id);
      } else if (e.key === "End") {
        setActive(CARDS[CARDS.length - 1].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section className="py-12 bg-[#0f1116] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <h2 className="text-center text-3xl sm:text-4xl font-semibold mb-8">
          Decision assisting{" "}
          <span
            style={{
              background:
                "linear-gradient(90deg, rgba(34,197,94,1), rgba(59,130,246,1))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            iFOREX
          </span>{" "}
          trading tools
        </h2>

        <div
          ref={containerRef}
          className="w-full flex flex-col md:flex-row gap-4 items-stretch h-[600px] md:h-[540px]"
          role="list"
          aria-label="iFOREX features"
        >
          {CARDS.map((card) => (
            <Panel
              key={card.id}
              card={card}
              isActive={active === card.id}
              onClick={() => setActive(card.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------
   Panel component
   - When collapsed: image uses object-cover (tall cropped look)
   - When expanded: image switches to object-contain with padding to show full artwork
   - Smooth transitions for max-height, padding, and image transform
--------------------------*/
function Panel({ card, isActive, onClick }) {
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (!contentRef.current) return;
    const measured = contentRef.current.scrollHeight || 180;
    setContentHeight(measured);
  }, [contentRef, card]);

  const desktopFlexClass = isActive ? "md:flex-[3]" : "md:flex-[1]";
  const roundClass = isActive ? "rounded-4xl" : "rounded-full";

  const base = `relative overflow-hidden border border-white/6 shadow-lg transition-all duration-500 ease-[cubic-bezier(.2,.9,.22,1)] ${desktopFlexClass} flex flex-col ${roundClass}`;

  return (
    <div
      role="listitem"
      tabIndex={0}
      aria-expanded={isActive}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={base}
      style={{
        minWidth: 0,
        cursor: "pointer",
        height: "100%",
      }}
    >
      {/* IMAGE area */}
      <div
        className={`relative w-full md:h-full h-56 transition-all duration-500 ease-[cubic-bezier(.2,.9,.22,1)] ${
          isActive ? "bg-[rgba(0,0,0,0.03)]" : ""
        }`}
      >
        <img
          src={card.img}
          alt={card.title}
          draggable={false}
          // switch between object-cover (collapsed) and object-contain (expanded)
          className={`absolute inset-0 w-full h-full transition-transform duration-500 ${
            isActive ? "object-contain p-6" : "object-cover"
          }`}
          style={{
            transform: isActive ? "scale(1.02)" : "scale(1.02)",
            objectPosition: "center",
            filter: "grayscale(6%) brightness(0.96) contrast(1.02)",
          }}
        />

        {/* gradient overlay to ensure readability when content expands */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-400"
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)",
            opacity: isActive ? 0.2 : 0.6,
          }}
        />
      </div>

      {/* CONTENT that reveals on expand */}
      <div
        ref={contentRef}
        className="bg-linear-to-t from-black/80 via-black/60 to-transparent  overflow-hidden p"
        style={{
          maxHeight: isActive ? `${contentHeight + 32}px` : "0px",
          padding: isActive ? "34px" : "0px 16px",
          transition: "max-height 450ms cubic-bezier(.2,.9,.22,1), padding 300ms ease, opacity 350ms ease",
          opacity: isActive ? 1 : 0,
        }}
      >
        <h3
          className="text-lg md:text-xl  font-semibold mb-2 text-white"
          style={{
            transform: isActive ? "translateY(0)" : "translateY(6px)",
            transition: "transform 300ms ease",
          }}
        >
          {card.title}
        </h3>
        <p className="text-sm md:text-base text-gray-300 leading-relaxed ">{card.desc}</p>
      </div>

      {/* subtle glow overlay for active state */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-400"
        style={{
          opacity: isActive ? 1 : 0,
          boxShadow: "0 30px 60px rgba(2,6,23,0.7), inset 0 0 80px rgba(34,197,94,0.04)",
          background: "linear-gradient(90deg, rgba(34,197,94,0.02), rgba(59,130,246,0.02))",
        }}
      />
    </div>
  );
}
