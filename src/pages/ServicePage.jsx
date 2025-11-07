import React from "react";

/**
 * ServicePages.jsx
 * ----------------
 * Exports seven React page components (one per education module) you can wire to
 * routes like /services/foundations, /services/strategy-design, etc.
 *
 * Each page is a fully-structured written-education landing page with headings,
 * hero, images (placeholder paths), detailed sections, bullet lists, sample
 * examples, and a clear call-to-action. Copy each component into your routing
 * system (Next.js pages, React Router, etc.) or import them directly.
 *
 * Image paths are placeholders: replace `/images/services/...` with real assets.
 */

const PageWrapper = ({ children, meta }) => (
  <main className="bg-[#16161a] text-white min-h-screen py-12">
    <div className="max-w-4xl mx-auto px-6 lg:px-8">
      {/* Meta / SEO block (simple) */}
      <header className="mb-8">
        <p className="text-sm text-gray-400">{meta?.category || "Education"} • {meta?.level || "All levels"}</p>
        <h1 className="text-3xl md:text-4xl font-extrabold mt-2">{meta?.title}</h1>
        <p className="text-gray-300 mt-2 max-w-2xl">{meta?.subtitle}</p>
      </header>

      <article className="prose prose-invert prose-lg">
        {children}
      </article>

      <footer className="mt-12 border-t border-white/6 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-gray-300">Ready to apply this? <a href="/contact" className="underline">Contact us</a> for curated mentorship or enterprise licensing.</p>
        </div>
        <div className="flex gap-3">
          <a href="/services" className="px-4 py-2 rounded bg-white/5 hover:bg-white/8 text-sm">Back to services</a>
          <a href="/signup" className="px-4 py-2 rounded bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold">Get started</a>
        </div>
      </footer>
    </div>
  </main>
);

/* ========================================================================== */
/* 1. Market Foundations */
export function FoundationsPage() {
  const meta = {
    title: "Market Foundations",
    subtitle: "Understand price discovery, liquidity and why markets move — in practical, testable terms.",
    category: "Foundations",
    level: "Beginner → Intermediate",
  };

  return (
    <PageWrapper meta={meta}>
      <section>
        <img src="/images/services/foundations-hero.jpg" alt="Market Foundations" className="w-full rounded-lg mb-6 object-cover h-64" />

        <h2>What this module teaches</h2>
        <p>
          Market Foundations demystifies the mechanics behind every price move. Instead of memorizing indicators, you learn to
          read the market's plumbing: order flow, liquidity pools, bid/ask dynamics and the participants who create persistent
          edges. Lessons are short, example-driven and always accompanied by a concrete check you can run on live or historical
          data.
        </p>

        <h3>Core topics</h3>
        <ul>
          <li>Order book anatomy and how to interpret changes in depth</li>
          <li>Bid-ask spread, quote dynamics and microstructure patterns</li>
          <li>Liquidity zones, absorptions and stop-hunts — detection heuristics</li>
          <li>Timeframe hygiene: aligning intraday tape with larger regime context</li>
        </ul>

        <h3>Practical exercises</h3>
        <ol>
          <li>Record 10 live tape snippets and annotate every liquidity sweep you observe.</li>
          <li>Build a 2-column table: price action vs likely market participant intent (maker vs taker).</li>
          <li>Backtest a simple liquidity-node breakout rule on 10 days of intraday ticks.</li>
        </ol>

        <h3>Example: identifying a liquidity sweep</h3>
        <p>
          A liquidity sweep often shows as a sudden increase in aggressive sell-side prints followed by rapid buy-side absorption near a
          structural level. We outline a 5-step checklist and pseudocode to detect candidate sweeps using tick/level data.
        </p>

        <pre className="bg-[#0b0b0d] p-4 rounded overflow-x-auto text-sm">{`// Pseudocode: mark liquidity sweeps
if (aggressive_prints_volume > threshold && price < recent_support) {
  flagLiquiditySweep();
}`}</pre>

        <h3>Takeaways</h3>
        <ul>
          <li>You should be able to explain why a move happened in structural terms.</li>
          <li>You'll gain simple tape-reading checks that convert observations into tradable hypotheses.</li>
        </ul>
      </section>
    </PageWrapper>
  );
}

