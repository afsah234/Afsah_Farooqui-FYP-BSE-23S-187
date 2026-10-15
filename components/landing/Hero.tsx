"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Cpu, 
  Scale, 
  Coins, 
  ChevronDown,
  ShieldCheck,
  Radio
} from "lucide-react";
import { ROUTES } from "@/lib/routes";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-[#0A0A0A] bg-grid-pattern">
      {/* Ambient background green glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[450px] sm:h-[600px] green-radial-glow blur-3xl pointer-events-none opacity-40"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Project Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#161616] border border-[#262626] text-xs font-mono text-[#A3A3A3] mb-6 shadow-sm hover:border-[#22C55E]/40 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-white font-medium">NEXT-GEN RECYCLING ECOSYSTEM</span>
              <span className="text-[#525252]">|</span>
              <span className="text-[#22C55E]">AI + IoT</span>
            </motion.div>

            {/* Main Heading with Staggered reveal */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6"
            >
              Give Your <span className="text-[#22C55E] relative inline-block">
                Waste
                <motion.span 
                  className="absolute left-0 -bottom-1 w-full h-[3px] bg-[#22C55E]/60 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                />
              </span> a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#22C55E]">
                Second Life.
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              className="text-base sm:text-xl text-[#A3A3A3] max-w-2xl leading-relaxed mb-9"
            >
              Discover a smarter way to recycle. Identify waste, track recycling activity,
              and earn rewards for making more sustainable choices.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <Link
                href={ROUTES.howItWorks}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#161616] border border-[#262626] hover:border-[#22C55E] hover:bg-[#1E1E1E] transition-all duration-200 group shadow-lg"
              >
                <span>Explore How It Works</span>
                <ArrowRight className="w-4 h-4 text-[#22C55E] group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href={ROUTES.dashboard}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-[#111111] bg-[#22C55E] hover:bg-[#16A34A] transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#22C55E]/20"
              >
                <span>Recycle Studio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Feature Highlights Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 pt-8 border-t border-[#1C1C1C] flex flex-wrap gap-6 sm:gap-8 items-center text-xs text-[#737373]"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
                <span className="text-[#D4D4D4]">Automated Sorting</span>
              </div>
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#22C55E]" />
                <span className="text-[#D4D4D4]">Live Telemetry</span>
              </div>
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-[#22C55E]" />
                <span className="text-[#D4D4D4]">Incentive Protocol</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Smart Bin Visual Render Composition */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-[420px]"
            >
              {/* Outer decorative glow container */}
              <div className="absolute -inset-4 bg-gradient-to-b from-[#22C55E]/20 to-transparent rounded-3xl blur-2xl opacity-50" />

              {/* The Futuristic Smart Bin Console Unit */}
              <div className="relative rounded-3xl bg-[#111111] border border-[#262626] p-6 shadow-2xl overflow-hidden group hover:border-[#22C55E]/50 transition-all duration-500">
                
                {/* Header of Device Unit */}
                <div className="flex items-center justify-between border-b border-[#222222] pb-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-[#22C55E] animate-ping opacity-75" />
                    <span className="text-xs font-mono tracking-wider text-white font-semibold uppercase">
                      Smart Bin Node 01
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1A1A1A] text-[#22C55E] border border-[#22C55E]/20">
                    ONLINE • ESP32
                  </span>
                </div>

                {/* Central Optical AI Viewport Mockup */}
                <div className="relative rounded-2xl bg-[#0A0A0A] border border-[#262626] p-4 mb-5 overflow-hidden">
                  <div className="aspect-[4/3] rounded-xl bg-gradient-to-b from-[#141414] to-[#0D0D0D] relative flex items-center justify-center border border-[#1F1F1F]">
                    
                    {/* Visual target reticle for AI camera */}
                    <div className="absolute inset-4 border border-dashed border-[#22C55E]/40 rounded-lg flex items-center justify-center">
                      <div className="w-8 h-8 border-t-2 border-l-2 border-[#22C55E] absolute -top-1 -left-1" />
                      <div className="w-8 h-8 border-t-2 border-r-2 border-[#22C55E] absolute -top-1 -right-1" />
                      <div className="w-8 h-8 border-b-2 border-l-2 border-[#22C55E] absolute -bottom-1 -left-1" />
                      <div className="w-8 h-8 border-b-2 border-r-2 border-[#22C55E] absolute -bottom-1 -right-1" />
                    </div>

                    {/* AI Classified Object Graphic */}
                    <div className="relative flex flex-col items-center">
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="w-20 h-28 rounded-xl bg-gradient-to-tr from-[#1E1E1E] to-[#2B2B2B] border border-[#333333] shadow-xl flex flex-col items-center justify-center p-2 relative"
                      >
                        <div className="w-8 h-3 rounded bg-[#333333] mb-2" />
                        <span className="text-[9px] font-mono text-[#22C55E] font-bold">ALUMINUM</span>
                        <span className="text-[8px] font-mono text-[#737373]">BEVERAGE CAN</span>
                        <div className="mt-2 w-full h-1 bg-[#22C55E]/30 rounded-full overflow-hidden">
                          <div className="w-4/5 h-full bg-[#22C55E]" />
                        </div>
                      </motion.div>

                      {/* AI Bounding Confidence Badge */}
                      <div className="absolute -bottom-3 bg-[#111111]/95 border border-[#22C55E] px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                        <Sparkles className="w-3 h-3 text-[#22C55E]" />
                        <span className="text-[10px] font-mono text-white font-medium">
                          Confidence: <span className="text-[#22C55E] font-bold">98.8%</span>
                        </span>
                      </div>
                    </div>

                    {/* Sensor Telemetry Watermark */}
                    <div className="absolute top-2 left-2 text-[9px] font-mono text-[#525252]">
                      CAM-01 • 1080P/60
                    </div>
                    <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] font-mono text-[#22C55E]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                      TRACKING
                    </div>
                  </div>
                </div>

                {/* Real-Time Bin Telemetry Cards */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-[#161616] border border-[#222222]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Scale className="w-3.5 h-3.5 text-[#22C55E]" />
                      <span className="text-[11px] font-mono text-[#737373]">Weight Scale</span>
                    </div>
                    <div className="text-lg font-bold text-white font-mono">
                      240 <span className="text-xs text-[#A3A3A3] font-normal">grams</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#161616] border border-[#222222]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Cpu className="w-3.5 h-3.5 text-[#22C55E]" />
                      <span className="text-[11px] font-mono text-[#737373]">Fill Capacity</span>
                    </div>
                    <div className="text-lg font-bold text-white font-mono">
                      42% <span className="text-xs text-[#22C55E] font-normal">Optimal</span>
                    </div>
                  </div>
                </div>

                {/* Instant Incentive Award Bar */}
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#182B1C] to-[#121A14] border border-[#22C55E]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#22C55E] flex items-center justify-center text-[#111111]">
                      <Coins className="w-4 h-4 font-bold" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Reward Allocated</div>
                      <div className="text-[10px] text-[#A3A3A3]">Eligible deposit verified</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#22C55E] font-mono">+25 PTS</span>
                  </div>
                </div>

              </div>

              {/* Floating ambient badge top-right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="hidden sm:flex absolute -top-5 -right-6 bg-[#161616]/95 backdrop-blur-md border border-[#262626] rounded-xl px-3.5 py-2 items-center gap-2.5 shadow-xl"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
                <div className="text-left">
                  <div className="text-[11px] font-semibold text-white">Optical AI Active</div>
                  <div className="text-[9px] text-[#737373]">Sub-second inference</div>
                </div>
              </motion.div>

              {/* Floating ambient badge bottom-left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
                className="hidden sm:flex absolute -bottom-5 -left-6 bg-[#161616]/95 backdrop-blur-md border border-[#262626] rounded-xl px-3.5 py-2 items-center gap-2.5 shadow-xl"
              >
                <Radio className="w-3.5 h-3.5 text-[#22C55E]" />
                <div className="text-left">
                  <div className="text-[11px] font-semibold text-white">IoT Cloud Sync</div>
                  <div className="text-[9px] text-[#737373]">Live ultrasonic telemetry</div>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="w-full flex justify-center mt-12 relative z-10"
      >
        <Link
          href={ROUTES.about}
          className="flex flex-col items-center gap-1.5 text-xs text-[#737373] hover:text-[#22C55E] transition-colors group cursor-pointer"
        >
          <span className="font-mono tracking-wider uppercase text-[10px]">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-[#737373] group-hover:text-[#22C55E] transition-colors" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}

