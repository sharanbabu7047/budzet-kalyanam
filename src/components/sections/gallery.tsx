"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryImages } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleImages = showAll ? galleryImages : galleryImages.slice(0, 8);

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length)),
    [],
  );
  const previous = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length,
      ),
    [],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, next, previous]);

  const active = activeIndex === null ? null : galleryImages[activeIndex];

  return (
    <section id="gallery" className="bg-forest-texture py-24 sm:py-32">
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            light
            eyebrow={`${galleryImages.length} Authentic Venue Photos`}
            title={
              <>
                Moments, décor and
                <span className="text-gold-soft"> sacred celebrations.</span>
              </>
            }
            description="Stage setups, building exterior, seating chairs, dining & sacred spaces."
          />
        </Reveal>

        <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:grid-cols-4">
          {visibleImages.map((image, index) => (
            <Reveal
              key={image.src}
              delay={(index % 4) * 50}
              className={
                index === 0 || index === 3
                  ? "col-span-2 row-span-2"
                  : ""
              }
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="gallery-item group relative block h-full w-full overflow-hidden rounded-xl border border-gold/15 text-left sm:rounded-2xl"
                aria-label={`View image: ${image.caption}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    index === 0 || index === 3
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 50vw, 25vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/15 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                  <span className="text-xs sm:text-sm leading-5 font-medium text-ivory">
                    {image.caption}
                  </span>
                  <Expand className="size-4 shrink-0 text-gold-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {galleryImages.length > 8 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-forest-deep/80 px-6 py-3 text-xs font-bold tracking-wider text-gold-soft uppercase transition hover:bg-gold hover:text-forest-deep"
            >
              {showAll
                ? "Show Fewer Photos"
                : `View All ${galleryImages.length} Venue Photos`}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {active ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Event gallery image viewer"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-gold/40 text-ivory transition hover:bg-white/10"
            aria-label="Close gallery viewer"
            autoFocus
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previous();
            }}
            className="absolute left-3 z-10 grid size-11 place-items-center rounded-full border border-gold/40 bg-forest-deep/60 text-ivory transition hover:bg-white/10 sm:left-8"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-5" />
          </button>
          <figure
            className="relative h-[70vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <figcaption className="absolute inset-x-0 -bottom-8 text-center text-sm text-gold-soft">
              {active.caption}
              <span className="ml-3 text-ivory/45">
                {activeIndex! + 1} / {galleryImages.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            className="absolute right-3 z-10 grid size-11 place-items-center rounded-full border border-gold/40 bg-forest-deep/60 text-ivory transition hover:bg-white/10 sm:right-8"
            aria-label="Next image"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
