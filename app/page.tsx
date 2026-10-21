import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Problem } from "@/components/landing/Problem";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { Impact } from "@/components/landing/Impact";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/layout/Footer";
import { Chatbot } from "@/components/chat/Chatbot";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col selection:bg-[#22C55E] selection:text-[#111111]">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <About />
        <Problem />
        <HowItWorks />
        <Features />
        <Impact />
        <FinalCTA />
      </main>

      {/* Interactive Floating Project Chatbot */}
      <Chatbot />

      {/* Footer */}
      <Footer />
    </div>
  );
}

