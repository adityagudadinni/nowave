"use client";

import { useState, useRef, useEffect } from "react";
import { Send, CheckCircle2, AlertCircle, MapPin, ShieldCheck, Mail } from "lucide-react";
import confetti from "canvas-confetti";
import { WHATSAPP_NUMBER, getWhatsAppLink, WhatsAppIcon } from "./FloatingWhatsApp";
import { OFFICIAL_EMAIL } from "./Footer";
import { MotionReveal } from "./MotionReveal";

export default function TrialBookingForm() {
  const [formData, setFormData] = useState({
    venueName: "",
    contactName: "",
    role: "Owner",
    phone: "",
    email: "",
    area: "Indiranagar",
    tablesCount: 20,
    ambientColor: "Warm Candlelight",
    notes: "",
    // Honeypot
    companyUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ bookingId: string; message: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  // Timing check: capture component mount timestamp
  const mountTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setFieldErrors({});

    const formFillDuration = Date.now() - mountTimeRef.current;

    try {
      const response = await fetch("/api/trial-booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          tablesCount: Number(formData.tablesCount),
          formFillDuration,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 422 && data.details) {
          setFieldErrors(data.details);
          setErrorMessage("Please correct the highlighted fields.");
        } else {
          setErrorMessage(data.error || "Failed to submit booking. Please try again.");
        }
        setLoading(false);
        return;
      }

      // Success
      setSuccessData(data);
      setLoading(false);

      // Trigger celebratory confetti effect
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#590907", "#A5A79B", "#E8D2B5"],
        });
      } catch {
        // Safe fallback
      }
    } catch {
      setErrorMessage("Network error. Please verify your connection or WhatsApp us directly.");
      setLoading(false);
    }
  };

  // Pre-filled WhatsApp message with submitted venue details
  const getSubmittedWhatsAppLink = () => {
    const text = `Hi NoWave team! I just booked a Free 2–4 Day Trial for ${formData.venueName || "my venue"}.
- Contact: ${formData.contactName} (${formData.role})
- Area: ${formData.area}
- Tables: ${formData.tablesCount} tables
- Ambient Vibe: ${formData.ambientColor}
- Ref ID: ${successData?.bookingId || "New Booking"}

Please confirm dispatch dates!`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  // Pre-filled Email fallback link
  const getSubmittedEmailLink = () => {
    const subject = `NoWave Trial Booking: ${formData.venueName} (Ref: ${successData?.bookingId || "Booking"})`;
    const body = `Hi NoWave Hospitality Team,

I have submitted a request for the Free 2–4 Day Venue Trial.

Details:
• Venue: ${formData.venueName}
• Contact Person: ${formData.contactName} (${formData.role})
• Phone: +91 ${formData.phone}
• Area: ${formData.area}
• Number of Tables: ${formData.tablesCount}
• Preferred Ambient Glow: ${formData.ambientColor}
• Notes: ${formData.notes || "None"}
• Booking Ref ID: ${successData?.bookingId || "N/A"}

Looking forward to hearing from you.`;
    return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="trial" className="py-16 sm:py-24 relative overflow-x-clip bg-cream-beige/55">
      {/* Background ambient accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sage-grey/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionReveal className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-grey-mist border border-sage-grey text-sage-grey-text text-xs font-semibold tracking-wider uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-burgundy" />
            <span>Zero-Risk Venue Pilot</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-burgundy-ink tracking-tight">
            Claim Your Free 2–4 Day Venue Trial
          </h2>
          <p className="mt-4 text-base sm:text-lg text-burgundy-ink/90 max-w-2xl mx-auto">
            Experience the difference in your own cafe, bar, or restaurant in Bengaluru. We courier 10–20 customized wooden demo lamps, place them on your tables, and let your guests test them for a weekend.
          </p>

          {/* Direct WhatsApp Quick-Booking Button */}
          <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-full bg-[#1F6E43] [@media(hover:hover)]:hover:bg-[#185735] text-white text-sm font-semibold transition-all duration-300 shadow-sm [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-lg active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4 text-white [@media(hover:hover)]:group-hover:scale-110 transition-transform duration-300" />
              <span>Book via WhatsApp</span>
            </a>

            <a
              href={`mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent("Inquiry regarding Free 2–4 Day Trial for Cafe")}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-full bg-cream-beige-light [@media(hover:hover)]:hover:bg-white text-burgundy-ink border border-border-editorial [@media(hover:hover)]:hover:border-[#590907]/40 text-xs font-semibold transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-md"
            >
              <Mail className="w-3.5 h-3.5 text-burgundy shrink-0" />
              <span className="truncate">Email: {OFFICIAL_EMAIL}</span>
            </a>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08} className="glass-panel rounded-3xl p-5 sm:p-12 border border-border-editorial shadow-editorialCard relative">
          {successData ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-sage-grey-mist border-2 border-sage-grey-dark flex items-center justify-center text-burgundy shadow-sm animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-burgundy-ink">
                  Trial Request Confirmed!
                </h3>
                <p className="text-sm text-burgundy-ink/90 max-w-lg mx-auto">
                  {successData.message}
                </p>
                <div className="inline-block bg-cream-beige/70 px-4 py-2 rounded-xl border border-border-editorial text-xs text-burgundy-ink font-mono font-semibold">
                  Booking Reference ID: {successData.bookingId}
                </div>
              </div>

              {/* Automated WhatsApp & Email Fallback */}
              <div className="pt-6 border-t border-border-editorial flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={getSubmittedWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-3.5 rounded-full bg-[#1F6E43] hover:bg-[#185735] text-white font-bold text-sm transition-all shadow-sm active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>Send Details on WhatsApp</span>
                </a>

                <a
                  href={getSubmittedEmailLink()}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3.5 rounded-full bg-cream-beige hover:bg-cream-beige-elevated text-burgundy-ink font-semibold text-xs border border-border-editorial transition-all"
                >
                  <Mail className="w-4 h-4 text-burgundy" />
                  <span>Email Confirmation Fallback</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSuccessData(null);
                    setFormData({
                      venueName: "",
                      contactName: "",
                      role: "Owner",
                      phone: "",
                      email: "",
                      area: "Indiranagar",
                      tablesCount: 20,
                      ambientColor: "Warm Candlelight",
                      notes: "",
                      companyUrl: "",
                    });
                  }}
                  className="inline-flex items-center justify-center min-h-[40px] px-3 py-2 text-xs text-burgundy-caption hover:text-burgundy underline underline-offset-4 font-medium"
                >
                  Submit another venue
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-4 rounded-xl bg-burgundy-blush border border-burgundy/40 text-burgundy text-sm flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-burgundy shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Honeypot hidden input */}
              <input
                type="text"
                name="companyUrl"
                tabIndex={-1}
                autoComplete="off"
                value={formData.companyUrl}
                onChange={(e) => setFormData({ ...formData, companyUrl: e.target.value })}
                className="hidden opacity-0 pointer-events-none absolute -left-[9999px]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Venue Name */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold">
                    Cafe / Restaurant / Bar Name <span className="text-burgundy">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maverick & Farmer Coffee"
                    value={formData.venueName}
                    onChange={(e) => setFormData({ ...formData, venueName: e.target.value })}
                    className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:border-burgundy focus:outline-none transition-colors"
                  />
                  {fieldErrors.venueName && (
                    <p className="text-xs text-burgundy font-medium">{fieldErrors.venueName[0]}</p>
                  )}
                </div>

                {/* Contact Person Name */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold">
                    Your Name <span className="text-burgundy">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Arjun Menon"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:border-burgundy focus:outline-none transition-colors"
                  />
                  {fieldErrors.contactName && (
                    <p className="text-xs text-burgundy font-medium">{fieldErrors.contactName[0]}</p>
                  )}
                </div>

                {/* Role */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold">
                    Your Role in the Venue
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink focus:border-burgundy focus:outline-none transition-colors"
                  >
                    <option value="Owner">Founder / Owner</option>
                    <option value="General Manager">General Manager (GM)</option>
                    <option value="Operations Manager">Operations Manager</option>
                    <option value="Head of Hospitality">Head of Hospitality</option>
                    <option value="Other">Other Executive</option>
                  </select>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold flex items-center justify-between gap-2">
                    <span>Phone Number (WhatsApp) <span className="text-burgundy">*</span></span>
                    <span className="text-[10px] text-burgundy-caption shrink-0 font-normal">10 digits without +91</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center text-xs text-burgundy-caption font-mono pointer-events-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
                      className="w-full bg-cream-beige-light border border-border-editorial rounded-xl pl-12 pr-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 font-mono focus:border-burgundy focus:outline-none transition-colors"
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="text-xs text-burgundy font-medium">{fieldErrors.phone[0]}</p>
                  )}
                </div>

                {/* Bengaluru Area */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-burgundy" />
                    <span>Bengaluru Locality <span className="text-burgundy">*</span></span>
                  </label>
                  <select
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink focus:border-burgundy focus:outline-none transition-colors"
                  >
                    <option value="Indiranagar">Indiranagar (100ft / 12th Main)</option>
                    <option value="Koramangala">Koramangala (Blocks 3, 4, 5, 6)</option>
                    <option value="HSR Layout">HSR Layout (Sectors 1–7)</option>
                    <option value="Lavelle Road / Church Street">Lavelle Road / Church Street / MG Road</option>
                    <option value="Whitefield">Whitefield / ITPL Area</option>
                    <option value="Jayanagar / JP Nagar">Jayanagar / JP Nagar</option>
                    <option value="Sarjapur Road / Bellandur">Sarjapur Road / Bellandur</option>
                    <option value="Sadashivanagar / Malleshwaram">Sadashivanagar / Malleshwaram</option>
                    <option value="Other Bengaluru Area">Other Bengaluru Area</option>
                  </select>
                </div>

                {/* Number of Tables */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-ink font-semibold flex items-center justify-between gap-2">
                    <span>Number of Tables for Pilot <span className="text-burgundy">*</span></span>
                    <span className="text-burgundy text-xs font-bold shrink-0">{formData.tablesCount} Tables</span>
                  </label>
                  <input
                    type="number"
                    min={3}
                    max={200}
                    value={formData.tablesCount}
                    onChange={(e) => setFormData({ ...formData, tablesCount: Number(e.target.value) })}
                    className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink focus:border-burgundy focus:outline-none transition-colors"
                  />
                  {fieldErrors.tablesCount && (
                    <p className="text-xs text-burgundy font-medium">{fieldErrors.tablesCount[0]}</p>
                  )}
                </div>
              </div>

              {/* Optional Email & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-caption font-semibold">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="manager@venue.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:border-burgundy focus:outline-none transition-colors"
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-burgundy font-medium">{fieldErrors.email[0]}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-burgundy-caption font-semibold">
                    Preferred Ambient Color for Venue
                  </label>
                  <select
                    value={formData.ambientColor}
                    onChange={(e) => setFormData({ ...formData, ambientColor: e.target.value })}
                    className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 min-h-[44px] text-base sm:text-sm text-burgundy-ink focus:border-burgundy focus:outline-none transition-colors"
                  >
                    <option value="Warm Candlelight">Warm Cream Glow / Candlelight (2200K)</option>
                    <option value="Golden Amber">Warm Amber (Pub / Brewery vibe)</option>
                    <option value="Ocean Bistro">Ocean Bistro (Cool modern)</option>
                    <option value="Botanical Sage">Muted Sage Mist (Garden cafe)</option>
                    <option value="Custom Hex / Logo Match">Deep Burgundy / Custom Logo Match</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-burgundy-caption font-semibold">
                  Special Notes or Best Days for Pilot (e.g. Friday–Sunday dinner peak)
                </label>
                <textarea
                  rows={2}
                  maxLength={400}
                  placeholder="e.g. Want to test on our rooftop deck during Saturday sundowner shift."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-cream-beige-light border border-border-editorial rounded-xl px-4 py-3 text-base sm:text-sm text-burgundy-ink placeholder-burgundy-caption/60 focus:border-burgundy focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="group w-full min-h-[52px] py-4 px-6 rounded-2xl bg-burgundy [@media(hover:hover)]:hover:bg-burgundy-hover text-cream-beige-light font-bold text-base tracking-wide shadow-glowBurgundy [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-lg active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Securing Your Pilot Booking...</span>
                ) : (
                  <>
                    <span>Confirm Free 2–4 Day Venue Pilot</span>
                    <Send className="w-4 h-4 [@media(hover:hover)]:group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </button>

              <div className="text-center text-xs text-burgundy-caption flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-burgundy" />
                  100% Free Trial
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-burgundy" />
                  Free delivery &amp; pickup in Bengaluru
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-burgundy" />
                  Staff trained in 60 seconds
                </span>
              </div>
            </form>
          )}
        </MotionReveal>
      </div>
    </section>
  );
}
