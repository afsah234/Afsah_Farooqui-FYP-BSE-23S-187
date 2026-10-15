"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { ROUTES } from "@/lib/routes";

export function FinalCTA() {
  return (
    <section className="py-28 sm:py-36 bg-[#F8FAFC] text-[#0F172A] relative overflow-hidden border-t border-[#E2E8F0] bg-grid-light">
      {/* Background ambient light */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] green-radial-glow-light blur-3xl pointer-events-none opacity-50" 
        aria-hidden="true" 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Subtle pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-mono text-[#16A34A] mb-8 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#22C55E]" />
          <span className="font-semibold tracking-wider uppercase">JOIN THE CIRCULAR MOVEMENT</span>
        </motion.div>

        {/* Oversized Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0F172A] leading-tight mb-8"
        >
          Ready to Make{" "}
          <span className="text-[#16A34A] block sm:inline">
            Recycling Smarter?
          </span>
        </motion.h2>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-xl text-[#64748B] max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Discover a new approach to recycling and take a step towards a greener future.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Link
            href={ROUTES.howItWorks}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#22C55E] hover:bg-[#F1F5F9] transition-all duration-200 group shadow-sm"
          >
            <span>Explore the System</span>
            <ArrowRight className="w-4 h-4 text-[#16A34A] group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href={ROUTES.dashboard}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-[#111111] bg-[#22C55E] hover:bg-[#16A34A] transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-[#22C55E]/20"
          >
            <span>Recycle Studio</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
