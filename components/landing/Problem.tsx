"use client";

import { motion } from "framer-motion";
import { 
  Shuffle, 
  EyeOff, 
  HeartCrack, 
  Truck,
  AlertCircle
} from "lucide-react";

const problems = [
  {
    number: "01",
    icon: Shuffle,
    title: "Contamination & Mixed Sorting",
    headline: "Recyclable materials get mixed with general waste.",
    detail:
      "When clean recyclables are tossed together with non-recyclable refuse, entire batches can be compromised and diverted to landfills rather than being repurposed into the circular supply chain.",
    highlightWord: "mixed",
  },
  {
    number: "02",
    icon: EyeOff,
    title: "Limited Operational Visibility",
    headline: "Traditional bins provide limited visibility into their fill levels.",
    detail:
      "Municipalities and facility operators frequently rely on fixed static schedules instead of real-time container data, leading to either overflowing receptacles or unnecessary pickup trips.",
    highlightWord: "visibility",
  },
  {
    number: "03",
    icon: HeartCrack,
    title: "Incentive Deficit",
    headline: "People may lack motivation to recycle regularly.",
    detail:
      "Without tangible feedback, immediate validation, or personal recognition, daily sustainable habits can feel unrewarding and difficult to sustain over long periods of time.",
    highlightWord: "motivation",
  },
  {
    number: "04",
    icon: Truck,
    title: "Inefficient Logistics",
    headline: "Waste collection can be inefficient without reliable monitoring.",
    detail:
      "Fuel, workforce hours, and fleet resources are depleted on empty or half-filled containers, while overburdened areas remain unserviced when sudden volume spikes occur.",
    highlightWord: "monitoring",
  },
];

export function Problem() {
  return (
    <section id="problem" className="py-24 sm:py-32 bg-[#F8FAFC] text-[#0F172A] relative overflow-hidden border-t border-[#E2E8F0]">
      {/* Background dot pattern */}
      <div className="absolute inset-0 bg-dot-light opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-mono text-[#0F172A] mb-5 shadow-sm"
          >
            <AlertCircle className="w-3.5 h-3.5 text-[#16A34A]" />
            <span className="font-semibold tracking-wider uppercase">THE REALITY WE FACE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-tight mb-6"
          >
            Every Piece of{" "}
            <span className="text-[#16A34A]">Waste Matters.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#64748B] leading-relaxed"
          >
            Modern waste systems encounter structural barriers from initial citizen disposal to ultimate
            urban collection. Addressing these challenges requires bridging the gap with intelligent technology.
          </motion.p>
        </div>

        {/* 4 Staggered Problem Cards with High Contrast Editorial Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {problems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group relative rounded-3xl bg-white hover:bg-white border border-[#E2E8F0] hover:border-[#22C55E] p-8 sm:p-9 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#22C55E]/10"
              >
                {/* Subtle hover corner accent */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-[#F0FDF4] rounded-bl-full pointer-events-none group-hover:bg-[#DCFCE7] transition-colors" />

                <div>
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-4xl sm:text-5xl font-mono font-bold text-[#CBD5E1] group-hover:text-[#16A34A] transition-colors">
                      {item.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#475569] group-hover:bg-[#22C55E] group-hover:text-white group-hover:border-[#22C55E] transition-all shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Category Title */}
                  <div className="text-xs font-mono uppercase tracking-widest text-[#94A3B8] mb-2 font-semibold">
                    {item.title}
                  </div>

                  {/* Primary Headline */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug mb-4">
                    {item.headline}
                  </h3>

                  {/* Supporting Context */}
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                {/* Bottom Status bar */}
                <div className="mt-8 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">CHALLENGE VECTOR</span>
                  <span className="text-[#16A34A] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Solved by Smart System &rarr;
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
