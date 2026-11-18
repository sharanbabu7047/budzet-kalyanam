import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { containerClass } from "@/lib/ui";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <div className="relative isolate overflow-hidden bg-forest-deep pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(195,154,62,0.18),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        aria-hidden="true"
      />

      <div className={`${containerClass} relative z-10`}>
        {/* Breadcrumb */}
        <nav
          className="mb-6 flex items-center gap-2 text-xs text-ivory/60"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="transition hover:text-gold-soft">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="flex items-center gap-2">
              <ChevronRight className="size-3 text-gold/60" />
              {crumb.href ? (
                <Link href={crumb.href} className="transition hover:text-gold-soft">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold-soft font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-soft/30 bg-forest-deep/50 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
            <Sparkles className="size-3 text-gold-soft" aria-hidden="true" />
            {eyebrow}
          </div>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-ivory sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-7 text-ivory/75 sm:text-base text-justify">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
