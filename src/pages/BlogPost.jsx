// src/pages/BlogPost.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import POSTS from "../data/post";

export default function BlogPost() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-center p-8 bg-[#0b0b0d]">
        <div>
          <h2 className="text-2xl font-bold text-white">Post not found</h2>
          <p className="text-gray-400 mt-2">
            We couldn't find that article.{" "}
            <Link to="/blogs" className="text-green-300 underline">
              Back to posts
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0b0b0d] min-h-screen py-12">
      <article className="max-w-3xl mx-auto p-6 sm:p-8 bg-transparent text-slate-100">
        {/* Hero */}
        <div className="overflow-hidden rounded-xl shadow-lg border border-white/6">
          <img
            src={post.hero}
            alt={post.title}
            className="w-full h-[420px] object-cover"
          />
          <div className="absolute inset-0  pointer-events-none" />
        </div>

        {/* Meta */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-3">
            <span className="inline-block text-xs text-gray-300 px-3 py-1 rounded-full bg-[#0f1116] border border-white/6">
              {post.date}
            </span>
            <span className="inline-block text-xs px-3 py-1 rounded-full bg-linear-to-r from-green-400/10 to-blue-400/10 text-green-300 border border-green-800/20">
              {post.category}
            </span>
            <span className="inline-block text-xs text-gray-400 px-3 py-1 rounded-full bg-[#0f1116] border border-white/6">
              {post.readTime}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {post.tags.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-300"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Title + excerpt */}
        <header className="mt-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            {post.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              {post.title.split(" ").slice(-1)}
            </span>
          </h1>

          <p className="mt-4 text-gray-300 text-base sm:text-lg max-w-2xl">
            {post.excerpt}
          </p>
        </header>

        {/* Content */}
        <div className="prose prose-invert max-w-none text-gray-200 mt-8 space-y-6 leading-relaxed">
          {post.content.map((block, i) => (
            <p key={i} className="text-base sm:text-lg">
              {block}
            </p>
          ))}

          {/* optional: show tags again as CTA chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {post.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full bg-linear-to-r from-green-400/10 to-blue-400/8 text-green-200 text-sm"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm text-green-300 underline"
          >
            ← Back to posts
          </Link>

          <a
            href="/contact"
            className="ml-auto inline-flex items-center justify-center px-5 py-3 rounded-full bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold shadow hover:scale-[1.02] transition"
          >
            Get help
          </a>
        </div>
      </article>
    </div>
  );
}
