"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowDownCircle, 
  ScanLine, 
  Gauge, 
  Sparkles,
  CheckCircle,
  Cpu,
  Layers,
  Scale,
  Award
} from "lucide-react";

interface StepData {
  step: string;
  name: string;
  subtitle: string;
  description: string;
  icon: typeof ArrowDownCircle;
  previewTitle: string;
  previewDetail: string;
  badge: string;
  technicalHint: string;
}

const steps: StepData[] = [
  {
    step: "01",
    name: "Drop It",
    subtitle: "Effortless deposit",
    description:
      "Deposit waste into the smart recycling bin. The intelligent aperture senses user approach and prepares the intake chamber for secure item placement.",
    icon: ArrowDownCircle,
    previewTitle: "Intake Chamber Initialized",
    previewDetail: "Proximity sensors detect deposit; aperture unlocks and illuminates target chamber.",
    badge: "Step 01: Intake",
    technicalHint: "Touchless Sensor Activated",
  },
  {
    step: "02",
    name: "Identify It",
    subtitle: "AI Vision Classification",
    description:
      "The proposed AI system identifies the waste category in milliseconds, classifying materials into plastic, metal, paper, or general refuse.",
    icon: ScanLine,
    previewTitle: "Optical Inference Complete",
    previewDetail: "Visual model evaluates geometry, transparency, and texture. Category: Recyclable Plastic (PET).",
    badge: "Step 02: Classification",
    technicalHint: "Optical Vision Model",
  },
  {
    step: "03",
    name: "Measure It",
    subtitle: "Precision Physical Telemetry",
    description:
      "Integrated IoT sensors measure the deposited waste weight and update container volume, instantly logging the physical recycling transaction.",
    icon: Gauge,
    previewTitle: "Telemetry Verified & Logged",
    previewDetail: "Precision load-cell registers 185g net deposit. Internal ultrasonic bin capacity registers 38%.",
    badge: "Step 03: Telemetry",
    technicalHint: "Calibrated Weight Sensors",
  },
  {
    step: "04",
    name: "Earn Rewards",
    subtitle: "Instant Incentive Allocation",
    description:
      "The system calculates reward points for eligible recycling activity, giving users measurable credit and community impact recognition.",
    icon: Award,
    previewTitle: "EcoPoints Dispatched",
    previewDetail: "Eligible recyclable deposit credited to user session. +20 Points added to environmental balance.",
    badge: "Step 04: Incentive",
    technicalHint: "Incentive Protocol Engine",
  },
];

