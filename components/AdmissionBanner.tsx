"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { Reveal } from "./Reveal";
import { school } from "./schoolData";

export function AdmissionBanner() {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!phone.trim()) return;
    setSent(true);
    setPhone("");
  }

  return (
    <section id="apply" className="bg-[#0F2A4A] py-14 text-white lg:py-16">
      <Reveal className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="grid gap-3 lg:col-span-7">
          <div className="inline-grid grid-flow-col items-center justify-start gap-2.5">
            <span className="reveal-rule h-0.5 w-6 bg-[#C9972C]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9972C]">
              Admissions Open — 2083 B.S.
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
            Inquire for Playgroup to Grade 12
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            +2 Science, Management, Humanities & Education ({school.nebCode}). Visit our Jawalakhel office Sunday through Friday ({school.hours}) or leave your number for an admission callback.
          </p>
        </div>

        <div className="grid gap-4 lg:col-span-5">
          <form onSubmit={onSubmit} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setSent(false);
              }}
              placeholder="Guardian phone number (e.g. 9841...)"
              className="rounded-[2px] border border-white/20 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#C9972C] focus:outline-none"
              required
            />
            <button
              type="submit"
              className="rounded-[2px] bg-[#9E1B22] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#C42B33]"
            >
              {sent ? "Request Received" : "Request Callback"}
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-200 tabular-nums">
            <a
              href={`tel:${school.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white hover:underline"
            >
              <PhoneIcon className="h-4 w-4 text-[#C9972C]" />
              Call {school.phone}
            </a>
            <Link href="/login" className="group inline-flex items-center gap-1 transition-colors hover:text-white hover:underline">
              Student / Parent Portal Login
              <ArrowRightIcon className="h-3.5 w-3.5 text-[#C9972C] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
