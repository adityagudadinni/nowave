import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Mail, ShieldCheck } from "lucide-react";
import { InstagramIcon, INSTAGRAM_URL } from "./InstagramBanner";

export const OFFICIAL_EMAIL = "nowave07.in@gmail.com";

export default function Footer() {
  return (
    <footer className="border-t border-burgundy-hover wood-accent-gradient text-cream-beige-light/90 pt-16 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream-beige/20">
          {/* Brand Info with Official Logo Emblem */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-cream-beige/60 shrink-0 shadow-md bg-burgundy-hover">
                <Image
                  src="/images/nowave-logo.png"
                  alt="NoWave Official Emblem"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif tracking-[0.22em] text-xl font-bold text-cream-beige-light leading-none">
                  NOWAVE
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-cream-beige font-semibold mt-1">
                  No Wave. Just Tilt.
                </span>
              </div>
            </div>

            <p className="text-sm text-cream-beige-light/85 max-w-sm leading-relaxed">
              Engineered in Bengaluru. Wireless, invertible lathe-turned Channapatna wooden table lamps designed for premier specialty cafes, craft microbreweries, and boutique bistros.
            </p>
            <div className="flex items-center gap-2 text-xs text-cream-beige/80">
              <MapPin className="w-3.5 h-3.5 text-sage-grey shrink-0" />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-cream-beige font-bold">
              Navigation
            </h4>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="#how-it-works" className="relative inline-flex items-center min-h-[36px] text-cream-beige-light/85 [@media(hover:hover)]:hover:text-cream-beige transition-colors duration-300 after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#E8D2B5] after:transition-transform after:duration-300 [@media(hover:hover)]:hover:after:scale-x-100">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#specs" className="relative inline-flex items-center min-h-[36px] text-cream-beige-light/85 [@media(hover:hover)]:hover:text-cream-beige transition-colors duration-300 after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#E8D2B5] after:transition-transform after:duration-300 [@media(hover:hover)]:hover:after:scale-x-100">
                  Woodcraft &amp; Hardware Specs
                </a>
              </li>
              <li>
                <a href="#trial" className="relative inline-flex items-center min-h-[36px] text-cream-beige font-semibold after:content-[''] after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#E8D2B5] after:transition-transform after:duration-300 [@media(hover:hover)]:hover:after:scale-x-100">
                  Free 2–4 Day Venue Trial
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & B2B Inquiries */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-cream-beige font-bold">
              Direct Contact &amp; Social
            </h4>
            <p className="text-sm text-cream-beige-light/85">
              Book a free trial for your cafe or coordinate delivery across Bengaluru:
            </p>
            <div className="space-y-1 text-sm pt-1">
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="flex items-center gap-2 min-h-[36px] text-cream-beige-light hover:text-cream-beige transition-colors"
              >
                <Mail className="w-4 h-4 text-cream-beige shrink-0" />
                <span>{OFFICIAL_EMAIL}</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 min-h-[36px] text-cream-beige-light hover:text-cream-beige transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-sage-grey shrink-0" />
                <span>@no_wave.in</span>
                <ArrowUpRight className="w-3 h-3 text-cream-beige/75" />
              </a>
            </div>

            <div className="pt-1">
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-1.5 min-h-[36px] text-xs text-cream-beige/80 hover:text-white transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-sage-grey" />
                <span>Hospitality Partner Portal</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream-beige/75 gap-4 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} NoWave Hardware Technologies. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span>Patented Gravitational Table Alert Mechanism</span>
            <span>Made in Bengaluru, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
