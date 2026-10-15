"use client";

import Link from "next/link";
import { Recycle, ArrowUp, Globe, Shield, Sparkles } from "lucide-react";
import { ROUTES } from "@/lib/routes";

const footerLinks = [
  { name: "Home", href: ROUTES.home },
  { name: "About", href: ROUTES.about },
  { name: "How It Works", href: ROUTES.howItWorks },
  { name: "Features", href: ROUTES.features },
  { name: "Impact", href: ROUTES.impact },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#1C1C1C] text-[#A3A3A3] pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#1A1A1A]">
          {/* Brand Info (Cols 6) */}
          <div className="md:col-span-6 space-y-4">
            <Link
              href={ROUTES.home}
              className="flex items-center gap-2.5 group inline-flex"
            >
              <div className="w-8 h-8 rounded-lg bg-[#161616] border border-[#262626] group-hover:border-[#22C55E]/60 flex items-center justify-center transition-colors">
                <Recycle className="w-4 h-4 text-[#22C55E]" />
              </div>
              <span className="font-bold tracking-wider text-lg text-white group-hover:text-[#22C55E] transition-colors">
                SMART RECYCLE
              </span>
            </Link>

            <p className="text-sm text-[#737373] max-w-sm leading-relaxed">
              An intelligent environmental platform integrating AI computer
              vision, IoT telemetry, and automated incentives to elevate
              recycling into a modern, transparent habit.
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs text-[#525252] font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                System Active
              </span>
              <span>•</span>
              <span>Next-Gen Circular Tech</span>
            </div>
          </div>

          {/* Navigation Links (Cols 4) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">
              Navigation
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#888888] hover:text-[#22C55E] transition-colors inline-block py-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Actions (Cols 2) */}
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-white mb-3">
                Platform
              </h4>
              <Link
                href={ROUTES.dashboard}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22C55E] hover:text-[#16A34A] transition-colors"
              >
                <span>Recycle Studio</span>
                <span>&rarr;</span>
              </Link>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-8 md:mt-0 inline-flex items-center gap-2 text-xs font-mono text-[#737373] hover:text-white transition-colors group self-start"
              aria-label="Back to top of page"
            >
              <span>BACK TO TOP</span>
              <div className="w-7 h-7 rounded-lg bg-[#161616] border border-[#262626] group-hover:border-[#22C55E] flex items-center justify-center transition-colors">
                <ArrowUp className="w-3.5 h-3.5 text-[#22C55E] group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#525252] font-mono gap-4">
          <div>
            &copy; {new Date().getFullYear()} SMART RECYCLE. All rights
            reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Environmental Innovation Initiative</span>
            <span>•</span>
            <span className="text-[#22C55E]">Zero Waste Ambition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