/* ========================================================================== */
/* 2. Quantitative Strategy Design */
export function StrategyDesignPage() {
  const meta = {
    title: "Quantitative Strategy Design",
    subtitle: "Turn ideas into structured, testable algorithms with defensible assumptions.",
    category: "Strategy",
    level: "Intermediate → Advanced",
  };

  return (
    <PageWrapper meta={meta}>
      <section>
        <img src="/images/services/strategy-hero.jpg" alt="Strategy Design" className="w-full rounded-lg mb-6 object-cover h-64" />

        <h2>Why structure matters</h2>
        <p>
          A trading idea is only as strong as the test you put it through. This module teaches how to express ideas as parameterized
          rules, how to separate signal from noise and how to build entry/exit logic that can be stress-tested across regimes.
        </p>

        <h3>Module outline</h3>
        <ul>
          <li>Hypothesis framing & success metrics</li>
          <li>Signal engineering: features, normalization & robustness</li>
          <li>Rule-based entry/exit, filters and sanity checks</li>
          <li>Parameter sensitivity & how to report it</li>
        </ul>

        <h3>Example blueprints</h3>
        <p>We provide cleaned pseudocode for common patterns:</p>
        <ul>
          <li><strong>Momentum breakout</strong> — multi-timeframe confirmation + volatility filter</li>
          <li><strong>Mean reversion</strong> — z-score on liquidity-adjusted range</li>
          <li><strong>Volatility targeting</strong> — dynamic sizing to keep risk constant</li>
        </ul>

        <h3>Deliverables</h3>
        <ul>
          <li>Strategy blueprint with flowchart and pseudocode</li>
          <li>Feature table listing candidate predictors and expected behaviors</li>
          <li>Testing checklist to move to backtest</li>
        </ul>

        <h3>Mini case study</h3>
        <p>
          We walk through building a momentum breakout in 8 steps: hypothesis, data, signal, rule, backtest assumptions, robustness
          tests, deployment notes and monitoring metrics. This section contains the full worked example with charts and sample
          trade logs.
        </p>
      </section>
    </PageWrapper>
  );
}

/* ========================================================================== */
/* 3. Backtesting & Validation */
export function BacktestingPage() {
  const meta = {
    title: "Backtesting & Validation",
    subtitle: "Design tests that reveal fragility — not false confidence.",
    category: "Validation",
    level: "Intermediate → Advanced",
  };

  return (
    <PageWrapper meta={meta}>
      <section>
        <img src="/images/services/backtesting-hero.jpg" alt="Backtesting" className="w-full rounded-lg mb-6 object-cover h-64" />

        <h2>Principles of trustworthy backtesting</h2>
        <p>
          Many backtests look good because they leak future information or ignore execution realities. Here we emphasize correct
          data pipelines, plausible execution assumptions and a validation matrix that distinguishes fragile from robust strategies.
        </p>

        <h3>Essential checklist</h3>
        <ul>
          <li>Source raw tick/quote data and document preprocessing steps</li>
          <li>Use out-of-sample testing & walk-forward splits</li>
          <li>Model realistic transaction costs and slippage</li>
          <li>Run Monte Carlo perturbations on order timing and parameters</li>
        </ul>

        <h3>Common bias examples</h3>
        <ul>
          <li>Look-ahead bias: using future values in signals</li>
          <li>Survivorship bias: excluding delisted or replaced instruments</li>
          <li>Selection bias: only reporting favorable parameter sets</li>
        </ul>

        <h3>Tools & patterns</h3>
        <p>
          We provide example test harnesses (event-driven) and sanity tests such as: deterministic replays, tick-level sanity
          counts, and assertion-driven checks that the backtest matches known fill characteristics.
        </p>

        <h3>Appendix: sample validation report</h3>
        <p>
          A template report you can run after any backtest: key metrics, sensitivity plots, failure-mode hypotheses and a recommended
          go/no-go decision matrix.
        </p>
      </section>
    </PageWrapper>
  );
}

/* ========================================================================== */
/* 4. Risk & Portfolio Management */
export function RiskPortfolioPage() {
  const meta = {
    title: "Risk & Portfolio Management",
    subtitle: "Manage drawdowns, size positions and construct resilient portfolios.",
    category: "Risk",
    level: "Intermediate → Advanced",
  };

  return (
    <PageWrapper meta={meta}>
      <section>
        <img src="/images/services/risk-hero.jpg" alt="Risk Management" className="w-full rounded-lg mb-6 object-cover h-64" />

        <h2>Risk frameworks that scale</h2>
        <p>
          This module treats risk as the primary lever for survival. Learn how to size positions so drawdowns remain manageable,
          how to diversify strategies across regimes and how to create automated risk controls that pause or scale exposure.
        </p>

        <h3>Highlights</h3>
        <ul>
          <li>Position sizing: volatility scaling, fixed fractional, Kelly-lite</li>
          <li>Risk budgeting across correlated strategies</li>
          <li>Drawdown controls & automated stop-lowering</li>
          <li>Stress testing and scenario analysis</li>
        </ul>

        <h3>Practical templates</h3>
        <p>
          Ready-to-use spreadsheets and code snippets to compute expected portfolio drawdown, worst-case loss with correlation
          assumptions, and simple rebalancing rules for multi-strategy allocation.
        </p>

        <h3>Case example</h3>
        <p>
          We show how a two-strategy portfolio (momentum + mean reversion) behaves under a regime switch and the simple controls that
          cut maximum drawdown in half while retaining most expected return.
        </p>
      </section>
    </PageWrapper>
  );
}

