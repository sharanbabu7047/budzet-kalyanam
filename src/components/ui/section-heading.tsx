import type { ReactNode } from "react";
import { eyebrowClass, eyebrowLightClass } from "@/lib/ui";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      <span className={light ? eyebrowLightClass : eyebrowClass}>
        <span className="h-px w-8 bg-current" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        className={`font-display mt-4 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem] ${
          light ? "text-ivory" : "text-forest"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-[15px] leading-7 sm:text-base text-justify ${
            light ? "text-ivory/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
      <div
        className={`mt-7 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
        aria-hidden="true"
      >
        <span className="h-px w-12 bg-gold/50" />
        <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
        <span className="h-px w-12 bg-gold/50" />
      </div>
    </div>
  );
}
