"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Scan, 
  Activity, 
  Scale, 
  History, 
  Award, 
  CheckCircle2,
  ArrowRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

const corePillars = [
  {
    id: "identify",
    icon: Scan,
    title: "Identify Waste Categories",
    description: "Detects recyclable materials including plastics, metals, paper, and general waste with high visual accuracy.",
    metric: "Multi-class Classification",
  },
  {
    id: "monitor",
    icon: Activity,
    title: "Monitor Bin Fill Levels",
    description: "Continuously tracks interior container volume so waste management can proactively schedule clean pickups.",
    metric: "Continuous Telemetry",
  },
  {
    id: "measure",
    icon: Scale,
    title: "Measure Deposited Weight",
    description: "Accurately registers the mass of each deposit to provide verifiable physical data for every recycling event.",
    metric: "Gram-level Precision",
  },
  {
    id: "record",
    icon: History,
    title: "Record Recycling Activities",
    description: "Maintains structured activity records of individual and collective deposits for transparency and accountability.",
    metric: "Verifiable Activity Log",
  },
  {
    id: "reward",
    icon: Award,
    title: "Encourage Participation",
    description: "Calculates proportional reward points for verified deposits, transforming daily habits into positive reinforcement.",
    metric: "Incentive Protocol",
  },
];

export function About() {
  const [activePillar, setActivePillar] = useState(corePillars[0]);

  return (
    <section id="about" className="py-24 sm:py-32 bg-white text-[#111111] relative overflow-hidden border-t border-[#E5E7EB] bg-dot-light">
      {/* Background subtle radial glow */}
      <div 
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] green-radial-glow-light blur-3xl pointer-events-none opacity-60" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] text-xs font-mono text-[#16A34A] mb-5 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="font-semibold tracking-wider uppercase">REIMAGINE RECYCLING</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-tight mb-6"
          >
            A Smarter Way to{" "}
            <span className="text-[#16A34A]">Make a Difference.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#64748B] leading-relaxed"
          >
            Traditional recycling can be difficult to monitor and encourage. Our proposed smart recycling
            system brings waste recognition, monitoring, and rewards together to make responsible recycling
            more engaging.
          </motion.p>
        </div>

        {/* Editorial Asymmetrical Layout: Interactive Pillars & Visual Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Interactive Pillar List */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-3">
            {corePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = activePillar.id === pillar.id;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onClick={() => setActivePillar(pillar)}
                  className={`p-4 sm:p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? "bg-white border-[#22C55E] shadow-xl shadow-[#22C55E]/15 scale-[1.01]"
                      : "bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors shadow-sm ${
                        isSelected
                          ? "bg-[#22C55E] text-white"
                          : "bg-white border border-[#E2E8F0] text-[#64748B]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`text-base font-bold ${isSelected ? "text-[#0F172A]" : "text-[#334155]"}`}>
                          {pillar.title}
                        </h3>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8] hidden sm:inline-block">
                          {pillar.metric}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Layered Editorial Visual Stage */}
          <div className="lg:col-span-6 flex items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full h-full min-h-[440px] rounded-3xl bg-[#0F172A] border border-[#1E293B] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl text-white"
            >
              {/* Subtle top indicator */}
              <div className="flex items-center justify-between border-b border-[#334155]/60 pb-4">
                <span className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider">
                  SYSTEM OBJECTIVE ARCHITECTURE
                </span>
                <span className="text-xs font-mono text-[#22C55E] flex items-center gap-1.5 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                  ACTIVE PARADIGM
                </span>
              </div>

              {/* Dynamic Focus Card representing selected pillar */}
              <div className="my-8 py-6 px-6 rounded-2xl bg-[#1E293B] border border-[#334155] relative overflow-hidden shadow-inner">
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#22C55E]/15 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider">
                      Selected Objective
                    </span>
                    <h4 className="text-lg font-bold text-white">{activePillar.title}</h4>
                  </div>
                </div>

                <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
                  {activePillar.description}
                </p>

                {/* Live simulation graphic */}
                <div className="p-4 rounded-xl bg-[#0F172A] border border-[#334155] font-mono text-xs">
                  <div className="flex justify-between text-[#94A3B8] text-[10px] mb-2">
                    <span>TELEMETRY STREAM</span>
                    <span className="text-[#22C55E] font-semibold">STABLE</span>
                  </div>
                  <div className="flex items-center justify-between text-white font-semibold">
                    <span>Focus Dimension:</span>
                    <span className="text-[#22C55E] font-bold">{activePillar.metric}</span>
                  </div>
                </div>
              </div>

              {/* Bottom CTA block */}
              <div className="pt-4 border-t border-[#334155]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-[#94A3B8]">
                  Built to modernize collection and motivate daily civic engagement.
                </p>
                <Link
                  href={ROUTES.howItWorks}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22C55E] hover:text-[#4ade80] transition-colors"
                >
                  <span>See How It Works</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
