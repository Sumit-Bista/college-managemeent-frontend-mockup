"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarDaysIcon, MegaphoneIcon } from "@heroicons/react/24/outline";
import { SectionHeader } from "./SectionHeader";
import { events, notices, photos } from "./schoolData";

const filters = ["All", "Admission", "Scholarship", "Exam & Holidays"] as const;
type NoticeFilter = (typeof filters)[number];

const tagClass = (tag: string) => {
  if (tag === "Holiday") return "bg-[#FDF2F2] text-[#9E1B22]";
  if (tag === "Scholarship") return "bg-[#EAF2F8] text-[#1B4374]";
  return "bg-[#E2E8F0]/70 text-[#1E293B]";
};

export function NoticeBoard() {
  const [filter, setFilter] = useState<NoticeFilter>("All");

  const visible = notices.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Exam & Holidays") return item.tag === "Exam" || item.tag === "Holiday";
    return item.tag === filter;
  });

  return (
    <section id="notices" className="border-y border-slate-200 bg-[#F5F8FC] py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="सूचना तथा कार्यक्रम"
          title="Notice Board & School Calendar"
          highlight="School Calendar"
          desc="Official circulars in Bikram Sambat alongside key annual dates at Jawalakhel campus."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="grid content-start gap-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <MegaphoneIcon className="h-5 w-5 text-[#9E1B22]" />
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2A4A]">
                  Official Circulars
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter notices">
                {filters.map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab)}
                      className={`rounded-[2px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#0F2A4A] bg-[#0F2A4A] text-white"
                          : "border-slate-200 bg-white text-[#475569] hover:border-[#1B4374] hover:text-[#0F2A4A]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div key={filter} className="panel-enter divide-y divide-slate-200 border-b border-slate-200">
              {visible.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-1.5 border-l-2 border-l-transparent py-4 pl-3 transition-colors duration-200 hover:border-l-[#9E1B22] hover:bg-white/75"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${tagClass(item.tag)}`}>
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs text-[#475569] tabular-nums">{item.date}</span>
                  </div>
                  <h4 className="font-serif text-lg font-medium text-[#0F2A4A]">{item.title}</h4>
                  <p className="text-xs leading-relaxed text-[#475569]">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-[96px_1fr] items-center gap-4 pt-1">
              <Image
                src={photos.books}
                alt="Sagarmatha Vidya Sadan official scholarship circular"
                width={200}
                height={118}
                className="h-14 w-24 border border-slate-200 object-cover object-center"
              />
              <div className="grid gap-0.5">
                <span className="text-xs font-semibold text-[#0F2A4A]">
                  Official Notice Archive — छात्रवृत्ति वितरण सम्बन्धी सूचना
                </span>
                <span className="text-[11px] text-[#475569]">
                  Verified circulars are posted at Jawalakhel reception and inside portal notices.
                </span>
              </div>
            </div>
          </div>

          <div className="grid content-start gap-6 lg:col-span-5">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <CalendarDaysIcon className="h-5 w-5 text-[#1B4374]" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2A4A]">
                School Calendar 2083 B.S.
              </h3>
            </div>

            <div className="divide-y divide-slate-200 border-b border-slate-200">
              {events.map((ev) => (
                <div
                  key={ev.title}
                  className="grid grid-cols-[88px_1fr] items-start gap-4 py-4 transition-colors hover:bg-white/75"
                >
                  <div className="tabular-nums">
                    <span className="block font-serif text-base font-medium text-[#9E1B22]">{ev.bs}</span>
                    <span className="block text-[11px] uppercase tracking-wider text-[#475569]">{ev.ad}</span>
                  </div>
                  <div className="grid gap-1">
                    <h4 className="font-serif text-base font-medium text-[#0F2A4A]">{ev.title}</h4>
                    <p className="text-xs text-[#475569]">{ev.place}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
