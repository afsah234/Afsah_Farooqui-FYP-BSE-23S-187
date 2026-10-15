"use client";

import { motion } from "framer-motion";
import { 
  Scan, 
  BarChart3, 
  Scale, 
  Award, 
  Clock, 
  Cpu, 
  Sparkles,
  ArrowRight
} from "lucide-react";

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-white text-[#0F172A] relative overflow-hidden border-t border-[#E2E8F0] bg-dot-light">
      {/* Subtle radial green glow */}
      <div 
        className="absolute bottom-10 right-1/4 w-[500px] h-[500px] green-radial-glow-light blur-3xl pointer-events-none opacity-50" 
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
            <Sparkles className="w-3.5 h-3.5 text-[#22C55E]" />
            <span className="font-semibold tracking-wider uppercase">INTELLIGENT SYSTEM CAPABILITIES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-tight mb-6"
          >
            Smart Features. <span className="text-[#16A34A]">Real Purpose.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#64748B] leading-relaxed"
          >
            Engineered to streamline the complete lifecycle of recycling — from optical recognition
            at deposit to administrative telemetry and citizen incentives.
          </motion.p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          
          {/* Bento Card 1: Smart Waste Recognition (Span 7) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-7 sm:p-9 flex flex-col justify-between hover:border-[#22C55E] transition-all duration-300 group relative overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#22C55E]/10"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#16A34A] group-hover:bg-[#22C55E] group-hover:text-white transition-colors shadow-sm">
                  <Scan className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] font-semibold">
                  AI Vision
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#0F172A] mb-3">
                Smart Waste Recognition
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed max-w-lg mb-8">
                Identify waste categories such as plastic, metal, paper, and general waste
                through high-speed optical classification at the moment of deposit.
              </p>
            </div>

            {/* Visual element: Classification category tags */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-[#E2E8F0]">
              {[
                { label: "Plastics", detail: "PET / HDPE" },
                { label: "Metals", detail: "Aluminum / Steel" },
                { label: "Paper", detail: "Cardboard / Pulp" },
                { label: "General", detail: "Non-recyclables" },
              ].map((cat) => (
                <div
                  key={cat.label}
                  className="p-3 rounded-xl bg-white border border-[#E2E8F0] text-center shadow-xs"
                >
                  <div className="text-xs font-bold text-[#0F172A]">{cat.label}</div>
                  <div className="text-[10px] text-[#64748B] font-mono mt-0.5">{cat.detail}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bento Card 2: Real-Time Bin Monitoring (Span 5) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-5 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-7 sm:p-9 flex flex-col justify-between hover:border-[#22C55E] transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-[#22C55E]/10"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#16A34A] group-hover:bg-[#22C55E] group-hover:text-white transition-colors shadow-sm">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] font-semibold">
                  IoT Telemetry
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#0F172A] mb-3">
                Real-Time Bin Monitoring
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed mb-8">
                Help monitor the fill level of smart recycling bins with ultrasonic distance sensors,
                preventing overflow and informing municipal logistics.
              </p>
            </div>

            {/* Visual element: Telemetry Capacity Gauge */}
            <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#64748B] font-mono font-medium">Capacity Depth</span>
                <span className="text-[#16A34A] font-bold font-mono">42% Optimal</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                <div className="w-2/5 h-full bg-[#22C55E] rounded-full" />
              </div>
              <div className="flex justify-between text-[10px] text-[#94A3B8] font-mono mt-2">
                <span>0% Empty</span>
                <span>Threshold: 85%</span>
                <span>100% Full</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 3: Weight Measurement (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-7 sm:p-9 flex flex-col justify-between hover:border-[#22C55E] transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-[#22C55E]/10"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#16A34A] group-hover:bg-[#22C55E] group-hover:text-white transition-colors mb-6 shadow-sm">
                <Scale className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                Weight Measurement
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed mb-6">
                Record the weight of deposited waste accurately using industrial-grade load sensors,
                validating legitimate recyclables against volumetric abuse.
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono text-[#64748B]">
              <span>Hardware Scale</span>
              <span className="text-[#0F172A] font-bold">Tared &amp; Calibrated</span>
            </div>
          </motion.div>

          {/* Bento Card 4: Recycling Rewards (Span 4) — High-Contrast Dark & Green Accent Card! */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-4 rounded-3xl bg-[#0F172A] text-white border border-[#22C55E]/40 p-7 sm:p-9 flex flex-col justify-between hover:border-[#22C55E] transition-all duration-300 group shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#22C55E]/15 rounded-bl-full pointer-events-none" />

            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#22C55E] text-[#111111] flex items-center justify-center font-bold mb-6 shadow-lg shadow-[#22C55E]/30">
                <Award className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                Recycling Rewards
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
                Encourage eligible recycling activity through reward points, creating a tangible
                incentive structure that celebrates continuous environmental stewardship.
              </p>
            </div>

            <div className="pt-4 border-t border-[#334155] flex items-center justify-between text-xs font-mono">
              <span className="text-[#94A3B8]">Incentive Protocol</span>
              <span className="text-[#22C55E] font-bold">Dynamic Allocation</span>
            </div>
          </motion.div>

          {/* Bento Card 5: Activity History (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-7 sm:p-9 flex flex-col justify-between hover:border-[#22C55E] transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-[#22C55E]/10"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#16A34A] group-hover:bg-[#22C55E] group-hover:text-white transition-colors mb-6 shadow-sm">
                <Clock className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                Activity History
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed mb-6">
                Allow future users to review their recycling history and earned points, giving citizens
                verifiable personal records of their sustainability journey.
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono text-[#64748B]">
              <span>Session Log</span>
              <span className="text-[#0F172A] font-bold">User Indexed</span>
            </div>
          </motion.div>

          {/* Bento Card 6: Smart Analytics (Span 12 - Full Width Horizon) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="md:col-span-12 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:border-[#22C55E] transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-[#22C55E]/10"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#16A34A] shadow-sm">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] font-semibold">
                  Administrative Intelligence
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#0F172A] mb-2">
                Smart Analytics &amp; Administrative Oversight
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Help administrators understand bin status, regional recycling activity, fill velocity,
                and collection logistics through clean summarized data visualizations.
              </p>
            </div>

            {/* Architectural overview badges */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-3 rounded-2xl bg-white border border-[#E2E8F0] text-xs font-mono shadow-xs">
                <div className="text-[#94A3B8] text-[10px] font-semibold">MONITORING FOCUS</div>
                <div className="text-[#0F172A] font-bold mt-0.5">Bin Health &amp; Level</div>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white border border-[#E2E8F0] text-xs font-mono shadow-xs">
                <div className="text-[#94A3B8] text-[10px] font-semibold">ROUTE OPTIMIZATION</div>
                <div className="text-[#0F172A] font-bold mt-0.5">Dynamic Dispatch</div>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white border border-[#E2E8F0] text-xs font-mono shadow-xs">
                <div className="text-[#94A3B8] text-[10px] font-semibold">AUDITABILITY</div>
                <div className="text-[#16A34A] font-bold mt-0.5">End-to-End Verified</div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
