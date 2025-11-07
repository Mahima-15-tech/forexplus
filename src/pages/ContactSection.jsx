// src/components/ContactSection.jsx
import React, { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | "sending" | "success" | "error"

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.email.trim()) {
      e.email = "Please enter your email";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      e.email = "Please enter a valid email";
    }
    if (form.phone && !/^[0-9\-\+\s]{7,20}$/.test(form.phone))
      e.phone = "Please enter a valid phone number";
    if (!form.message.trim()) e.message = "Please write a message";
    return e;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const eObj = validate();
    setErrors(eObj);
    if (Object.keys(eObj).length) return;

    // Fake send: replace this with your fetch/api call
    try {
      setStatus("sending");
      await new Promise((r) => setTimeout(r, 800));
      // example: await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) })
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setErrors({});
      setTimeout(() => setStatus(null), 3000);
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus(null), 3000);
    }
  }

  return (
    <section className="relative bg-[#0b0b0d] text-white py-20 overflow-hidden">
      {/* Decorative blob (SVG) */}
      <svg
        className="absolute right-[-10%] top-[-10%] w-[60vh] opacity-70 pointer-events-none"
        viewBox="0 0 800 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0" stopColor="#22c55e" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
          <filter id="f1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="50" result="blur" />
            <feColorMatrix in="blur" type="matrix"
              values="0 0 0 0 0.12  0 0 0 0 0.6  0 0 0 0 0.45  0 0 0 0.6 0" />
          </filter>
        </defs>
        <g filter="url(#f1)">
          <path
            d="M600 50C690 130 740 230 710 320C680 410 560 470 450 520C340 570 220 520 140 460C60 400 20 300 60 210C100 120 240 60 360 40C480 20 520 20 600 50Z"
            fill="url(#g1)"
            opacity="0.95"
          />
        </g>
      </svg>

      <div className="max-w-6xl mx-auto px-6 lg:px-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Left: heading */}
          <div className="md:col-span-5">
            <span className="inline-block bg-[#0f1116] text-green-400 px-3 py-1 rounded-full text-xs font-medium mb-4">
              Get in touch
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Start a conversation —{" "}
              <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                let's work together
              </span>
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Have a question about courses, algos or enterprise licensing?
              Drop your details — we’ll respond within one business day.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-5 py-3 rounded-lg shadow hover:scale-[1.02] transition"
              >
                Contact Sales
              </a>
              <a className="text-sm text-gray-400 underline" href="/faq">
                Visit FAQ
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            <form
              className="bg-[#0f1116] border border-white/6 rounded-2xl p-6 md:p-8 shadow-lg"
              onSubmit={onSubmit}
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-300">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`mt-2 w-full rounded-lg bg-[#0b0b0d] border px-3 py-2 outline-none ${
                      errors.name ? "border-rose-500" : "border-white/6"
                    }`}
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    required
                  />
                  {errors.name && (
                    <div id="err-name" className="text-rose-400 text-xs mt-1">
                      {errors.name}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-300">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`mt-2 w-full rounded-lg bg-[#0b0b0d] border px-3 py-2 outline-none ${
                      errors.email ? "border-rose-500" : "border-white/6"
                    }`}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    required
                  />
                  {errors.email && (
                    <div id="err-email" className="text-rose-400 text-xs mt-1">
                      {errors.email}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-300">Phone (optional)</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={`mt-2 w-full rounded-lg bg-[#0b0b0d] border px-3 py-2 outline-none ${
                      errors.phone ? "border-rose-500" : "border-white/6"
                    }`}
                    placeholder="+91 91234 56789"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                  />
                  {errors.phone && (
                    <div id="err-phone" className="text-rose-400 text-xs mt-1">
                      {errors.phone}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-300">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="mt-2 w-full rounded-lg bg-[#0b0b0d] border border-white/6 px-3 py-2 outline-none"
                    placeholder="What is this about?"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-sm text-gray-300">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`mt-2 w-full rounded-lg bg-[#0b0b0d] border px-3 py-3 outline-none ${
                    errors.message ? "border-rose-500" : "border-white/6"
                  }`}
                  placeholder="Tell us more (what you need, timeline, budget...)"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "err-message" : undefined}
                  required
                />
                {errors.message && (
                  <div id="err-message" className="text-rose-400 text-xs mt-1">
                    {errors.message}
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center gap-3 bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold px-5 py-2 rounded-lg shadow hover:scale-[1.01] transition disabled:opacity-60"
                    aria-live="polite"
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </button>

                  <div className="text-sm text-gray-400">
                    {status === "success" && <span className="text-green-400">Message sent ✓</span>}
                    {status === "error" && <span className="text-rose-400">Send failed. Try again.</span>}
                  </div>
                </div>

                <div className="text-xs text-gray-500">
                  By contacting you agree to our <a href="/privacy" className="underline">privacy policy</a>.
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
