import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-cream-beige-light text-burgundy-ink flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute w-[420px] h-[420px] bg-cream-beige/70 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-sage-grey/25 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-md w-full glass-panel rounded-3xl p-8 sm:p-10 border border-border-editorial text-center relative z-10 shadow-editorialCard space-y-6">
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-burgundy/45 bg-burgundy shadow-md">
            <Image
              src="/images/nowave-logo.png"
              alt="NoWave Official Emblem"
              width={128}
              height={128}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-sage-grey-text bg-sage-grey-mist border border-sage-grey px-3 py-1 rounded-full font-semibold">
            Error 404
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-burgundy-ink">
            Table Not Found
          </h1>
          <p className="text-sm text-burgundy-ink/90 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Return to the NoWave homepage to explore our table-service lamps.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-6 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-hover text-cream-beige-light font-bold text-sm tracking-wide shadow-glowBurgundy active:scale-[0.98] transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </main>
  );
}
