// src/components/BlogSection.jsx
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import POSTS from "../data/post"; // updated data

export default function BlogSection({ posts = POSTS }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.join(" ").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [posts, category, query]);

  const featured = filtered[0] || posts[0];
  const grid = filtered.slice(1);

  return (
    <section className="bg-[#0b0b0d] text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Latest <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Insights</span>
            </h2>
            <p className="text-gray-300 mt-2 max-w-xl">
              Short practical reads on algos, price-action and risk — written for traders who build and deploy.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center bg-[#0f1116] border border-white/6 rounded-full px-3 py-2 gap-2 w-full md:w-[420px]">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                aria-label="Search blog posts"
                placeholder="Search posts, tags or topics..."
                className="bg-transparent outline-none text-sm text-gray-200 placeholder:text-gray-500 w-full"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="hidden sm:flex items-center gap-2 bg-[#0f1116] border border-white/6 rounded-full px-2 py-1 ml-3">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                    c === category
                      ? "bg-linear-to-r from-green-400 to-blue-400 text-black shadow"
                      : "text-gray-300 hover:bg-white/5"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* FEATURED */}
          <motion.article
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#0f1116] border border-white/6 shadow-2xl"
          >
            <div className="relative">
              <img src={featured.hero} alt={featured.title} className="w-full h-[420px] object-cover brightness-90" />
              <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60 pointer-events-none" />
            </div>

            <div className="p-8 md:p-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="text-sm text-gray-400">{featured.date}</div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-300 px-2 py-1 rounded-full bg-white/5">{featured.category}</span>
                  <span className="text-xs text-gray-400">{featured.readTime}</span>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-3">{featured.title}</h3>
              <p className="text-gray-300 mb-6 max-w-2xl">{featured.excerpt}</p>

              <div className="flex items-center gap-4">
                <a href={`/blog/${featured.slug}`} className="inline-flex items-center gap-3 bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-5 py-3 rounded-lg shadow hover:scale-[1.02] transition">
                  Read article
                </a>

                <div className="ml-auto hidden md:flex items-center gap-2 text-sm text-gray-400">
                  {featured.tags.slice(0, 3).map((t) => (
                    <span key={t} className="px-2 py-1 rounded-full bg-white/5">#{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* GRID */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {grid.length === 0 && (
                <div className="col-span-full p-6 bg-[#0f1116] border border-white/6 rounded-2xl text-gray-400">
                  No posts match your filters.
                </div>
              )}

              {grid.map((p) => (
                <motion.article
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-2xl overflow-hidden bg-[#0f1116] border border-white/6 shadow hover:-translate-y-1 transform transition"
                >
                  <div className="relative h-36">
                    <img src={p.hero} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60" />
                    <div className="absolute left-3 top-3 px-2 py-1 rounded-md bg-white/5 text-xs text-gray-200">{p.category}</div>
                  </div>

                  <div className="p-4">
                    <h4 className="text-lg font-semibold mb-1">{p.title}</h4>
                    <p className="text-sm text-gray-300 mb-3 line-clamp-2">{p.excerpt}</p>

                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <span className="inline-block bg-white/5 px-2 py-1 rounded-full text-xs">{p.readTime}</span>
                        <span className="text-xs">{p.date}</span>
                      </div>

                      <a href={`/blog/${p.slug}`} className="text-sky-400 text-sm underline">Read</a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <button onClick={() => window.location.href = '/blogs'} className="px-4 py-2 rounded-full bg-white/6 text-sm text-gray-200 hover:bg-white/8 transition">
                See more posts
              </button>
            </div>
          </div>
        </div>

        {/* bottom tags quick filter (mobile friendly) */}
        <div className="mt-8 flex flex-wrap gap-3">
          {Array.from(new Set(posts.flatMap((p) => p.tags))).slice(0, 12).map((t) => (
            <button
              key={t}
              onClick={() => setQuery(t)}
              className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-300 hover:bg-white/8"
            >
              #{t}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
