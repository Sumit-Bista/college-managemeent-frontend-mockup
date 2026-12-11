"use client";

import { useEffect, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Image from "next/image";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsPointingOutIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { facilities } from "./schoolData";

export function Gallery() {
  const [deckIdx, setDeckIdx] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const total = facilities.length;

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? 0 : (i - 1 + total) % total));
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? 0 : (i + 1) % total));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, total]);

  const current = facilities[deckIdx];
  const expanded = lightbox !== null ? facilities[lightbox] : null;

  function prevCard() {
    setDeckIdx((i) => (i - 1 + total) % total);
  }

  function nextCard() {
    setDeckIdx((i) => (i + 1) % total);
  }

  function onDeckKey(e: ReactKeyboardEvent<HTMLDivElement>) {
    if (lightbox !== null) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevCard();
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextCard();
    }
  }

  return (
    <section
      id="gallery"
      onKeyDown={onDeckKey}
      className="overflow-x-clip border-t border-slate-200 bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="grid gap-5 lg:col-span-5">
            <SectionHeader
              kicker="Campus Life & Facilities"
              title="Spaces built for discovery and confidence"
              highlight="discovery and confidence"
            />

            <div className="grid gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <span className="font-mono text-sm font-semibold text-[#9E1B22] tabular-nums">
                  {current.step} / 0{total}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevCard}
                    aria-label="Previous campus photo"
                    className="grid h-9 w-9 place-items-center rounded-[2px] border border-slate-300 text-[#0F2A4A] transition-colors hover:border-[#0F2A4A] hover:bg-[#FAF9F6]"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextCard}
                    aria-label="Next campus photo"
                    className="grid h-9 w-9 place-items-center rounded-[2px] border border-slate-300 text-[#0F2A4A] transition-colors hover:border-[#0F2A4A] hover:bg-[#FAF9F6]"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightbox(deckIdx)}
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#1B4374] px-3 py-2 text-xs font-medium text-[#1B4374] transition-colors hover:bg-[#F5F8FC]"
                  >
                    <ArrowsPointingOutIcon className="h-4 w-4" />
                    Expand
                  </button>
                </div>
              </div>

              <div key={current.step} className="panel-enter grid gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4374]">
                  {current.tag}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#0F2A4A]">
                  {current.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569]">
                  {current.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {facilities.map((item, idx) => {
                  const active = idx === deckIdx;
                  return (
                    <button
                      key={item.tag}
                      type="button"
                      onClick={() => setDeckIdx(idx)}
                      className={`rounded-[2px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#9E1B22] bg-[#FAF9F6] text-[#9E1B22]"
                          : "border-slate-200 text-[#475569] hover:border-[#1B4374] hover:text-[#0F2A4A]"
                      }`}
                    >
                      {item.tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <Reveal variant="image" className="lg:col-span-7">
            <div
              className="relative mx-auto mb-4 aspect-[4/3] w-full max-w-[560px] select-none"
              aria-roledescription="interactive photo deck"
            >
              {facilities.map((item, idx) => {
                const offset = (idx - deckIdx + total) % total;
                let stackClass =
                  "pointer-events-none z-0 translate-y-4 rotate-1 scale-90 opacity-0";

                if (offset === 0) {
                  stackClass =
                    "z-30 cursor-pointer translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100";
                } else if (offset === 1) {
                  stackClass =
                    "pointer-events-none z-20 translate-x-2 translate-y-2 rotate-1 scale-[0.97] opacity-95 sm:translate-x-3 sm:rotate-2";
                } else if (offset === 2) {
                  stackClass =
                    "pointer-events-none z-10 -translate-x-1.5 translate-y-3.5 -rotate-1 scale-[0.94] opacity-80 sm:-translate-x-2 sm:translate-y-4 sm:-rotate-2";
                }

                return (
                  <figure
                    key={item.photo}
                    onClick={offset === 0 ? nextCard : undefined}
                    className={`group absolute inset-0 grid grid-rows-[1fr_auto] overflow-hidden border border-slate-200 bg-[#FAF9F6] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stackClass}`}
                  >
                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src={item.photo}
                        alt={item.photoAlt}
                        width={1280}
                        height={720}
                        className={`h-full w-full object-cover ${item.pos} transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-[#0F2A4A]">
                      <span className="truncate font-medium">{item.title}</span>
                      <span className="shrink-0 text-[11px] text-[#475569]">
                        Click deck for next →
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>

      {expanded && lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expanded.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2A4A]/92 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 border border-white/25 bg-[#0F2A4A]/80 p-2 text-white transition-colors hover:bg-[#9E1B22]"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + total) % total);
            }}
            aria-label="Previous photo"
            className="mr-2 hidden border border-white/25 bg-[#0F2A4A]/80 p-2 text-white transition-transform hover:-translate-x-0.5 hover:bg-white hover:text-[#0F2A4A] sm:block"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden border border-white/25 bg-[#0F2A4A]"
          >
            <div className="relative aspect-[16/10] w-full bg-black/30">
              <Image
                src={expanded.photo}
                alt={expanded.photoAlt}
                width={1280}
                height={720}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-white/15 px-4 py-3 text-xs text-white sm:px-5">
              <span className="font-medium">{expanded.title}</span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-slate-300 tabular-nums">
                  {lightbox + 1} / {total}
                </span>
                <div className="flex items-center gap-1 sm:hidden">
                  <button
                    type="button"
                    onClick={() => setLightbox((lightbox - 1 + total) % total)}
                    aria-label="Previous photo"
                    className="border border-white/25 p-1.5 text-white"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightbox((lightbox + 1) % total)}
                    aria-label="Next photo"
                    className="border border-white/25 p-1.5 text-white"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % total);
            }}
            aria-label="Next photo"
            className="ml-2 hidden border border-white/25 bg-[#0F2A4A]/80 p-2 text-white transition-transform hover:translate-x-0.5 hover:bg-white hover:text-[#0F2A4A] sm:block"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