/* ========================================================================== */
/* 5. Execution & Infrastructure */
export function ExecutionPage() {
  const meta = {
    title: "Execution & Infrastructure",
    subtitle: "Build execution that is auditable, predictable and cost-aware.",
    category: "Execution",
    level: "Intermediate → Advanced",
  };

  return (
    <PageWrapper meta={meta}>
      <section>
        <img src="/images/services/execution-hero.jpg" alt="Execution" className="w-full rounded-lg mb-6 object-cover h-64" />

        <h2>Where many strategies lose money</h2>
        <p>
          Execution is the bridge between theoretical edge and real P&L. This chapter covers practical implementation details:
          broker selection, API differences, practical routing, and how to reason about market-impact for different order sizes.
        </p>

        <h3>Topics covered</h3>
        <ul>
          <li>Order types, child orders and slicing strategies</li>
          <li>Measuring and modelling market impact</li>
          <li>Broker selection: latency, fills, reliability and costs</li>
          <li>Monitoring, observability and automated alerts</li>
        </ul>

        <h3>Implementation checklist</h3>
        <ol>
          <li>Implement a simulated-execution layer to mirror your live environment</li>
          <li>Record fill metadata and compute realized slippage vs benchmark</li>
          <li>Set automated health checks (stale quotes, failed orders, API errors)</li>
        </ol>

        <h3>Example: VWAP-based child-order slicing</h3>
        <p>
          We provide pseudocode and parameter guidance for VWAP and POV-style algorithms, with a companion section on testing
          these algorithms under different liquidity conditions.
        </p>
      </section>
    </PageWrapper>
  );
}

/* ========================================================================== */
/* 6. Algo Development Lab */
export function DevLabPage() {
  const meta = {
    title: "Algo Development Lab",
    subtitle: "Engineering best practices for reproducible strategy code and safe deploys.",
    category: "Engineering",
    level: "Intermediate → Advanced",
  };

  return (
    <PageWrapper meta={meta}>
      <section>
        <img src="/images/services/devlab-hero.jpg" alt="Dev Lab" className="w-full rounded-lg mb-6 object-cover h-64" />

        <h2>From prototype to production</h2>
        <p>
          The lab shows how to structure a project, write reproducible backtests, add unit tests for signal logic and set up CI that
          runs sanity checks on new commits. We also cover safe deployment patterns like feature flags and canary runs.
        </p>

        <h3>Checklist & templates</h3>
        <ul>
          <li>Project layout templates (data/, src/, tests/, notebooks/)</li>
          <li>Unit test examples for signal functions and data contracts</li>
          <li>CI pipeline example (run backtest smoke tests on PRs)</li>
          <li>Monitoring & alerting templates for deployed strategies</li>
        </ul>

        <h3>Deliverables</h3>
        <ul>
          <li>Starter repo with example strategy and tests</li>
          <li>Deployment checklist for first live run with rollback steps</li>
          <li>Monitoring dashboards and alert thresholds</li>
        </ul>
      </section>
    </PageWrapper>
  );
}

/* ========================================================================== */
/* 7. Trader Mindset & Decision Science */
export function MindsetPage() {
  const meta = {
    title: "Trader Mindset & Decision Science",
    subtitle: "Remove bias, codify decisions and build consistent review habits.",
    category: "Psychology",
    level: "All levels",
  };

  return (
    <PageWrapper meta={meta}>
      <section>
        <img src="/images/services/mindset-hero.jpg" alt="Trader Mindset" className="w-full rounded-lg mb-6 object-cover h-64" />

        <h2>Human factors in algorithmic trading</h2>
        <p>
          Even with algorithms, human decisions — when to enable, when to pause, how to interpret alerts — shape outcomes. This
          module gives concrete frameworks to log decisions, reduce emotional interventions and run effective post-trade reviews.
        </p>

        <h3>Topics</h3>
        <ul>
          <li>Cognitive bias catalogue and mitigation patterns</li>
          <li>Decision checklists and operator workflows</li>
          <li>Post-trade review templates and performance attribution</li>
          <li>Scaling human oversight without wrecking statistical properties</li>
        </ul>

        <h3>Exercise</h3>
        <p>
          Start a 30-day trade-log: record decision rationale before manual overrides, then compare outcomes. The module provides a
          downloadable CSV schema and an automated report template to aggregate results.
        </p>

        <h3>Outcome</h3>
        <p>
          By the end you'll have operational routines and records that let you treat manual interventions as measured experiments
          rather than gut reactions.
        </p>
      </section>
    </PageWrapper>
  );
}

/* ========================================================================== */
/* Helper: export mapping for route use */
export const ServicePagesMap = {
  "foundations": FoundationsPage,
  "strategy-design": StrategyDesignPage,
  "backtesting": BacktestingPage,
  "risk-portfolio": RiskPortfolioPage,
  "execution": ExecutionPage,
  "dev-lab": DevLabPage,
  "trading-mindset": MindsetPage,
};

export default ServicePagesMap;
