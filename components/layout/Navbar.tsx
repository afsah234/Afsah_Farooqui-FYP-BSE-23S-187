"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Recycle } from "lucide-react";
import { ROUTES } from "@/lib/routes";

const navLinks = [
  { name: "Home", href: ROUTES.home },
  { name: "About", href: ROUTES.about },
  { name: "How It Works", href: ROUTES.howItWorks },
  { name: "Features", href: ROUTES.features },
  { name: "Impact", href: ROUTES.impact },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111111]/90 backdrop-blur-md border-b border-[#262626] py-3 shadow-lg shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href={ROUTES.home}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] rounded-md px-1"
          >
            <div className="w-9 h-9 rounded-lg bg-[#161616] border border-[#262626] group-hover:border-[#22C55E]/60 flex items-center justify-center transition-all duration-300 relative overflow-hidden">
              <Recycle className="w-5 h-5 text-[#22C55E] group-hover:rotate-180 transition-transform duration-700 ease-out" />
              <div className="absolute inset-0 bg-[#22C55E]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-wider text-base sm:text-lg text-white group-hover:text-[#22C55E] transition-colors flex items-center gap-1.5">
                SMART RECYCLE
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              </span>
              <span className="text-[10px] tracking-widest text-[#737373] uppercase font-mono">
                AI &amp; IoT System
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#A3A3A3] hover:text-white transition-colors relative py-1 group focus:outline-none focus-visible:text-white focus-visible:ring-1 focus-visible:ring-[#22C55E] rounded"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#22C55E] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href={ROUTES.dashboard}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#111111] bg-[#22C55E] hover:bg-[#16A34A] transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-[#22C55E]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] focus-visible:ring-[#52ea89]"
            >
              <span>Recycle Studio</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-[#161616] border border-[#262626] text-[#A3A3A3] hover:text-white hover:border-[#22C55E] focus:outline-none focus:ring-2 focus:ring-[#22C55E] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#111111]/98 backdrop-blur-xl border-b border-[#262626] px-4 pt-3 pb-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-base font-medium text-[#A3A3A3] hover:text-white hover:bg-[#1A1A1A] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 border-t border-[#262626]">
                <Link
                  href={ROUTES.dashboard}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#111111] bg-[#22C55E] hover:bg-[#16A34A] transition-all"
                >
                  <span>Recycle Studio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

