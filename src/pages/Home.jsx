import React, { useEffect, useMemo, useState, useRef } from "react";
import { FaStar, FaCheckCircle, FaUserTie, FaLightbulb, FaChartLine } from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CheckCircle2 } from "lucide-react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Globe } from "lucide-react";
import {
  Server,
  BarChart3,
  ShieldCheck,
  BrainCircuit,
  Users2,
} from "lucide-react"; 
import axios from "axios";
// import HomeVideos from "../components/HomeVideos";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
// add near the top with other imports
import LiveRatesSection from "../components/LiveRatesSection";
import WhyUsPremium from "../components/whyus";
import CycleIllustration from "../components/trained";
import FeaturesGrid from "../components/FeaturesGrid";

// -------- Counter (now supports decimals like 4.6) --------
const Counter = ({ target, duration = 2, decimals }) => {
  const [count, setCount] = useState(0);

  // Auto-detect decimals if not provided
  const decimalPlaces =
    typeof decimals === "number"
      ? decimals
      : Number.isInteger(target)
      ? 0
      : Math.min(2, (String(target).split(".")[1] || "").length || 1);

  useEffect(() => {
    let start = 0;
    const fps = 60;
    const increment = (target - start) / (duration * fps);

    const interval = setInterval(() => {
      start += increment;
      if ((increment > 0 && start >= target) || (increment < 0 && start <= target)) {
        start = target;
        clearInterval(interval);
      }
      setCount(start);
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [target, duration]);

  const formatted =
    decimalPlaces > 0
      ? Number(count).toFixed(decimalPlaces)
      : Math.round(count).toLocaleString();

  return <>{formatted}</>;
};

// ---- Sample data (same as yours) ----
const boxes = [
  {
    icon: <Server className="w-7 h-7" />,
    title: "Automated Trading Infrastructure",
    text: "Deploy institutional-grade Forex algos with VPS-ready architecture and ultra-low latency execution.",
  },
  {
    icon: <BarChart3 className="w-7 h-7" />,
    title: "Multi-Asset Algo Strategies",
    text: "Trade across Forex, Commodities, and Indices using backtested, AI-powered quantitative models.",
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "Smart Risk & Portfolio Control",
    text: "Dynamic position sizing, stop automation, and built-in drawdown management for consistent returns.",
  },
  {
    icon: <BrainCircuit className="w-7 h-7" />,
    title: "24/7 AI Insights & Signal Feeds",
    text: "Stay ahead of the curve with continuous AI-driven trade alerts, news sentiment, and macro event analysis.",
  },
  {
    icon: <Users2 className="w-7 h-7" />,
    title: "Collaborate With Top Algo Experts",
    text: "Join our growing network of developers, quant researchers, and professional traders to refine your edge.",
  },
];


const features = [
  {
    description: " Investor Awareness Programs – Basics of stock market & investment safety",
    icon: "/images/icon1.svg",
  },
  {
    description: "Training Classes – Technical & fundamental analysis explained step by step",
    icon: "/images/icon2.svg",
  },
  {
    description: " Workshops & Webinars – Interactive sessions for traders & long-term investors",
    icon: "/images/icon3.svg",
  },
];

const items = [
  { icon: <Globe className="w-14 h-14 text-green-300" />, text: "Global market briefs" },
  { icon: <Server className="w-14 h-14 text-green-300" />, text: "Algo-ready infrastructure" },
  { icon: <BarChart3 className="w-14 h-14 text-green-300" />, text: "Multi-asset research" },
  { icon: <Users2 className="w-14 h-14 text-green-300" />, text: "Mentorship & live rooms" },
  { icon: <ShieldCheck className="w-14 h-14 text-green-300" />, text: "Risk-first approach" },
];

const featuress = [
  {
    // world / global market video — content focused on macro context & market briefings
    title: "Global Market Intelligence",
    desc:
      "Stay informed with concise, expert-led market briefings that explain macro drivers, global liquidity flows and how major events affect currency markets. This video provides the market context — we use it to support education, research updates and live briefings (not to teach proprietary trade rules).",
    points: [
      "Daily macro briefings & market wrap-ups",
      "Top-down analysis of global FX flows",
      "Event-driven volatility forecasts (news-ready)",
      "Country & central-bank watchlists",
    ],
    video: "/images/featurevd2.mp4", // ← replace with your uploaded world video file path
    cta: "View Market Briefs",
  },
  {
    // algo/demo video — content focused on product/demo, execution and platform setup (not strategy teaching)
    title: "Algo Platform & Deployment",
    desc:
      "See how our algo infrastructure works in practice — platform demos, deployment walkthroughs and execution tests. These videos show product capabilities (execution latency, broker integrations, monitoring dashboards) and onboarding — they are product demos and operational guides, not step-by-step strategy training.",
    points: [
      "Platform walkthroughs & demo deployments",
      "Order routing, latency & execution checks",
      "VPS / broker integration guides",
      "Monitoring, logging and runbook best-practices",
    ],
    video: "/images/featurevd1.mp4", // ← replace with your uploaded algo demo video file path
    cta: "Watch Platform Demo",
    flip: true,
  },
  {
    // community video — content focused on community, mentorship, and collaborative learning (no paid strategy disclosure)
    title: "Mentorship & Community Access",
    desc:
      "Join an active community of practitioners, mentors and analysts. The video gives a feel for our community sessions, mentorship format and how members interact — collaboration, Q&A, and product support are the primary focus (we do not publish or distribute paid proprietary strategies in these videos).",
    points: [
      "Live Q&A sessions with analysts",
      "Mentor-led office hours & onboarding calls",
      "Peer-led study groups & research threads",
      "Private channels for verified members",
    ],
    video: "/images/featurevd3.mp4", // ← replace with your uploaded community video file path
    cta: "Join the Community",
  },
];

const logos = new Array(8).fill("/images/featurelogo2.svg");

const testimonials = [
  {
    id: 1,
    title: "Bibhanshu Singh",
    comment: "Loved it!",
    rating: 5,
    image: "/images/bbhinanshu.jpeg",
    description:
      "I had no idea of stock trading, but this webinar helped me understand everything from the absolute basics and now I’m super confident to apply these in the markets. The best thing I liked about this webinar is the live examples that Parang showed us, which shows transparency and high skill level. Highly recommended!",
  },
  {
    id: 2,
    title: "Shri ram patel",
    comment: "Amazing experience!",
    rating: 5,
    image: "/images/patel.jpeg",
    description:
      "The session was incredibly insightful! Parang’s teaching style made even the complex concepts feel simple. I learned so much in a short time!",
  },
  {
    id: 3,
    title: "PAUL DINESH MANTHRY",
    comment: "Very informative!",
    rating: 4,
    image: "/images/Paul.jpeg",
    description:
      "The examples were practical and relevant. I finally understand how to read market structures and make decisions with confidence.",
  },
  {
    id: 4,
    title: "Prakash singh rajpoot",
    comment: "Highly recommended!",
    rating: 5,
    image: "/images/prakash.jpeg",
    description:
      "This webinar exceeded my expectations. The strategies shared are actionable and based on real experience. Kudos to the team!",
  },
  {
    id: 5,
    title: "Akanksha Bisht",
    comment: "Highly recommended!",
    rating: 5,
    image: "/images/akansha.jpeg",
    description:
      "This webinar exceeded my expectations. The strategies shared are actionable and based on real experience. Kudos to the team!",
  },
];

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5001";

export default function CounterSection({ websocketUrl = null, pairs = ["EUR/USD", "GBP/USD", "USD/JPY", "BTC/USD", "ETH/USD"] }) {
  const [active, setActive] = useState(0);
  const slides = testimonials;
  const autoplayRef = useRef();

  const nextSlide = () => setActive((p) => (p + 1) % slides.length);
  const prevSlide = () => setActive((p) => (p - 1 + slides.length) % slides.length);

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE}/api/videos`)
      .then((res) => setVideos(res.data))
      .catch((err) => console.error("Error fetching videos:", err));
  }, []);

  useEffect(() => {
    autoplayRef.current = nextSlide;
  });
  useEffect(() => {
    const play = () => autoplayRef.current && autoplayRef.current();
    const interval = setInterval(play, 5000);
    return () => clearInterval(interval);
  }, []);

  const Stars = ({ count = 5 }) => (
    <div className="flex items-center gap-1 mt-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          className={`w-4 h-4 ${i < count ? "text-yellow-400" : "text-gray-600"}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.462a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.49 2.41c-.784.57-1.84-.197-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.503 9.393c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69L9.05 2.927z" />
        </svg>
      ))}
    </div>
  );

  // *********** FIX: add useAnimation + useInView for the counter section ***********
  const controls = useAnimation();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) controls.start({ opacity: 1, y: 0 });
  }, [inView, controls]);

  return (
    // top wrapper
    <div className="bg-[#0F1018] w-full min-h-screen overflow-hidden  ">
      {/* Section-1 Hero */}
      <section className="relative overflow-hidden bg-[#0b0b0d] text-white">
        {/* textured background (optional) */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-texture.jpg')" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-32 py-12 lg:py-14 flex flex-col lg:flex-row items-center gap-12">
          {/* LEFT */}
          <div className="w-full lg:w-2/2 text-center lg:text-left">


  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
    Smarter Algorithms.<br className="hidden md:inline" />
    <span className="block">
      Automated Insights for{" "}
      <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
        Profitable Forex Trading
      </span>
    </span>
  </h1>

  <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mb-8">
    Experience the power of AI-driven Forex Algo Strategies. 
    We build intelligent systems that analyze global currency movements 
    and execute trades with precision — removing emotion, maximizing opportunity.
  </p>

  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
    <a
      href="/strategies"
      className="inline-flex items-center justify-center bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-6 py-3 rounded-lg shadow-lg hover:scale-[1.01] transform transition"
    >
      Explore Our Algos
    </a>

    <a
      href="/contact"
      className="hidden sm:inline-block text-sm text-gray-300 underline ml-2"
    >
      Request a Demo
    </a>
  </div>
</div>


          {/* RIGHT: Images - phone + gold */}
          <div className="w-full lg:w-1/2 relative flex items-center justify-center lg:justify-end">
            {/* big blurred glow - centered behind assets */}
            <div
              aria-hidden="true"
              className="absolute -top-10 sm:-top-16 left-1/2 lg:left-auto lg:right-0 transform -translate-x-1/2 lg:translate-x-0 w-[220px] sm:w-[360px] md:w-[520px] lg:w-[760px] h-40 sm:h-[260px] md:h-[360px] lg:h-[480px] rounded-full bg-green-500/30 blur-3xl opacity-80 pointer-events-none"
            />

            {/* gold nugget - foreground */}
            
            {/* phone mockup */}
            <div className="relative w-[220px] sm:w-[300px] md:w-[360px] lg:w-[420px]">
              <img
                src="/images/homestock.png"
                alt="App Screen"
                className="relative z-20 w-full h-auto object-contain transform -rotate-6 -translate-y-6 sm:-translate-y-10 md:-translate-y-16 drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
                style={{ willChange: "transform" }}
              />
            </div>

            {/* small decorative gold behind phone on small screens */}
            <img
              src="/images/homestock.png"
              alt=""
              aria-hidden="true"
              className="md:hidden absolute bottom-0 right-6 w-24 opacity-80"
            />
          </div>
        </div>

        {/* bottom subtle band for partners or CTA contrast */}
        <div className="relative z-10 bg-linear-to-t from-[#0b0b0d] to-transparent pt-8 pb-6"></div>
      </section>

      {/* live  */}
      <LiveRatesSection />

      {/* section-2 - tradingview ticker */}
      <div className="mt-8 overflow-hidden relative w-full">
        <iframe
          src="https://www.tradingview-widget.com/embed-widget/ticker-tape/?locale=en#%7B%22symbols%22%3A%5B%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3ARELIANCE%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3AHDFCBANK%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3ATATAMOTORS%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3ABHARTIARTL%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3AZOMATO%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3AICICIBANK%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3ADLF%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3AINFY%22%7D%2C%7B%22description%22%3A%22%22%2C%22proName%22%3A%22BSE%3AJINDALSTEL%22%7D%5D%2C%22showSymbolLogo%22%3Atrue%2C%22isTransparent%22%3Atrue%2C%22displayMode%22%3A%22adaptive%22%2C%22colorTheme%22%3A%22dark%22%2C%22width%22%3A%22100%25%22%2C%22height%22%3A44%7D"
          className="w-full min-w-0"
          height="70"
          frameBorder="0"
          allowTransparency={true}
          scrolling="no"
          style={{ display: "block" }}
          title="TradingView Ticker"
        ></iframe>
      </div>

      {/* why us */}
      <WhyUsPremium />

      {/* trained */}
      <CycleIllustration />

      {/* featuresgrid */}
      <FeaturesGrid />

      {/* -----------------------------
          Inserted: TradeLike hero (from comment)
          ----------------------------- */}
      <section className="py-16 bg-[#0b0b0d] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.05),transparent)] pointer-events-none" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 px-6"
        >
          <h2 className="text-3xl md:text-6xl mb-3 font-extrabold">
            Trade Like{" "}
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              The Institutions
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 mt-4">
            Step into the world of quantitative trading with institutional-grade tools, automation, and data intelligence.
          </p>
        </motion.div>

        {/* Image Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto px-4"
        >
          <img
            src="/images/forex.jpeg"
            alt="Institutional Trading Platform"
            className="w-full h-auto object-cover rounded-2xl shadow-[0_25px_50px_rgba(0,0,0,0.5)]"
          />
        </motion.div>
      </section>

      {/* --------------------------------
          FEATURES GRID (4 + 1)
      -------------------------------- */}
      <section className="py-20 bg-[#0b0b0d] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(34,197,94,0.03),rgba(59,130,246,0.02))] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center"
        >
          {boxes.slice(0, 4).map((b, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="relative group bg-[#101217] rounded-2xl border border-[#ffffff08] p-6 shadow-lg hover:shadow-[0_0_30px_rgba(34,197,94,0.08)] transition-all"
            >
              {/* ICON with glow */}
              <div className="flex justify-center mb-5">
                <div className="w-14 h-14 rounded-full flex items-center justify-center bg-linear-to-r from-green-400/20 to-blue-400/20 backdrop-blur-sm shadow-[0_0_20px_rgba(34,197,94,0.25)] text-green-300 group-hover:text-blue-300 transition-all">
                  {b.icon}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-green-300 transition-colors">
                {b.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{b.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* 5th Card full-width */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mt-16 text-center"
        >
          <div className="inline-block px-8 py-6 bg-[#101217] rounded-2xl border border-[#ffffff10] shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:shadow-[0_0_40px_rgba(34,197,94,0.15)] transition-all">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 rounded-full flex items-center justify-center bg-linear-to-r from-green-400/20 to-blue-400/20 backdrop-blur-sm shadow-[0_0_20px_rgba(34,197,94,0.25)] text-green-300 group-hover:text-blue-300 transition-all">
                {boxes[4].icon}
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">
              {boxes[4].title}
            </h3>
            <p className="text-gray-400 text-sm">{boxes[4].text}</p>
          </div>
        </motion.div>
      </section>


{/* features */}
<section className="relative bg-[#0b0b0d] text-white py-28 overflow-hidden">
  {/* Decorative gradient lights */}
  <div className="absolute top-[-200px] left-[20%] w-[400px] h-[400px] bg-green-400/20 rounded-full blur-[180px]" />
  <div className="absolute bottom-[-150px] right-[20%] w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-[180px]" />

  <div className="max-w-7xl mx-auto px-6 space-y-32 relative z-10">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
        <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          Explore Our Excellence
        </span>
      </h2>
      <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
        We blend technology, research, and practitioner mentorship to help traders adopt professional workflows and institutional-grade infrastructure.
      </p>
    </div>

    {featuress.map((f, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className={`flex flex-col md:flex-row ${f.flip ? "md:flex-row-reverse" : ""} items-center gap-10 md:gap-20 relative group`}
      >
        {/* Glow background */}
        <div className="absolute inset-0 bg-linear-to-r from-green-400/5 via-blue-400/10 to-transparent opacity-0 group-hover:opacity-100 blur-3xl transition-all duration-700" />

        {/* Content */}
        <div className="md:w-1/2 relative z-10">
          <h3 className="text-3xl md:text-5xl font-bold mb-4">
            {f.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              {f.title.split(" ").slice(-1)}
            </span>
          </h3>

          <p className="text-gray-400 text-lg leading-relaxed mb-6">{f.desc}</p>

          <ul className="space-y-2 mb-8 text-gray-300">
            {f.points.map((p, idx) => (
              <li key={idx} className="flex items-start gap-3 text-base md:text-lg">
                <span className="text-green-400 mt-1.5">✔</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <button className="px-8 py-3 rounded-lg bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold shadow-lg hover:scale-[1.03] transition-transform">
            {f.cta}
          </button>
        </div>

        {/* Video Card */}
        <div className="md:w-1/2 relative rounded-3xl overflow-hidden border border-white/10 bg-[#0f1116] shadow-[0_0_40px_rgba(0,0,0,0.5)] hover:shadow-[0_0_80px_rgba(0,255,200,0.15)] transition-all duration-500">
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-linear-to-t from-[#0b0b0d]/60 to-transparent z-10" />
          <video
            src={f.video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-[400px] object-cover opacity-90 hover:opacity-100 transition-all duration-700"
          />
        </div>
      </motion.div>
    ))}
  </div>
</section>

      {/* -----------------------------
          Inserted: Section-8 "Join India's Smartest"
          Clean overlapping card grid (responsive)
          ----------------------------- */}
     <section className="mt-12 max-w-7xl mx-auto text-white py-16 px-4 relative">
  <div className="text-center">
    <h2 className="text-4xl md:text-6xl font-bold">Join India's Smartest</h2>
    <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent md:text-6xl text-4xl font-bold mt-2 block">
      Traders & Investors
    </span>
    <p className="mt-3 text-gray-400 text-lg text-center max-w-3xl mx-auto">
      Trade, learn and build professional workflows with practitioners — product demos, mentorship and community-led research to help you trade confidently.
    </p>
  </div>

  {/* Overlapping Grid */}
  <div className="relative mt-16 border border-gray-700 rounded-3xl p-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
      {
        img: "/images/grid2.png",
        title: "Real-time Trading Rooms & Live Streams",
        desc:
          "Participate in live voice trading rooms and streams where analysts explain market moves, trade context and risk management — ideal for learning execution & trade psychology.",
      },
      {
        img: "/images/grid1.webp",
        title: "Multi-Asset Coverage",
        desc:
          "Get product-level exposure across Forex, equities, commodities and indices — curated research, watchlists and asset allocation frameworks for cross-market opportunities.",
      },
      {
        img: "/images/grid3.png",
        title: "Actionable Research & Market Briefs",
        desc:
          "Receive concise research notes, event-ready briefs and institutional-style market commentary that support trade decisions and portfolio planning.",
      },
      {
        img: "/images/grid4.jpg",
        title: "Mentorship & Peer Network",
        desc:
          "Connect with experienced traders, quants and analysts. Join mentor-led office hours, study-groups and collaboration channels to accelerate your skillset.",
      },
      {
        img: "/images/gridai.png",
        title: "AI-Powered News & Sentiment",
        desc:
          "AI-curated news catalysts, sentiment signals and volatility alerts delivered so you can prioritise trades around the highest-impact events.",
      },
    ].map((item, idx) => (
      <div
        key={idx}
        className="relative p-0.5 rounded-xl border hover:bg-linear-to-r hover:from-green-400 hover:to-blue-500 transition-transform hover:scale-105 hover:z-10"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))" }}
      >
        <div className="relative bg-[#10121c] rounded-xl h-full overflow-hidden shadow-lg p-4">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-40 object-cover rounded-lg mb-4"
            loading="lazy"
          />
          <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
          <p className="text-gray-400 text-sm">{item.desc}</p>
        </div>
      </div>
    ))}
  </div>

  {/* Bottom lines & CTA */}
  <p className="mt-12 text-2xl md:text-3xl text-white text-center max-w-3xl mx-auto">
    Join a professional community that combines platform, mentorship and research so you can trade more confidently.
  </p>

  <div className="mt-8 flex justify-center">
    <a
      href="#join"
      className="relative overflow-hidden z-10 inline-block px-8 py-3 rounded-full bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold shadow-lg transform transition hover:scale-105"
    >
      <span className="relative z-10">Join the Community</span>
    </a>
  </div>
</section>


      {/* -----------------------------
          Inserted: Membership Plans (section-9)
          ----------------------------- */}
      <section className="relative py-16 px-4 overflow-hidden">
        {/* Gradient Glow Backgrounds */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-green-400 rounded-full blur-[150px] opacity-30 pointer-events-none"></div>
        <div className="absolute top-6 right-20 w-64 h-64 bg-blue-400 rounded-full blur-[150px] opacity-30 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Membership <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Plans</span>
          </h2>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            We empower a new generation of traders and investors with world class technology, institution grade education and professional advisory services.
          </p>

          <div className="mt-8 flex justify-center gap-6 flex-wrap">
            <img src="/images/plan-card.png" alt="Membership Cards" className="max-w-xs md:max-w-md" />
          </div>
        </div>
      </section>

      {/* -----------------------------
          Inserted: VIP Lifetime Membership (section-10)
          ----------------------------- */}
       <section
      className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(/images/banner.png)` }}
    >
       {/* Gradient Shine on Hover */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
         <div className="w-[650px] h-[420px] bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 rounded-2xl blur-3xl opacity-0 group-hover:opacity-40 transition duration-500"></div>
       </div>

    <div className="relative group bg-black/10 text-white rounded-2xl p-9 w-full max-w-[800px] border border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.8)] transition duration-500 mt-14 mb-14">

  {/* Title & Price in Same Row */}
   <div className="flex items-center justify-between mb-1">
     <h2 className="text-4xl font-medium bg-linear-to-r from-[#FFF1AB] to-[#FFD043] bg-clip-text text-transparent">
       VIP Lifetime Membership
    </h2>
    <div className="flex items-end gap-2">
      <span className="text-gray-400 line-through text-lg">₹ 29,999</span>
       <span className="text-3xl font-bold">₹ 24,999</span>
     </div>
   </div>

   <p className="text-gray-400 text-right text-xs">Inclusive of 18% GST</p>

  <p className="text-gray-300 w-96 text-md mb-4">
    Designed for serious traders and investors who want to become full time traders.
  </p>
  {/* Includes List */}
   <h1 className="text-2xl font-semibold mb-6">Includes:</h1>
   <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-md mb-6">
     {[
       "Super Trader Course with Live & Pre Recorded Sessions",
      "Daily Trading & Investing Signals in Cash, F&O",
       "Daily LIVE Trading with SEBI Registered Experts",
       "Lifetime Doubt Support",
      "Access to 10+ Institutional Trading Strategies",      "Daily LIVE Trading with SEBI Registered Experts",

      "Access to Stryke by StockWiz Trading App",
      "Access to 80+ Institutional Screeners and Scanners",
     ].map((item, idx) => (
      <div key={idx} className="flex items-start gap-6">
        <CheckCircle2
          className="text-white transition duration-300 group-hover:text-yellow-200 mt-0.5"
           size={28}
        />
        <span>{item}</span>
       </div>
    ))}
   </div>

   {/* Buy Button */}
  <div className="text-center">
     <button className="w-full border border-gray-600 text-white text-2xl font-semibold py-3 rounded-lg hover:bg-linear-to-r from-pink-500 hover:to-purple-500 transition duration-300">
       Buy Now
     </button>
    <div className="mt-4 ml-44 flex items-center gap-2 text-xl text-gray-300">
  <img
    src="/images/translate.svg" // public folder me image ka path
     alt="Language Icon"
     className="w-6 h-6"
  />
  <span>Available in both English & Hindi</span>
 </div>

   </div>
 </div>

     </section>

      {/* -----------------------------
          Existing animated Counter section (kept)
          ----------------------------- */}
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={controls}
        transition={{ duration: 0.6 }}
        className="relative py-8"
      >
        {/* Background shiny blobs */}
        <div className="absolute top-20 left-52 w-52 h-72 bg-green-500/20 blur-[120px] rounded-full -translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="absolute top-20 right-52 w-52 h-72 bg-blue-500/20 blur-[120px] rounded-full translate-x- -translate-y-1/3 pointer-events-none"></div>

        <div className="relative bg-[#0D0E14]/80 backdrop-blur-lg border-t border-transparent before:absolute before:top-0 before:left-0 before:w-full before:h-px before:bg-linear-to-r before:from-transparent before:via-white/40 before:to-transparent">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-700 text-center">
            <div className="p-10 flex flex-col items-center">
              <span className="relative text-4xl font-bold text-white">
                <Counter target={3000} />
                <span className="inline-block ml-2 mb-2 w-16 h-10 bg-[url('/images/houricon.svg')] bg-cover bg-center" />
              </span>
              <p className="text-gray-400 mt-1">Hours of Content</p>
            </div>

            <div className="p-10 flex flex-col items-center">
              <span className="relative text-4xl font-bold text-white flex items-center">
                <Counter target={4.6} />/5
                <span className="inline-block ml-2 mb-2 w-16 h-10 bg-[url('/images/staricon.svg')] bg-cover bg-left" />
              </span>
              <p className="text-gray-400 mt-1">Avg Rating</p>
            </div>

            <div className="p-8 flex flex-col items-center">
              <span className="relative text-4xl font-bold text-white flex items-center">
                <img src="/images/sebi.svg" alt="" className="w-8 mr-2" /> <div className="mt-2">SEBI</div>
                <span className="inline-block mb-3 w-10 h-10 bg-[url('/images/trianicon.svg')] bg-cover bg-left" />
              </span>
              <p className="text-gray-400 mt-1">Registered</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* title + strengths (kept) */}
      <section className="mt-12 max-w-7xl mx-auto text-white py-16 px-4 relative">
      <div className="relative mt-20 title-shadow text-center mb-12">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-white relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Our Core <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Strengths</span>
        </motion.h2>
      </div>

      <div className="max-w-6xl mt-6 mx-auto rounded-2xl p-px bg-gray-700 transition-all duration-500">
        <div className="bg-[#0f1317] rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-10">
          {/* Left Image (HD) */}
          <div className="flex-1">
            <img
              src="/images/coreimg.jpeg"         // replace with downloaded file
              alt="Trading team & dashboards"
              className="rounded-3xl w-full h-auto border border-gray-700 shadow-lg object-cover"
            />
          </div>

          {/* Right content - concise */}
          <motion.div
            className="flex-1 text-white"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-6">Why traders choose us</h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-green-800/20 text-green-300">
                  ✓
                </span>
                <span className="text-sm">Actionable, concise market briefs</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-green-800/20 text-green-300">
                  ✓
                </span>
                <span className="text-sm">Production-ready algo & execution tools</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-green-800/20 text-green-300">
                  ✓
                </span>
                <span className="text-sm">Mentor-led live rooms & community</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-green-800/20 text-green-300">
                  ✓
                </span>
                <span className="text-sm">Tight risk controls & clarity</span>
              </li>
            </ul>

            <p className="text-sm text-gray-300 mb-6">
              We provide education, tools and community support — not paid strategy disclosures. Our focus is on process, execution and risk.
            </p>

            <a
              href="/get-started"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold shadow-md hover:scale-[1.03] transition"
            >
              Get Started
            </a>
          </motion.div>
        </div>

        {/* Short disclaimer */}
        <p className="text-gray-400 text-sm leading-relaxed mt-6 mb-4 px-8">
          We deliver professional research, platform tools and community mentorship. No guaranteed returns — just process and discipline.
        </p>
      </div>

      {/* Swiper-style icon tiles (small) */}
      <div className="bg-transparent max-w-6xl mx-auto py-10">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
          {items.map((it, idx) => (
            <div key={idx} className="flex flex-col items-center text-center bg-[#0f1519] rounded-2xl p-4 border border-gray-700 shadow-sm">
              <div className="mb-3">{it.icon}</div>
              <p className="text-sm text-white">{it.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="/contact" className="inline-block px-8 py-3 rounded-full bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold shadow-md hover:scale-105 transition">
            Join Now
          </a>
        </div>
      </div>
    </section>
      {/* Testimonials (kept) */}
      <div className="py-24 text-white relative overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-[#FF5F5F]/60 rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute top-40 right-10 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-blue-400 rounded-full blur-[120px] opacity-30"></div>

        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">Customer <span className="text-teal-400">Testimonials</span></h2>

        <div className="relative mt-10 w-full max-w-[1000px] mx-auto px-4">
          <button onClick={prevSlide} className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 rounded-full z-30" aria-label="Previous">◀</button>
          <button onClick={nextSlide} className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 rounded-full z-30" aria-label="Next">▶</button>

          <div className="overflow-hidden rounded-2xl">
            <div className="flex transition-transform duration-500" style={{ width: `${slides.length * 100}%`, transform: `translateX(-${active * (100 / slides.length)}%)` }}>
              {slides.map((s) => (
                <div key={s.id} className="shrink-0 w-full px-4 py-6" style={{ width: `${100 / slides.length}%` }}>
                  <div className="rounded-2xl p-0.5 bg-linear-to-r from-[#CDFF64] via-[#66D6AD] to-[#13B5E8] shadow-lg">
                    <div className="rounded-2xl bg-[#0F1018] p-6 min-h-[250px] flex flex-col items-center text-center">
                      <img src={s.image} alt={s.title} className="w-20 h-20 rounded-full object-cover border-2 border-teal-400 shadow-md" />
                      <h3 className="text-xl sm:text-2xl font-bold mt-4">{s.title}</h3>
                      <p className="text-sm sm:text-base text-teal-300 font-semibold mt-1">{s.comment}</p>

                      <Stars count={s.rating} />

                      <p className="text-gray-300 text-sm sm:text-base mt-3 leading-relaxed">{s.description}</p>

                      <div className="mt-4 text-gray-500 text-xs">— {s.title}, feedback</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={`w-3 h-3 rounded-full ${i === active ? "bg-teal-400" : "bg-gray-600/40"}`} aria-label={`Go to slide ${i + 1}`} />
            ))}
          </div>
        </div>
      </div>

      {/* -----------------------------
          Inserted: Featured In marquee (section-13)
          ----------------------------- */}
      {/* <div className="bg-[#0F1018] py-20 overflow-hidden relative">
        <h2 className="text-white text-center text-2xl font-medium mb-6">Featured In</h2>

        <div className="whitespace-nowrap flex animate-scroll items-center">
          {logos.concat(logos).map((logo, index) => (
            <img key={index} src={logo} alt="logo" className="h-10 mx-8 inline-block" />
          ))}
        </div>

        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll {
              animation: scroll 20s linear infinite;
            }
          `}
        </style>
      </div> */}

      {/* final bottom spacing */}
      <div className="h-24" />
    </div>
  );
}







// tradelike
// {/* <section className="py-12 ">
//   {/* Heading */}
//   <div className=" text-center max-w-3xl mx-auto mb-16 px-6  ">
//     <h2 className="text-3xl text-white md:text-7xl mb-3 font-bold">
//      Trade Like  
// </h2>
// <span className="text-3xl md:text-7xl   font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">The Institutions</span>
// <p className="text-xl text-white/70 mt-4">
//    Get ready to level up your trading game.
//     </p>

    
//   </div>

//   {/* Image */}
//   <div className="max-w-6xl mx-auto px-4">
//     <img
//       src="/images/trade-banner.png" // replace with your image path
//       alt="Trading Platform Preview"
//       className="w-full h-auto object-cover rounded-lg shadow-lg"
//     />
//   </div>
// </section>

// {/* section-5 */}
// <section className=" py-16">
//   <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
    
//     {/* Item 1 */}
//     <div className="px-4 border-b md:border-b-0 md:border-r border-gray-700">
//       <div className="flex justify-center mb-4">
//         <div>
          
//             <img src="/images/super-trad1.svg" alt="" />
//         </div>
//       </div>
//       <h3 className="text-2xl font-semibold text-white">Learn From The Basics</h3>
//       <p className="text-gray-400 text-sm mt-2">
//         Start learning from the scratch, all the way to advanced institutional trading strategies.
//       </p>
//     </div>

//     {/* Item 2 */}
//     <div className="px-4 border-b md:border-b-0 md:border-r border-gray-700">
//       <div className="flex justify-center mb-4">
//         <div >
//         <img src="/images/super-trad2.svg" alt="" />
//         </div>
//       </div>
//       <h3 className="text-2xl font-semibold text-white">Lightning Fast Trading Signals</h3>
//       <p className="text-gray-400 text-sm  mt-2">
//         Get real-time trading and investing signals from SEBI Registered experts for intraday, swing and positional trading.
//       </p>
//     </div>

//     {/* Item 3 */}
//     <div className="px-4 border-b md:border-b-0 md:border-r border-gray-700">
//       <div className="flex justify-center mb-4">
//         <div>
//          <img src="/images/super-trad3.svg" alt="" />
//         </div>
//       </div>
//       <h3 className="text-2xl font-semibold text-white">Live Trading Stream</h3>
//       <p className="text-gray-400 text-sm  mt-2">
//         Trade live with professional institutional traders everyday and learn how to trade in the live market.
//       </p>
//     </div>

//     {/* Item 4 */}
//     <div className="px-4">
//       <div className="flex justify-center mb-4">
//         <div >
//           <img src="/images/super-trad4.svg" alt="" />
//         </div>
//       </div>
//       <h3 className="text-2xl font-semibold text-white">Priority Customer Support</h3>
//       <p className="text-gray-400 text-sm  mt-2">
//         Get a dedicated relationship manager to resolve your doubts, queries and questions. We serve 24×7, 365 days.
//       </p>
//     </div>

//   </div>
// </section> */}




{/* section-8 */}
// {/* <div className="mt-12 max-w-7xl mx-auto text-white py-16 px-4 flex flex-col items-center relative">
//   {/* Heading */}
//   <h2 className="text-4xl md:text-7xl font-bold text-center">
//     Join India's Smartest{" "}
//   </h2>
//   <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent md:text-7xl text-4xl font-bold mt-2">
//     Traders & Investors
//   </span>

//   {/* Subheading */}
//   <p className="mt-3 text-gray-400 text-lg text-center max-w-3xl">
//     We have pioneered and disrupted community based trading & investing format
//     where you trade, learn and collaborate with traders across India.
//   </p>

//   {/* Overlapping Grid */}
//   <div className="relative mt-16 grid grid-cols-3 gap-14 border border-gray-700 rounded-3xl p-14 max-w-6xl">
//     {/* Box */}
//     {[
//       {
//         img: "/images/box1.png",
//         title: "Connect With Professional Traders & Investors",
//         desc: "Our exclusive voice chat and live stream technology enables you to share, discuss and execute trades in real time with other traders."
//       },
//       {
//         img: "/images/box1.png",
//         title: "Explore Multi Asset Trading & Investing",
//         desc: "We trade & invest in global assets ranging from Indian & American equities to commodities like gold, silver."
//       },
//       {
//         img: "/images/box1.png",
//         title: "SEBI Registered Research & Advisory",
//         desc: "Get powerful and actionable research and insights from SEBI registered experts to help you ace the markets."
//       },
//       {
//         img: "/images/box1.png",
//         title: "Build A Strong Network & Connections",
//         desc: "Our community members come from various domains such as business, law, finance, technology, sports and investment banking."
//       },
//       {
//         img: "/images/box1.png",
//         title: "A.I Generated News & Market Updates",
//         desc: "Get access to institution grade news catalysts that has the power to generate big moves in the market."
//       }
//     ].map((item, idx) => (
//      <div
//   key={idx}
//   className="relative p-[2px] rounded-xl border  hover:bg-gradient-to-r hover:from-green-400 hover:to-blue-500 transition-transform hover:scale-105 hover:z-10"
//   style={{ width: "300px", height: "350px" }}
// >
//   {/* Gradient border wrapper */}
//   <div className="absolute  inset-0 rounded-xl bg-gray-800 transition-all duration-300 group-hover:opacity-100"></div>
//   <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400 to-blue-500  opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

//   {/* Content box */}
//   <div className="relative bg-[#10121c] rounded-xl h-full overflow-hidden shadow-lg">
//     <img
//       src={item.img}
//       alt={item.title}
//       className="w-full h-40 object-cover"
//     />
//     <div className="p-4">
//       <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
//       <p className="text-gray-400 text-sm">{item.desc}</p>
//     </div>
//   </div>
// </div>

//     ))}
//   </div>

//   {/* Bottom text lines */}
//   <p className="mt-12 text-3xl text-white text-center">
//     We are India's Largest SEBI registered trading community.
//   </p>
//   <p className="text-3xl text-white mt-1 text-center">
//     We help everyone become Super Traders.
//   </p>

//   {/* CTA Button */}
//    <div className="mt-12 flex">
//         <a
//           href="#"
//           className="btn-green btn-animation relative overflow-hidden z-10"
//         >
//           <span className="relative z-10  hover:text-white/80 transition-all duration-500">
//             Join Now
//           </span>
//           <span className="absolute top-0 right-[-70%] w-[60%] h-full bg-gradient-to-r from-transparent via-white/50 to-transparent transform -rotate-2 animate-shine" />
//         </a>
//       </div>
// </div> */}

  {/* Overlapping Grid */}
{/* Overlapping Grid
<div className="relative mt-16 grid gap-6 border border-gray-700 rounded-3xl p-14 max-w-6xl"
  style={{
    display: "grid",
    gridTemplateAreas: `
      "box1 box2"
      "box1 box3"
      "box4 box5"
    `,
    gridTemplateColumns: "1fr 1fr",
    gridTemplateRows: "auto auto auto",
  }}
>
  {[
    {
      img: "/images/box1.png",
      title: "Connect With Professional Traders & Investors",
      desc: "Our exclusive voice chat and live stream technology enables you to share, discuss and execute trades in real time with other traders."
    },
    {
      img: "/images/box1.png",
      title: "Explore Multi Asset Trading & Investing",
      desc: "We trade & invest in global assets ranging from Indian & American equities to commodities like gold, silver."
    },
    {
      img: "/images/box1.png",
      title: "SEBI Registered Research & Advisory",
      desc: "Get powerful and actionable research and insights from SEBI registered experts to help you ace the markets."
    },
    {
      img: "/images/box1.png",
      title: "Build A Strong Network & Connections",
      desc: "Our community members come from various domains such as business, law, finance, technology, sports and investment banking."
    },
    {
      img: "/images/box1.png",
      title: "A.I Generated News & Market Updates",
      desc: "Get access to institution grade news catalysts that has the power to generate big moves in the market."
    }
  ].map((item, idx) => (
    <div
      key={idx}
      style={{ gridArea: `box${idx + 1}` }}
      className="bg-[#10121c] rounded-xl overflow-hidden shadow-lg hover:z-10 transition-transform hover:scale-105"
    >
      <img src={item.img} alt={item.title} className="w-full h-52 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
        <p className="text-gray-400 text-sm">{item.desc}</p>
      </div>
    </div>
  ))}
</div>
 */}



// membership plan
{/* section-9 */}
//  <section className="relative  py-16 px-4 overflow-hidden">
//       {/* Gradient Glow Backgrounds */}
//       <div className="absolute top-30 left-62  w-64 h-64 bg-green-400 rounded-full blur-[150px] opacity-30"></div>
//       <div className="absolute top-20 right-52 w-64 h-64 bg-blue-400 rounded-full blur-[150px] opacity-30"></div>

//       <div className="max-w-4xl mx-auto text-center relative z-10">
//         {/* Heading */}
//         <h2 className="text-4xl md:text-8xl font-bold text-white mb-4">
//           Membership{" "}
//           <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
//             Plans
//           </span>
//         </h2>

//         {/* Subtitle */}
//         <p className="text-gray-300 text-lg max-w-3xl mx-auto">
//           We empower a new generation of traders and investors with world class technology,
//           institution grade education and professional advisory services.
//         </p>

//         {/* Image */}
//         <div className="mt-2 flex justify-center">
//           <img
//             src="/images/plan-card.png"
//             alt="Membership Cards"
//             className="max-w-md md:max-w-lg lg:max-w-xl"
//           />
//         </div>
//       </div>
//     </section>


{/* section-10 */}
// {/* <section
//       className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center"
//       style={{ backgroundImage: `url(/images/banner.png)` }}
//     >
//       {/* Gradient Shine on Hover */}
//       <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//         <div className="w-[650px] h-[420px] bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-2xl blur-3xl opacity-0 group-hover:opacity-40 transition duration-500"></div>
//       </div>

//    <div className="relative group bg-black/10 text-white rounded-2xl p-9 w-full max-w-[800px] border border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.8)] transition duration-500 mt-14 mb-14">

//   {/* Title & Price in Same Row */}
//   <div className="flex items-center justify-between mb-1">
//     <h2 className="text-4xl font-medium bg-gradient-to-r from-[#FFF1AB] to-[#FFD043] bg-clip-text text-transparent">
//       VIP Lifetime Membership
//     </h2>
//     <div className="flex items-end gap-2">
//       <span className="text-gray-400 line-through text-lg">₹ 29,999</span>
//       <span className="text-3xl font-bold">₹ 24,999</span>
//     </div>
//   </div>

//   <p className="text-gray-400 text-right text-xs">Inclusive of 18% GST</p>

//   <p className="text-gray-300 w-96 text-md mb-4">
//     Designed for serious traders and investors who want to become full time traders.
//   </p>

//   {/* Includes List */}
//   <h1 className="text-2xl font-semibold mb-6">Includes:</h1>
//   <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-md mb-6">
//     {[
//       "Super Trader Course with Live & Pre Recorded Sessions",
//       "Daily Trading & Investing Signals in Cash, F&O",
//       "Daily LIVE Trading with SEBI Registered Experts",
//       "Lifetime Doubt Support",
//       "Access to 10+ Institutional Trading Strategies",
//       "Daily LIVE Trading with SEBI Registered Experts",
//       "Access to Stryke by StockWiz Trading App",
//       "Access to 80+ Institutional Screeners and Scanners",
//     ].map((item, idx) => (
//       <div key={idx} className="flex items-start gap-6">
//         <CheckCircle2
//           className="text-white transition duration-300 group-hover:text-yellow-200 mt-0.5"
//           size={28}
//         />
//         <span>{item}</span>
//       </div>
//     ))}
//   </div>

//   {/* Buy Button */}
//   <div className="text-center">
//     <button className="w-full border border-gray-600 text-white text-2xl font-semibold py-3 rounded-lg hover:bg-gradient-to-r from-pink-500 hover:to-purple-500 transition duration-300">
//       Buy Now
//     </button>
//     <div className="mt-4 ml-44 flex items-center gap-2 text-xl text-gray-300">
//   <img
//     src="/images/translate.svg" // public folder me image ka path
//     alt="Language Icon"
//     className="w-6 h-6"
//   />
//   <span>Available in both English & Hindi</span>
// </div>

//   </div>
// </div>


//     </section> */}


{/* section-13 */}
//  <div className="bg-[#0F1018] py-20 overflow-hidden relative">
//       <h2 className="text-white text-center text-2xl font-medium mb-6">
//         Featured In
//       </h2>

//       {/* Marquee Container */}
//       <div className="whitespace-nowrap flex animate-scroll">
//         {logos.concat(logos).map((logo, index) => (
//           <img
//             key={index}
//             src={logo}
//             alt="logo"
//             className="h-10 mx-8 inline-block"
//           />
//         ))}
//       </div>

//       {/* Tailwind animation */}
//       <style>
//         {`
//           @keyframes scroll {
//             0% { transform: translateX(0); }
//             100% { transform: translateX(-50%); }
//           }
//           .animate-scroll {
//             animation: scroll 20s linear infinite;
//           }
//         `}
//       </style>
//     </div>

