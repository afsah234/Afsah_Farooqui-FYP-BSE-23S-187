"use client";

import { motion } from "framer-motion";
import { 
  Leaf, 
  Globe2, 
  Sparkles, 
  Compass, 
  HeartHandshake,
  CheckCircle2
} from "lucide-react";

export function Impact() {
  return (
    <section id="impact" className="py-24 sm:py-32 bg-white relative overflow-hidden border-t border-[#E2E8F0] bg-dot-light">
      {/* Background radial glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] green-radial-glow-light blur-3xl pointer-events-none opacity-50"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Full-width editorial impact card with deep green environmental atmosphere */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0B1710] via-[#08120C] to-[#050B07] border border-[#22C55E]/40 p-8 sm:p-14 lg:p-20 overflow-hidden shadow-2xl text-white">
          
          {/* Subtle decorative background watermarks */}
          <div className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-[#22C55E]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-96 h-96 bg-[#22C55E]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
            
            {/* Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#132B1B] border border-[#22C55E]/50 text-xs font-mono text-[#22C55E] mb-8 shadow-sm"
            >
              <Leaf className="w-3.5 h-3.5" />
              <span className="font-semibold tracking-wider uppercase">THE VISION FOR TOMORROW</span>
            </motion.div>

            {/* Impact Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] mb-8"
            >
              A Cleaner Tomorrow{" "}
              <span className="text-[#22C55E] underline decoration-[#22C55E]/40 underline-offset-8">
                Starts Today.
              </span>
            </motion.h2>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-[#CBD5E1] leading-relaxed max-w-2xl mb-12"
            >
              Small recycling actions can contribute to meaningful change. By encouraging responsible waste
              disposal and improving waste monitoring, smarter recycling can help communities move
              towards a more sustainable future.
            </motion.p>

            {/* Principles of Proposed Solution */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left"
            >
              <div className="p-6 rounded-2xl bg-[#101F15]/90 border border-[#22C55E]/30 backdrop-blur-sm shadow-md">
                <div className="w-10 h-10 rounded-xl bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center mb-4">
                  <Globe2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">Civic Participation</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Transforming passive waste discarding into an active, celebrated habit supported by immediate feedback.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#101F15]/90 border border-[#22C55E]/30 backdrop-blur-sm shadow-md">
                <div className="w-10 h-10 rounded-xl bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">Data-Informed Logistics</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Enabling municipal fleets and facility managers to dispatch collection only when bins genuinely require servicing.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#101F15]/90 border border-[#22C55E]/30 backdrop-blur-sm shadow-md">
                <div className="w-10 h-10 rounded-xl bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center mb-4">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">Circular Responsibility</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Protecting material purity at source to support scalable, authentic recycling streams into the wider economy.
                </p>
              </div>
            </motion.div>

            {/* Proposed Initiative Notice */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 text-center text-xs text-[#94A3B8] font-mono flex items-center gap-2"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>Proposed environmental technology initiative for smarter circular communities.</span>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
