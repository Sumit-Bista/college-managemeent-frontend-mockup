"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, ClockIcon } from "@heroicons/react/24/outline";
import { SectionHeader } from "./SectionHeader";
import { levels, school, streams } from "./schoolData";

const slides = [
  ...levels.slice(0, 2).map((l) => ({
    key: `lvl-${l.step}`,
    title: l.title,
    meta: `${l.tag} • ${l.schedule}`,
    photo: l.photo,
    photoAlt: l.photoAlt,
  })),
  ...streams.map((s) => ({
    key: `str-${s.name}`,
    title: `+2 ${s.name}`,
    meta: `${school.nebCode} • Grades 11 & 12`,
    photo: s.photo,
    photoAlt: s.photoAlt,
  })),
];

export function AcademicPrograms() {
  const [tab, setTab] = useState<0 | 1 | 2>(0);
  const [streamIdx, setStreamIdx] = useState(0);

  const activeLevel = levels[tab];
  const activeSlideIdx = tab < 2 ? tab : 2 + streamIdx;
  const activeSlide = slides[activeSlideIdx];
  const currentStream = streams[streamIdx];

  return (
    <section id="academics" className="border-t border-slate-200 bg-[#FAF9F6] py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Academic Prospectus"
          title="Structured pathways from Playgroup to Grade 12"
          highlight="Playgroup to Grade 12"
          desc={`Affiliated with the National Examinations Board (${school.nebCode}) following CDC Nepal curriculum standards.`}
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="grid gap-6 lg:col-span-6">
            <div className="flex flex-wrap gap-6 border-b border-slate-200" role="tablist" aria-label="Academic Levels">
              {levels.map((lvl, i) => {
                const selected = tab === i;
                return (
                  <button
                    key={lvl.step}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setTab(i as 0 | 1 | 2)}
                    className={`border-b-2 pb-3 text-sm font-medium transition-colors ${
                      selected
                        ? "border-[#9E1B22] text-[#0F2A4A]"
                        : "border-transparent text-[#475569] hover:text-[#0F2A4A]"
                    }`}
                  >
                    {lvl.shortLabel}
                  </button>
                );
              })}
            </div>

            <div key={activeLevel.step} className="panel-enter grid gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#9E1B22]">
                  {activeLevel.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#1B4374] tabular-nums">
                  <ClockIcon className="h-4 w-4 text-[#C9972C]" />
                  {activeLevel.schedule}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-medium text-[#0F2A4A]">
                {activeLevel.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#475569]">
                {activeLevel.desc}
              </p>

              <p className="border-l-2 border-[#C9972C] pl-4 text-xs leading-relaxed text-[#475569]">
                {activeLevel.highlights}
              </p>

              <ul className="grid grid-cols-1 gap-x-6 gap-y-2 border-t border-slate-200 pt-4 text-xs text-[#1E293B] sm:grid-cols-2">
                {activeLevel.subjects.map((sub) => (
                  <li key={sub} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#9E1B22]" />
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-3 pt-2">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4374]">
                  +2 Higher Secondary Streams ({school.nebCode})
                </span>
                {tab === 2 && (
                  <span className="text-xs text-[#9E1B22]">{currentStream.name}</span>
                )}
              </div>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {streams.map((stream, i) => {
                  const selected = tab === 2 && streamIdx === i;
                  return (
                    <button
                      key={stream.name}
                      type="button"
                      onMouseEnter={() => {
                        setTab(2);
                        setStreamIdx(i);
                      }}
                      onFocus={() => {
                        setTab(2);
                        setStreamIdx(i);
                      }}
                      onClick={() => {
                        setTab(2);
                        setStreamIdx(i);
                      }}
                      className={`group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors ${
                        selected ? "text-[#9E1B22]" : "text-[#0F2A4A] hover:text-[#9E1B22]"
                      }`}
                    >
                      <div className="grid gap-0.5">
                        <span className="font-serif text-base font-medium">+2 {stream.name}</span>
                        <span className="text-xs text-[#475569]">{stream.pathway}</span>
                      </div>
                      <ArrowRightIcon
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          selected ? "translate-x-1 text-[#9E1B22]" : "text-[#475569] group-hover:translate-x-1"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-3 lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden bg-white">
              {slides.map((slide, idx) => (
                <Image
                  key={slide.key}
                  src={slide.photo}
                  alt={slide.photoAlt}
                  width={1280}
                  height={720}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-out ${
                    idx === activeSlideIdx
                      ? "z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-[1.03] opacity-0"
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2.5 text-xs">
              <span className="font-serif text-base font-medium text-[#0F2A4A]">
                {activeSlide.title}
              </span>
              <span className="text-[#475569] tabular-nums">{activeSlide.meta}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
