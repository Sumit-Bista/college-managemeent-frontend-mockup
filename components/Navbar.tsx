"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bars3Icon, PhoneIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { navLinks, school, tickerItems } from "./schoolData";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="border-b border-amber-200 bg-amber-50 text-xs text-amber-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2 px-4 py-1.5 text-center sm:px-6 lg:px-8">
          <span className="rounded bg-amber-900 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            Beta
          </span>
          <span className="font-medium">
            Demo version of Hami360 — Preview portal with sample school content &amp; imagery.
          </span>
        </div>
      </div>

      <div className="bg-[#0F2A4A] text-xs text-slate-200 tabular-nums">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <PhoneIcon className="h-3.5 w-3.5 text-[#C9972C]" />
              {school.phone}
            </span>
            <span>{school.email}</span>
            <span className="hidden md:inline">Sun–Fri: {school.hours}</span>
          </div>
          <a href="#apply" className="font-medium text-[#C9972C] transition-colors hover:text-white">
            Admission Open 2083 B.S. →
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-30 border-b transition-colors duration-300 ${
          scrolled
            ? "border-slate-300/90 bg-white/95 backdrop-blur-xs"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:px-8">
          <Link href="/" className="min-w-0 grid grid-flow-col items-center justify-start gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[2px] bg-[#0F2A4A] text-xs font-bold tracking-wide text-[#C9972C]">
              SV
            </span>
            <span className="grid min-w-0">
              <span className="truncate font-serif text-base font-semibold tracking-tight text-[#0F2A4A]">
                {school.name}
              </span>
              <span className="truncate text-[11px] uppercase tracking-[0.06em] text-[#475569]">
                Jawalakhel, Lalitpur • {school.nebCode}
              </span>
            </span>
          </Link>

          <nav className="hidden justify-center gap-7 text-xs font-medium uppercase tracking-[0.12em] text-[#475569] lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="border-b-2 border-transparent py-1 transition-colors hover:border-[#9E1B22] hover:text-[#0F2A4A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/login"
              className="whitespace-nowrap rounded-[2px] border border-[#1B4374] px-2.5 py-1.5 text-xs font-medium text-[#1B4374] transition-colors hover:bg-[#F4F7FB] sm:px-3.5"
            >
              Portal Login
            </Link>
            <a
              href="#apply"
              className="hidden rounded-[2px] bg-[#9E1B22] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#C42B33] sm:inline-block"
            >
              Admission Inquiry
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="border border-slate-300/80 p-1.5 text-[#0F2A4A] lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="grid gap-1 border-t border-slate-300/80 bg-[#FAF9F6] px-4 py-3 text-sm lg:hidden">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 font-medium text-[#1E293B] hover:bg-[#F4F7FB]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-[2px] bg-[#9E1B22] px-3 py-2 text-center font-medium text-white"
            >
              Admission Inquiry
            </a>
          </nav>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#9E1B22] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      <div className="marquee-wrap border-b border-slate-200 bg-[#FAF9F6] text-xs text-[#1E293B]">
        <div className="mx-auto flex h-9 max-w-6xl items-center overflow-hidden px-4 sm:px-6 lg:px-8">
          <a
            href="#notices"
            className="z-10 shrink-0 bg-[#9E1B22] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#C42B33]"
          >
            सूचना
          </a>
          <div className="relative min-w-0 flex-1 overflow-hidden pl-4">
            <div className="marquee-track flex w-max flex-nowrap items-center">
              <div className="flex shrink-0 flex-nowrap items-center gap-8 pr-8">
                {tickerItems.map((item) => (
                  <a
                    key={item}
                    href="#notices"
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-[#0F2A4A] transition-colors hover:text-[#9E1B22]"
                  >
                    <span className="h-1 w-1 shrink-0 bg-[#C9972C]" />
                    <span>{item}</span>
                  </a>
                ))}
              </div>
              <div
                className="marquee-dupe hidden shrink-0 flex-nowrap items-center gap-8 pr-8 motion-safe:flex"
                aria-hidden="true"
              >
                {tickerItems.map((item) => (
                  <span
                    key={`dup-${item}`}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-[#0F2A4A]"
                  >
                    <span className="h-1 w-1 shrink-0 bg-[#C9972C]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
