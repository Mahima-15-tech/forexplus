// src/components/Navbar.jsx
import React, { useState } from "react";
import { Menu, X, ChevronDown, Home, Info, BarChart2, FileText, Layers, Mail, Cpu } from "lucide-react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [isLangOpen, setIsLangOpen] = useState(false); // mobile lang toggle (simple)
  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-green-500 font-medium px-4 py-2  rounded-full"
      : "text-white/90 hover:text-green-500 px-4 py-2 text-lg transition";

  return (
    <nav className="bg-[#0B0C10] sticky top-0 z-50 text-white shadow-md">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* LEFT: Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <img
                src="/images/logo.png"
                alt="logo"
                className="w-42 h-auto object-contain"
              />
            </a>
          </div>

          {/* RIGHT: stacked column (top actions, bottom nav) - unchanged for desktop */}
          <div className="flex flex-col items-end space-y-1 w-auto">
            {/* Top row: language, whatsapp, register/login (small) */}
            <div className="flex items-center gap-6">
              {/* WhatsApp (hidden on very small screens) */}
              <a
                href="https://wa.me/+919243661125"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex"
                aria-label="WhatsApp"
              >
                <FontAwesomeIcon icon={faWhatsapp} size="lg" className="text-green-500" />
              </a>

              {/* Register / Login (visible on md+) */}
              <div className="hidden md:flex  items-center gap-6">
                <a
                  href="/register"
                  className="inline-flex items-center justify-center bg-[#0ea5ff] hover:bg-[#08a0e6] text-white font-semibold px-3 py-1 rounded-md shadow-sm transition text-md"
                >
                  Register
                </a>
                <a
                  href="/login"
                  className="inline-flex items-center justify-center border border-[#0ea5ff] text-[#0ea5ff] px-3 py-1 rounded-md hover:bg-white/5 transition text-md"
                >
                  Login
                </a>
              </div>

              {/* Mobile menu button (show on small screens) */}
              <div className="sm:hidden ml-1">
                <button
                  onClick={() => setIsOpen((s) => !s)}
                  aria-label="Toggle menu"
                  aria-expanded={isOpen}
                  className="p-2 rounded hover:bg-white/5"
                >
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* Bottom row: links (desktop) - unchanged */}
            <div className="hidden md:flex items-center space-x-0 lg:space-x-2 mt-1 ">
              <NavLink to="/" className={linkClasses}>Home</NavLink>
              <NavLink to="/About" className={linkClasses}>About</NavLink>
              <NavLink to="/Algo" className={linkClasses}>Algo</NavLink>
              {/* <NavLink to="/trading" className={linkClasses}>Trading</NavLink> */}
              <NavLink to="/Blogs" className={linkClasses}>Blog</NavLink>
              <NavLink to="/services" className={linkClasses}>Services</NavLink>
              <NavLink to="/contact" className={linkClasses}>Contact</NavLink>
              
            </div>
          </div>
        </div>

        {/* ---------- PREMIUM MOBILE PANEL (REPLACED) ---------- */}
        {/* only visible on small screens; desktop unchanged */}
        <div
          className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${
            isOpen ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"
          }`}
          aria-hidden={!isOpen}
        >
          {/* dim backdrop */}
          <button
            aria-label="Close mobile menu"
            onClick={() => setIsOpen(false)}
            className={`absolute inset-0 bg-black/50 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
          />

          {/* centered panel */}
          <div className={`absolute left-4 right-4 top- rounded-2xl overflow-hidden transform transition-all ${isOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-98 opacity-0"}`} role="dialog" aria-modal="true">
            <div className="bg-[#0f1216] border border-white/6 shadow-2xl rounded-2xl">
              {/* header */}
              <div className="flex items-center justify-between px-4 py-3">
                <a href="/" className="flex items-center gap-3">
                  <img src="/images/logo.png" alt="logo" className="w-28 object-contain" />
                </a>

                <div className="flex items-center gap-2">
                  <a href="https://wa.me/+919243661125" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/3 hover:bg-white/5">
                    <FontAwesomeIcon icon={faWhatsapp} className="text-green-400 w-4 h-4" />
                  </a>
                  <button onClick={() => setIsOpen(false)} aria-label="Close menu" className="p-2 rounded-md bg-white/3 hover:bg-white/5">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* quick actions */}
              <div className="px-4 pb-4">
                <div className="flex gap-3">
                  <a href="/register" className="flex-1 text-center px-4 py-3 rounded-full bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold shadow">Register</a>
                  <a href="/login" className="flex-1 text-center px-4 py-3 rounded-full border border-white/8 text-white/90">Login</a>
                </div>
              </div>

              <div className="border-t border-white/6" />

              {/* nav list */}
              <nav className="px-2 py-3 space-y-1">
                <MobileRow to="/" label="Home" icon={<Home className="w-5 h-5 text-green-300" />} onClick={() => setIsOpen(false)} />
                <MobileRow to="/About" label="About" icon={<Info className="w-5 h-5 text-green-300" />} onClick={() => setIsOpen(false)} />
                {/* <MobileRow to="/trading" label="Trading" icon={<BarChart2 className="w-5 h-5 text-green-300" />} onClick={() => setIsOpen(false)} /> */}
                <MobileRow to="/blogs" label="Blog" icon={<FileText className="w-5 h-5 text-green-300" />} onClick={() => setIsOpen(false)} />
                <MobileRow to="/services" label="Services" icon={<Layers className="w-5 h-5 text-green-300" />} onClick={() => setIsOpen(false)} />
                <MobileRow to="/algo" label="Algo" icon={<Cpu className="w-5 h-5 text-green-300" />} onClick={() => setIsOpen(false)} />
                <MobileRow to="/contact" label="Contact" icon={<Mail className="w-5 h-5 text-green-300" />} onClick={() => setIsOpen(false)} />

                {/* More group */}
               
              </nav>

              {/* footer */}
              <div className="px-4 py-4 border-t border-white/6 flex items-center justify-between text-sm text-gray-400">
                

                <div className="text-xs">© {new Date().getFullYear()} FOREXPLUS</div>
              </div>
            </div>
          </div>
        </div>
        {/* ---------- END MOBILE PANEL ---------- */}
      </div>
    </nav>
  );
};

export default Navbar;

/* ---------- helper MobileRow component ---------- */
function MobileRow({ to, label, icon, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? "bg-linear-to-r from-green-400 to-blue-400 text-black font-semibold" : "hover:bg-white/3 text-white/90"}`
      }
    >
      <span className="w-6 h-6 flex items-center justify-center">{icon}</span>
      <span className="flex-1">{label}</span>
    </NavLink>
  );
}
