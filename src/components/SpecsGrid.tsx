import { Zap, WifiOff, BatteryCharging, Sparkles, Layers, Award, Droplets } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

export default function SpecsGrid() {
  const specs = [
    {
      icon: BatteryCharging,
      title: "14-Hour Battery Life",
      desc: "High-density lithium cell powers through two full dinner & late-night shifts on a single charge. Overnight multi-dock charging.",
      badge: "Commercial Grade",
    },
    {
      icon: WifiOff,
      title: "Zero Wi-Fi & Zero App",
      desc: "No router dropouts, no network congestion, and no customer QR app to download. Pure optical & gravity-tilt physics.",
      badge: "Zero Network Setup",
    },
    {
      icon: Droplets,
      title: "Spill & Drop Resistant",
      desc: "Turned solid wood cap and sealed acrylic housing withstand beer spills, soda splashes, and accidental table knocks.",
      badge: "IP54 Certified",
    },
    {
      icon: Sparkles,
      title: "Custom Venue Laser Engraving",
      desc: "Each lamp is precision laser-engraved with your cafe or pub logo and table number on the center milky diffuser.",
      badge: "Bespoke Branding",
    },
    {
      icon: Layers,
      title: "Channapatna Woodcraft Heritage",
      desc: "Lathe-turned in Karnataka by master artisans, blending centuries of regional woodturning with state-of-the-art sensors.",
      badge: "Made in Karnataka",
    },
    {
      icon: Zap,
      title: "Instant 360° Floor Visibility",
      desc: "When tilted, the crimson beacon casts a clear signal visible up to 40 meters across crowded indoor halls and outdoor garden terraces.",
      badge: "Ultra-Bright LED",
    },
  ];

  return (
    <section id="specs" className="py-16 sm:py-24 relative bg-cream-beige-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-grey-mist border border-sage-grey text-sage-grey-text text-xs font-semibold tracking-wider uppercase mb-4">
            <Award className="w-3.5 h-3.5 text-burgundy" />
            <span>Industrial Design &amp; Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-burgundy-ink tracking-tight">
            Engineered For The Harshest Hospitality Floors
          </h2>
          <p className="mt-4 text-base sm:text-lg text-burgundy-ink/90">
            Designed and assembled in Bengaluru. Built to delight guests, streamline waitstaff, and withstand thousands of nightly table shifts.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={idx}
                delay={idx * 0.05}
                className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-border-editorial group h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-sage-grey-mist border border-sage-grey flex items-center justify-center text-burgundy [@media(hover:hover)]:group-hover:bg-burgundy [@media(hover:hover)]:group-hover:text-cream-beige-light [@media(hover:hover)]:group-hover:border-burgundy transition-all duration-300">
                      <Icon className="w-6 h-6 [@media(hover:hover)]:group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-burgundy bg-cream-beige/70 px-2.5 py-1 rounded-md border border-border-editorial font-semibold">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-burgundy-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-burgundy-ink/90 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
