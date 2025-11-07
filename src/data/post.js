// src/data/posts.js
const POSTS = [
    {
      slug: "how-to-build-algo-strategy",
      id: "how-to-build-algo-strategy",
      title: "How to Build an Algo Strategy from Scratch",
      excerpt:
        "Step-by-step practical guide to design, backtest and deploy a rules-based Forex algo with risk controls.",
      hero: "/images/blog1img.jpeg",
      category: "Algo",
      tags: ["algo", "backtest", "deployment", "python"],
      readTime: "8 min",
      date: "2025-11-06",
      content: [
        "Algorithmic strategies don’t need to be complex to be effective. Start with a single idea, translate it into rules, backtest cleanly, and deploy with strict risk controls.",
        "1) Start with a simple edge — pick an observable behaviour (trend + pullback or momentum breakout) and write the signal as objective rules (no heuristics). Example: EUR/USD 15m, price crosses 20 EMA while RSI < 60; entry next bar open; exit ATR-based stop + profit target.",
        "2) Data & clean backtests — align timezones, remove bad ticks, include realistic spreads/slippage, and avoid look-ahead bias. Tools: pandas, vectorbt, Backtrader (or your preferred engine).",
        "3) Measure the right metrics — win rate, avg win/loss, max drawdown, Sharpe, return-per-unit-risk and trade frequency.",
        "4) Avoid overfitting — use out-of-sample / walk-forward tests, limit parameter searches and prefer economic intuition.",
        "5) Risk & position sizing — define per-trade risk (eg 0.5% capital), use ATR sizing and portfolio-level exposure caps.",
        "6) Deployment & monitoring — use VPS or cloud near broker, add health checks, logging, alerts and start small in live with a ramp-up plan.",
        "Want hands-on help? Request a demo and we’ll deploy a test algo and walk you through monitoring."
      ]
    },
    {
      slug: "top-price-action-patterns",
      id: "top-price-action-patterns",
      title: "Top 10 Price Action Patterns Pros Use",
      excerpt:
        "A concise cheat-sheet of reliable price-action setups used across timeframes — with quick entry & risk rules.",
      hero: "/images/blog2img.jpeg",
      category: "Education",
      tags: ["price-action", "entries", "patterns"],
      readTime: "6 min",
      date: "2025-11-06",
      content: [
        "Price action is universal — simple, robust and applicable across timeframes. This short list focuses on high-probability setups you can practice and backtest.",
        "1) Pin Bar / Rejection candle — enter after confirmation toward the rejection. 2) Engulfing — trade a break of engulfing high/low. 3) Inside Bar breakout — trade breakout of the mother bar with stop at invalidation. 4) Trend pullback to EMA — enter on rejection at 20/34 EMA with confirmation. 5) Breakout + retest — wait for a retest before committing.",
        "6) Order block / institutional footprint — trade retests after consolidation. 7) Double top/bottom — entry on neckline break. 8) Mini Head & Shoulders — scaled entry on neckline break. 9) Momentum exhaustion — trade reversal confirmation after long wick. 10) False breakout trap — fade weak first breakouts that reverse quickly.",
        "Risk rules: stop at pattern invalidation level + buffer; target 1.5–3× stop; size to % of account, not distance.",
        "Practice tip: backtest patterns on your timeframe for a robust expectancy estimate before trading live."
      ]
    },
    {
      slug: "managing-drawdown",
      id: "managing-drawdown",
      title: "Managing Drawdown — Psychology & Rules",
      excerpt:
        "Practical rules and psychological techniques to survive and recover from trading drawdowns.",
      hero: "/images/blog3img.jpeg",
      category: "Risk",
      tags: ["risk", "psychology", "money-management"],
      readTime: "6 min",
      date: "2025-11-06",
      content: [
        "Drawdown is the decline from peak equity to trough equity. It’s normal — but unmanaged drawdowns ruin accounts and confidence.",
        "Practical rules: 1) Define a max allowable drawdown for the strategy (e.g., 8–12%). If exceeded, pause trading and diagnose. 2) Keep per-trade risk low (0.25–1%). 3) Diversify across uncorrelated instruments or strategies. 4) Use volatility-adjusted sizing — reduce size when volatility rises. 5) Have a loss protocol: check execution, slippage, distribution shifts, or parameter drift.",
        "Psychology: keep a trade journal, review facts not feelings, split accounts (explore vs compound), and follow rules you can stick to under stress.",
        "Recovery: avoid doubling down, reduce sizing and rebuild gradually. Focus on restoring positive expectancy, not revenge trading.",
        "Download our free drawdown checklist to get a template trade journal and diagnostic steps."
      ]
    }
  ];
  
  export default POSTS;
  