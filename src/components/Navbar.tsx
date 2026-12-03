"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { InstagramIcon, INSTAGRAM_URL } from "./InstagramBanner";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream-beige-light/95 backdrop-blur-md border-b border-border-editorial py-3 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden shadow-sm border border-burgundy/35 shrink-0 [@media(hover:hover)]:group-hover:scale-105 transition-transform duration-300 bg-burgundy">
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
              <span className="font-serif tracking-[0.2em] text-lg sm:text-xl font-bold text-burgundy-ink group-hover:text-burgundy transition-colors leading-none">
                NOWAVE
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-sage-grey-text font-semibold mt-1">
                Bengaluru Labs
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-burgundy-ink">
            <a
              href="#how-it-works"
              className="relative py-2 [@media(hover:hover)]:hover:text-burgundy transition-colors duration-300 after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#590907] after:transition-transform after:duration-300 [@media(hover:hover)]:hover:after:scale-x-100"
            >
              How It Works
            </a>
            <a
              href="#specs"
              className="relative py-2 [@media(hover:hover)]:hover:text-burgundy transition-colors duration-300 after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#590907] after:transition-transform after:duration-300 [@media(hover:hover)]:hover:after:scale-x-100"
            >
              Woodcraft &amp; Specs
            </a>
            <a
              href="#trial"
              className="relative py-2 font-semibold text-burgundy [@media(hover:hover)]:hover:text-burgundy-hover transition-colors duration-300 after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#590907] after:transition-transform after:duration-300 [@media(hover:hover)]:hover:after:scale-x-100"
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
              className="p-2.5 rounded-full bg-sage-grey-mist [@media(hover:hover)]:hover:bg-cream-beige text-burgundy-ink [@media(hover:hover)]:hover:text-burgundy border border-border-editorial [@media(hover:hover)]:hover:border-[#590907]/40 [@media(hover:hover)]:hover:-translate-y-0.5 transition-all duration-300 group"
              title="Follow @no_wave.in on Instagram"
            >
              <InstagramIcon className="w-4 h-4 text-burgundy [@media(hover:hover)]:group-hover:scale-110 transition-transform duration-300" />
            </a>

            <Link
              href="/admin/login"
              className="text-xs font-semibold text-burgundy-ink [@media(hover:hover)]:hover:text-burgundy transition-all duration-300 flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sage-grey-mist border border-border-editorial [@media(hover:hover)]:hover:border-[#590907]/40 [@media(hover:hover)]:hover:-translate-y-0.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-burgundy" />
              <span>Admin</span>
            </Link>

            <a
              href="#trial"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy [@media(hover:hover)]:hover:bg-burgundy-hover text-cream-beige-light font-bold text-sm tracking-wide shadow-glowBurgundy [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-lg active:scale-[0.98] transition-all duration-300"
            >
              <span>Get Free Trial</span>
              <ArrowRight className="w-4 h-4 [@media(hover:hover)]:group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Mobile Quick Action Buttons + Drawer Toggle */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <a
              href="#trial"
              className="inline-flex items-center justify-center min-h-[40px] px-3.5 py-2 rounded-full bg-burgundy text-cream-beige-light font-bold text-xs tracking-wide shadow-sm whitespace-nowrap"
            >
              Free Trial
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-burgundy-ink hover:bg-cream-beige border border-border-editorial focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream-beige-light/[0.98] backdrop-blur-2xl border-b border-border-editorial px-6 py-6 space-y-5 shadow-lg">
          <nav className="flex flex-col space-y-2 text-base font-medium text-burgundy-ink">
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-burgundy min-h-[44px] py-2.5 flex items-center justify-between border-b border-border-editorial"
            >
              <span>How It Works</span>
              <ArrowRight className="w-4 h-4 text-burgundy" />
            </a>
            <a
              href="#specs"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-burgundy min-h-[44px] py-2.5 flex items-center justify-between border-b border-border-editorial"
            >
              <span>Woodcraft &amp; Hardware Specs</span>
              <ArrowRight className="w-4 h-4 text-burgundy" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="text-burgundy hover:text-burgundy-hover flex items-center gap-2.5 min-h-[44px] py-2.5 border-b border-border-editorial"
            >
              <InstagramIcon className="w-4 h-4 text-burgundy" />
              <span>Follow @no_wave.in on Instagram</span>
            </a>
            <Link
              href="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-burgundy-caption hover:text-burgundy flex items-center gap-2 min-h-[44px] py-2.5 text-sm"
            >
              <ShieldCheck className="w-4 h-4 text-burgundy" />
              <span>Hospitality Partner &amp; Admin Login</span>
            </Link>
          </nav>

          <a
            href="#trial"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center w-full min-h-[48px] py-3.5 rounded-full bg-burgundy hover:bg-burgundy-hover text-cream-beige-light font-bold text-sm shadow-glowBurgundy active:scale-[0.98] transition-all"
          >
            Claim Free 2–4 Day Venue Trial
          </a>
        </div>
      )}
    </header>
  );
}