export function HowItWorks() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = steps[activeStepIndex];

  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-[#0E0E0E] relative overflow-hidden border-t border-[#1C1C1C]">
      {/* Background radial glow */}
      <div 
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] green-radial-glow blur-3xl pointer-events-none opacity-25" 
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
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#262626] text-xs font-mono text-[#22C55E] mb-4"
          >
            <span>INTERACTIVE WORKFLOW</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-6"
          >
            Recycling <span className="text-[#22C55E]">Made Simple.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed"
          >
            From the moment waste is deposited to the generation of earned points, the entire workflow
            is designed to be intuitive, transparent, and rewarding.
          </motion.p>
        </div>

        {/* Step Navigation Progress Bar (Desktop & Tablet) */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mb-12 relative">
          {/* Continuous connector line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#222222] -translate-y-1/2 z-0" />
          <motion.div
            className="absolute top-1/2 left-0 h-0.5 bg-[#22C55E] -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(activeStepIndex / 3) * 100}%` }}
          />

          {steps.map((s, idx) => {
            const isActive = idx === activeStepIndex;
            const isCompleted = idx < activeStepIndex;
            const StepIcon = s.icon;

            return (
              <button
                key={s.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`relative z-10 text-left p-4 rounded-2xl transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-[#22C55E] ${
                  isActive
                    ? "bg-[#161616] border-[#22C55E] shadow-lg shadow-[#22C55E]/15"
                    : "bg-[#111111] border-[#222222] hover:border-[#333333]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-sm font-bold transition-colors ${
                      isActive
                        ? "bg-[#22C55E] text-[#111111]"
                        : isCompleted
                        ? "bg-[#22C55E]/20 text-[#22C55E]"
                        : "bg-[#1A1A1A] text-[#737373]"
                    }`}
                  >
                    {isCompleted ? <CheckCircle className="w-4 h-4" /> : s.step}
                  </div>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#737373]">
                    Step {idx + 1}
                  </span>
                </div>
                <div className={`text-base font-bold ${isActive ? "text-white" : "text-[#A3A3A3]"}`}>
                  {s.name}
                </div>
                <div className="text-xs text-[#737373] truncate mt-0.5">{s.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Storytelling Stage for Active Step (Desktop) */}
        <div className="hidden lg:block">
          <div className="rounded-3xl bg-[#111111] border border-[#262626] p-8 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-12 gap-8 items-center">
              
              {/* Left Details */}
              <div className="col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#22C55E]/30 text-xs font-mono text-[#22C55E]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{activeStep.badge}</span>
                </div>

                <h3 className="text-3xl font-bold text-white tracking-tight">
                  {activeStep.name}: <span className="text-[#22C55E]">{activeStep.subtitle}</span>
                </h3>

                <p className="text-base text-[#A3A3A3] leading-relaxed">
                  {activeStep.description}
                </p>

                <div className="p-4 rounded-2xl bg-[#0D0D0D] border border-[#222222] flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#22C55E]/10 text-[#22C55E] flex items-center justify-center shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#737373] uppercase tracking-wider">
                      System Action
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {activeStep.technicalHint}
                    </div>
                  </div>
                </div>

                {/* Step Switch Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeStepIndex === 0}
                    className="px-4 py-2 rounded-xl text-xs font-semibold font-mono border border-[#262626] bg-[#161616] text-[#A3A3A3] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    &larr; Previous Step
                  </button>
                  <button
                    onClick={() => setActiveStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                    disabled={activeStepIndex === steps.length - 1}
                    className="px-4 py-2 rounded-xl text-xs font-semibold font-mono border border-[#22C55E] bg-[#22C55E] text-[#111111] hover:bg-[#16A34A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Next Step &rarr;
                  </button>
                </div>
              </div>

              {/* Right Visual Simulator Mockup */}
              <div className="col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStepIndex}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-2xl bg-[#0A0A0A] border border-[#262626] p-6 relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between border-b border-[#222222] pb-3 mb-5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
                        <span className="text-xs font-mono text-white font-semibold">
                          STEP {activeStep.step} VISUAL FEED
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#737373]">
                        REAL-TIME SIMULATION
                      </span>
                    </div>

                    {/* Dynamic Graphic Container */}
                    <div className="h-56 rounded-xl bg-[#141414] border border-[#1F1F1F] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                      {activeStepIndex === 0 && (
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 rounded-2xl bg-[#22C55E]/10 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] mb-4">
                            <ArrowDownCircle className="w-8 h-8 animate-bounce" />
                          </div>
                          <span className="text-sm font-semibold text-white">Item Deposited Into Bin</span>
                          <span className="text-xs text-[#737373] mt-1 max-w-xs font-mono">
                            Ultrasonic proximity triggered • Chamber unlocked
                          </span>
                        </div>
                      )}

                      {activeStepIndex === 1 && (
                        <div className="flex flex-col items-center">
                          <div className="w-20 h-20 rounded-2xl bg-[#1C1C1C] border border-[#22C55E] relative flex items-center justify-center mb-3">
                            <ScanLine className="w-10 h-10 text-[#22C55E]" />
                            <div className="absolute top-1 right-1 text-[8px] font-mono text-[#22C55E] px-1 bg-black/60 rounded">
                              99.1%
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-white">Visual Inference: PET Recyclable</span>
                          <span className="text-xs text-[#737373] mt-1 max-w-xs font-mono">
                            Bounding box matched • Material categorized
                          </span>
                        </div>
                      )}

                      {activeStepIndex === 2 && (
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 rounded-2xl bg-[#1C1C1C] border border-[#262626] flex items-center justify-center text-[#22C55E] mb-3">
                            <Scale className="w-8 h-8" />
                          </div>
                          <span className="text-sm font-semibold text-white">Weight &amp; Fill Recorded</span>
                          <span className="text-xs text-[#737373] mt-1 max-w-xs font-mono">
                            Mass: 185g • Container Fill: 38% capacity
                          </span>
                        </div>
                      )}

                      {activeStepIndex === 3 && (
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 rounded-2xl bg-[#22C55E] text-[#111111] flex items-center justify-center mb-3 shadow-lg shadow-[#22C55E]/30">
                            <Award className="w-8 h-8" />
                          </div>
                          <span className="text-sm font-semibold text-white">+20 Recycling EcoPoints</span>
                          <span className="text-xs text-[#22C55E] mt-1 max-w-xs font-mono">
                            Incentive ledger updated • User rewarded
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#1C1C1C] flex items-center justify-between text-xs">
                      <span className="text-[#A3A3A3]">{activeStep.previewTitle}</span>
                      <span className="text-[#22C55E] font-mono">Verified</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Connected Timeline */}
        <div className="lg:hidden relative">
          {/* Vertical connecting line */}
          <div className="absolute top-6 bottom-6 left-6 w-0.5 bg-[#262626]" />

          <div className="space-y-8">
            {steps.map((stepItem, idx) => {
              const StepIcon = stepItem.icon;

              return (
                <motion.div
                  key={stepItem.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Step node icon */}
                  <div className="absolute left-3 -translate-x-1/2 top-4 w-7 h-7 rounded-full bg-[#161616] border-2 border-[#22C55E] flex items-center justify-center text-[#22C55E] text-xs font-mono font-bold shadow-md">
                    {idx + 1}
                  </div>

                  <div className="p-6 rounded-2xl bg-[#111111] border border-[#222222] shadow-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#22C55E]">
                        Step {stepItem.step}
                      </span>
                      <StepIcon className="w-5 h-5 text-[#737373]" />
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">
                      {stepItem.name} — <span className="text-[#A3A3A3] font-normal">{stepItem.subtitle}</span>
                    </h3>

                    <p className="text-sm text-[#888888] leading-relaxed mb-4">
                      {stepItem.description}
                    </p>

                    <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#1F1F1F] text-xs text-[#737373] font-mono flex items-center justify-between">
                      <span>{stepItem.technicalHint}</span>
                      <span className="text-[#22C55E]">Active</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

