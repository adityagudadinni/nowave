"use client";

import Navbar from "@/components/Navbar";
import HeroShowcase from "@/components/HeroShowcase";
import ProblemSolution from "@/components/ProblemSolution";
import SpecsGrid from "@/components/SpecsGrid";
import TrialBookingForm from "@/components/TrialBookingForm";
import InstagramBanner from "@/components/InstagramBanner";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream-beige-light text-burgundy-ink selection:bg-burgundy selection:text-cream-beige-light relative overflow-x-hidden">
      <Navbar />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />

      {/* Flagship 2.5D Editorial Product Hero */}
      <HeroShowcase />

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
