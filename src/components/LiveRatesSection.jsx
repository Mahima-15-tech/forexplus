import React, { useEffect, useMemo, useState, useRef } from "react";

/**
 * Themed LiveRatesSection (premium dark theme)
 * - Drop this file in place of the previous LiveRatesSection component.
 * - Uses Tailwind CSS (expects your project to already have Tailwind configured).
 * - Props:
 *    websocketUrl: string | null
 *    pairs: array of pair strings
 */

export default function LiveRatesSection({
  websocketUrl = null,
  pairs = ["EUR/USD", "GBP/USD", "USD/JPY", "BTC/USD", "ETH/USD"],
}) {
  const [connected, setConnected] = useState(false);
  const [useMock, setUseMock] = useState(!websocketUrl);
  const [selectedMarket, setSelectedMarket] = useState("Forex");
  const [rates, setRates] = useState(() => {
    const map = {};
    pairs.forEach((p) => {
      map[p] = {
        pair: p,
        price: (Math.random() * 1.3 + 1).toFixed(5),
        change24: (Math.random() * 2 - 1).toFixed(2),
        history: Array.from({ length: 12 }).map(() => Math.random()),
      };
    });
    return map;
  });

  const wsRef = useRef(null);
  const mockIntervalRef = useRef(null);

  useEffect(() => {
    if (useMock) {
      setConnected(true);
      mockIntervalRef.current = setInterval(() => {
        setRates((prev) => {
          const next = { ...prev };
          Object.keys(next).forEach((k) => {
            const drift = (Math.random() - 0.5) * 0.002;
            const newPrice = Math.max(0.0001, parseFloat(next[k].price) * (1 + drift));
            const change24 = (parseFloat(next[k].change24) + drift * 100).toFixed(2);
            const history = [...next[k].history.slice(-11), Math.random()];
            next[k] = {
              ...next[k],
              price: newPrice.toFixed(5),
              change24,
              history,
            };
          });
          return next;
        });
      }, 1200);

      return () => clearInterval(mockIntervalRef.current);
    }

    if (websocketUrl) {
      try {
        const ws = new WebSocket(websocketUrl);
        wsRef.current = ws;
        ws.onopen = () => setConnected(true);
        ws.onclose = () => setConnected(false);
        ws.onerror = () => setConnected(false);
        ws.onmessage = (evt) => {
          try {
            const msg = JSON.parse(evt.data);
            setRates((prev) => {
              const next = { ...prev };
              if (!next[msg.pair]) {
                next[msg.pair] = {
                  pair: msg.pair,
                  price: parseFloat(msg.price).toFixed(5),
                  change24: (msg.change24 || 0).toFixed(2),
                  history: [Math.random()],
                };
              } else {
                const history = [...next[msg.pair].history.slice(-11), Math.random()];
                next[msg.pair] = {
                  ...next[msg.pair],
                  price: parseFloat(msg.price).toFixed(5),
                  change24: (msg.change24 || 0).toFixed(2),
                  history,
                };
              }
              return next;
            });
          } catch (e) {
            // ignore malformed
          }
        };
        return () => ws.close();
      } catch (e) {
        setConnected(false);
      }
    }
  }, [useMock, websocketUrl]);

  const sortedRates = useMemo(() => Object.values(rates).sort((a, b) => b.price - a.price), [rates]);

  function Sparkline({ values = [], up = true }) {
    const w = 72;
    const h = 28;
    if (!values || values.length === 0) return null;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = Math.max(0.0001, max - min);
    const points = values.map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / span) * h;
      return `${x},${y}`;
    });
    return (
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="inline-block">
        <defs>
          <linearGradient id="gradUp" x1="0" x2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="gradDown" x1="0" x2="1">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke={up ? "url(#gradUp)" : "url(#gradDown)"}
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={points.join(" ")}
          strokeOpacity="0.95"
        />
      </svg>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
      {/* Glass container to match hero's premium look */}
      <div className="relative rounded-2xl overflow-hidden bg-[rgba(15,16,24,0.55)] backdrop-blur-md border border-[#ffffff12] shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 lg:p-8 items-start">
          {/* LEFT: Content & Controls */}
          <aside className="lg:col-span-1 flex flex-col gap-4">
            <div>
              <h3 className="text-2xl font-semibold text-white">Live Market Rates</h3>
              <p className="mt-2 text-sm text-slate-300">
                Real-time ticks for top currency pairs & crypto — auto-updates. Place this under the hero for instant market visibility.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-sm font-medium text-slate-300">Market</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedMarket("Forex")}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition ${
                    selectedMarket === "Forex"
                      ? "bg-linear-to-r from-green-400 to-blue-400 text-black shadow"
                      : "bg-[#0b0b0d] text-slate-300 border border-[#ffffff12]"
                  }`}
                >
                  Forex
                </button>
                <button
                  onClick={() => setSelectedMarket("Crypto")}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition ${
                    selectedMarket === "Crypto"
                      ? "bg-linear-to-r from-green-400 to-blue-400 text-black shadow"
                      : "bg-[#0b0b0d] text-slate-300 border border-[#ffffff12]"
                  }`}
                >
                  Crypto
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="text-sm text-slate-300">Use mock data</label>
              <input
                type="checkbox"
                checked={useMock}
                onChange={(e) => setUseMock(e.target.checked)}
                className="h-4 w-4 accent-green-400"
              />
            </div>

            <div className="mt-2 text-sm text-slate-400">
              <p>
                <strong>Status:</strong>{" "}
                {connected ? (
                  <span className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-[rgba(20,200,130,0.08)] text-green-300 text-xs">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Live
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-[rgba(250,180,40,0.06)] text-amber-300 text-xs">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Disconnected
                  </span>
                )}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tip: pass a WebSocket URL via <code className="bg-[#0b0b0d] px-1 rounded text-slate-300">websocketUrl</code>.
              </p>
            </div>

            <div className="mt-4">
              <a
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-linear-to-r from-green-400 to-blue-400 text-black shadow-lg hover:scale-[1.01] transition-transform"
                href="#"
              >
                Connect exchange
              </a>
            </div>
          </aside>

          {/* RIGHT: Live rates feed (spans 2 columns on large screens) */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-medium text-slate-100">Watchlist</h4>
              <div className="text-sm text-slate-400">Updated every second</div>
            </div>

            <div className="rounded-xl p-3 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] border border-[#ffffff10]">
              {/* Header row */}
              <div className="grid grid-cols-12 gap-3 items-center font-medium text-slate-400 text-sm px-3 py-2 border-b border-[#ffffff06]">
                <div className="col-span-5">Pair</div>
                <div className="col-span-3">Price</div>
                <div className="col-span-2">24h</div>
                <div className="col-span-2 text-right">Trend</div>
              </div>

              <div className="divide-y divide-[#ffffff06]">
                {sortedRates.map((r) => {
                  const up = parseFloat(r.change24) >= 0;
                  return (
                    <div
                      key={r.pair}
                      className="grid grid-cols-12 gap-3 items-center px-3 py-3 hover:shadow-lg hover:bg-[rgba(255,255,255,0.02)] transition-all rounded-md"
                    >
                      <div className="col-span-5 flex flex-col">
                        <div className="text-sm font-semibold text-slate-100">{r.pair}</div>
                        <div className="text-xs text-slate-400">{selectedMarket}</div>
                      </div>

                      <div className="col-span-3">
                        <div className="text-sm font-medium text-slate-100">{r.price}</div>
                      </div>

                      <div className="col-span-2">
                        <div className={`text-sm font-medium ${up ? "text-emerald-400" : "text-rose-400"}`}>
                          {r.change24}%
                        </div>
                      </div>

                      <div className="col-span-2 flex items-center justify-end gap-3">
                        <div className="mr-2">
                          <Sparkline values={r.history} up={up} />
                        </div>
                        <div
                          className={`w-3 h-3 rounded-full shadow-sm ${up ? "bg-emerald-400" : "bg-rose-400"}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {sortedRates.length === 0 && (
                <div className="p-8 text-center text-slate-400">No rates available. Add instruments to your watchlist.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
