"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import LampSimulator from "@/components/LampSimulator";
import ProblemSolution from "@/components/ProblemSolution";
import SpecsGrid from "@/components/SpecsGrid";
import TrialBookingForm from "@/components/TrialBookingForm";
import InstagramBanner from "@/components/InstagramBanner";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream-beige-light text-burgundy-ink selection:bg-burgundy selection:text-cream-beige-light relative overflow-x-hidden">
      <Navbar />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 sm:pt-40 sm:pb-28 overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* Editorial radial backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[350px] sm:h-[450px] bg-gradient-to-b from-cream-beige/70 to-transparent rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-4 w-72 sm:w-96 h-72 sm:h-96 bg-sage-grey/25 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Official Emblem Badge + Bengaluru Banner */}
          <div className="flex flex-col items-center justify-center mb-6 space-y-3">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-editorialCard border-2 border-burgundy/45 bg-burgundy hover:scale-105 transition-transform duration-300">
              <Image
                src="/images/nowave-logo.png"
                alt="NoWave Official Emblem: No Wave Just Tilt. One Tilt For Service."
                width={160}
                height={160}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-sage-grey-mist border border-sage-grey shadow-sm text-center">
              <span className="w-2 h-2 rounded-full bg-burgundy animate-pulse shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold text-sage-grey-text">
                Engineered for Bengaluru&apos;s Specialty Cafés &amp; Microbreweries
              </span>
            </div>
          </div>

          {/* Headline & Sub-headline */}
          <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
            <h1 className="text-3xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-burgundy-ink leading-[1.15] sm:leading-[1.1]">
              With NoWave, your guests <br className="hidden sm:inline" />
              <span className="italic font-semibold text-burgundy">never have to wave again.</span>
            </h1>

            <p className="text-sm sm:text-xl text-burgundy-ink/90 max-w-2xl mx-auto leading-relaxed px-2">
              Wireless, lathe-turned wooden table lamps engineered in Bengaluru. Warm ambient lighting by default—one silent 180° tilt signals your staff cleanly across any room.
            </p>

            {/* CTAs (Mobile Stack) */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4 w-full max-w-md mx-auto sm:max-w-none">
              <a
                href="#trial"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-full bg-burgundy hover:bg-burgundy-hover text-cream-beige-light font-bold text-sm tracking-wide shadow-glowBurgundy active:scale-[0.98] transition-all"
              >
                <span>Book Free 2–4 Day Venue Trial</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#interactive-lamp"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-full bg-cream-beige hover:bg-cream-beige-elevated text-burgundy-ink font-semibold text-sm border border-border-editorial shadow-sm transition-all active:scale-[0.98]"
              >
                <span>Try 180° Simulator</span>
                <Sparkles className="w-4 h-4 text-burgundy" />
              </a>
            </div>

            {/* Key trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-4 sm:pt-6 text-[11px] sm:text-xs text-burgundy-caption font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-burgundy shrink-0" />
                Zero Wi-Fi or wiring
              </span>
              <span className="text-sage-grey-dark">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-burgundy shrink-0" />
                14-hour battery shift
              </span>
              <span className="text-sage-grey-dark">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-burgundy shrink-0" />
                Turned Channapatna wood
              </span>
            </div>
          </div>

          {/* Interactive Live Lamp Simulator Preview Embed */}
          <div className="mt-12 sm:mt-20">
            <LampSimulator />
          </div>
        </div>
      </section>

      {/* Problem vs Solution & 3-Step Flow */}
      <ProblemSolution />

      {/* Industrial Woodcraft & Hardware Specs Grid */}
      <SpecsGrid />

      {/* Community & Instagram Showcase Banner */}
      <InstagramBanner />

      {/* Booking Pilot Form with Automated WhatsApp Quick Connect */}
      <TrialBookingForm />

      {/* Global Footer */}
      <Footer />
    </main>
  );
}
