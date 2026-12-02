"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { InstagramIcon, INSTAGRAM_URL } from "./InstagramBanner";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-nowave-border/60 py-3 shadow-2xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden shadow-md border border-nowave-brass/40 shrink-0 group-hover:scale-105 transition-transform">
              <Image
                src="/images/nowave-logo.png"
                alt="NoWave Official Emblem"
                width={80}
                height={80}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-[0.2em] text-lg sm:text-xl font-bold text-nowave-parchment group-hover:text-nowave-brass transition-colors leading-none">
                NOWAVE
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-nowave-brass font-medium mt-1">
                Bengaluru Labs
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-nowave-parchmentMuted">
            <a
              href="#how-it-works"
              className="hover:text-nowave-brass transition-colors py-1"
            >
              How It Works
            </a>
            <a
              href="#interactive-lamp"
              className="hover:text-nowave-brass transition-colors py-1"
            >
              Try 180° Simulator
            </a>
            <a
              href="#specs"
              className="hover:text-nowave-brass transition-colors py-1"
            >
              Woodcraft &amp; Specs
            </a>
            <a
              href="#trial"
              className="hover:text-nowave-brass transition-colors text-nowave-parchment py-1"
            >
              Free 2–4 Day Trial
            </a>
          </nav>

          {/* Action CTAs: Instagram + Admin + Free Trial Button */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NoWave Instagram @no_wave.in"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-nowave-parchmentMuted hover:text-white border border-white/10 transition-all group"
              title="Follow @no_wave.in on Instagram"
            >
              <InstagramIcon className="w-4 h-4 text-[#E1306C] group-hover:scale-110 transition-transform" />
            </a>

            <Link
              href="/admin/login"
              className="text-xs text-nowave-parchmentMuted/80 hover:text-nowave-parchment transition-colors flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/5 hover:border-white/10"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-nowave-brass" />
              <span>Admin</span>
            </Link>

            <a
              href="#trial"
              className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-nowave-brass to-[#b3883b] text-black font-semibold text-sm tracking-wide shadow-glowBrass hover:brightness-110 active:scale-[0.98] transition-all"
            >
              <span>Get Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Quick Action Buttons + Drawer Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="#trial"
              className="inline-flex items-center justify-center min-h-[38px] px-3.5 py-2 rounded-full bg-gradient-to-r from-nowave-brass to-[#b3883b] text-black font-semibold text-xs tracking-wide shadow-sm whitespace-nowrap"
            >
              Free Trial
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-nowave-parchmentMuted hover:text-white border border-white/10 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Touch-Optimized for Instagram Bio Viewers) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A]/[0.98] backdrop-blur-2xl border-b border-nowave-border/80 px-6 py-6 space-y-5">
          <nav className="flex flex-col space-y-2 text-base font-medium text-nowave-parchment">
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-nowave-brass min-h-[44px] py-2.5 flex items-center justify-between border-b border-white/5"
            >
              <span>How It Works</span>
              <ArrowRight className="w-4 h-4 text-nowave-brass/60" />
            </a>
            <a
              href="#interactive-lamp"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-nowave-brass min-h-[44px] py-2.5 flex items-center justify-between border-b border-white/5"
            >
              <span>Try 180° Simulator</span>
              <ArrowRight className="w-4 h-4 text-nowave-brass/60" />
            </a>
            <a
              href="#specs"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-nowave-brass min-h-[44px] py-2.5 flex items-center justify-between border-b border-white/5"
            >
              <span>Woodcraft &amp; Hardware Specs</span>
              <ArrowRight className="w-4 h-4 text-nowave-brass/60" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#E1306C] hover:text-white flex items-center gap-2.5 min-h-[44px] py-2.5 border-b border-white/5"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow @no_wave.in on Instagram</span>
            </a>
            <Link
              href="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-nowave-parchmentMuted hover:text-nowave-brass flex items-center gap-2 min-h-[44px] py-2.5 text-sm"
            >
              <ShieldCheck className="w-4 h-4 text-nowave-brass" />
              <span>Hospitality Partner &amp; Admin Login</span>
            </Link>
          </nav>

          <a
            href="#trial"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center w-full min-h-[48px] py-3.5 rounded-full bg-gradient-to-r from-nowave-brass to-[#b3883b] text-black font-bold text-sm shadow-glowBrass active:scale-[0.98] transition-all"
          >
            Claim Free 2–4 Day Venue Trial
          </a>
        </div>
      )}
    </header>
  );
}
