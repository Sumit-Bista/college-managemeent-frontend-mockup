"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowTopRightOnSquareIcon,
  CheckIcon,
  ClockIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { school } from "./schoolData";

const quickLinks = [
  { label: "Downloads & Forms", href: "#notices" },
  { label: "Scholarships (छात्रवृत्ति)", href: "#notices" },
  { label: "Academic Calendar", href: "#notices" },
  { label: "Portal Login", href: "/login" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "YouTube (@sagarmathavidya)", href: "https://youtube.com" },
  { label: "TikTok", href: "https://tiktok.com" },
];

export function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(school.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer id="contact">
      <div className="border-b border-slate-200 bg-[#FAF9F6] py-14 text-[#1E293B] lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="min-h-[260px] overflow-hidden border border-slate-200 bg-[#EAF2F8] lg:col-span-7 lg:min-h-[300px]">
            <iframe
              title="Sagarmatha Vidya Sadan — Jawalakhel, Lalitpur Map"
              src="https://maps.google.com/maps?q=Jawalakhel,+Lalitpur,+Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[260px] w-full border-0 lg:min-h-[300px]"
            />
          </div>

          <div className="grid content-between gap-6 border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="grid gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E1B22]">
                Campus Location
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#0F2A4A]">
                {school.name}
              </h3>
              <p className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#C9972C]" />
                <span>{school.location}</span>
              </p>
              <p className="flex items-center gap-2 text-xs text-[#475569] tabular-nums">
                <ClockIcon className="h-4 w-4 shrink-0 text-[#1B4374]" />
                <span>Office Hours: Sun–Fri, {school.hours}</span>
              </p>
            </div>

            <div className="grid gap-2.5 border-t border-slate-200 pt-5">
              <a
                href={`tel:${school.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center justify-between rounded-[2px] border border-[#1B4374] bg-[#0F2A4A] px-4 py-2.5 text-xs font-medium text-white tabular-nums transition-colors hover:bg-[#1B4374]"
              >
                <span className="inline-flex items-center gap-2">
                  <PhoneIcon className="h-4 w-4 text-[#C9972C]" />
                  Call Reception: {school.phone}
                </span>
                <span className="text-[11px] text-slate-300">Tap to Call</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="flex items-center justify-between rounded-[2px] border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-left text-xs font-medium text-[#0F2A4A] transition-colors hover:bg-[#F5F8FC]"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <EnvelopeIcon className="h-4 w-4 shrink-0 text-[#1B4374]" />
                  <span className="truncate">{school.email}</span>
                </span>
                <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-semibold text-[#9E1B22]">
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    "Copy Email"
                  )}
                </span>
              </button>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Jawalakhel,+Lalitpur,+Nepal"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-fit items-center gap-1.5 pt-1 text-xs font-medium text-[#1B4374] hover:underline"
              >
                Open Pin in Google Maps
                <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0F2A4A] text-slate-300">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="grid content-start gap-3">
            <div className="grid grid-flow-col items-center justify-start gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-[2px] border border-white/20 bg-white/10 text-xs font-bold tracking-wide text-[#C9972C]">
                SV
              </span>
              <h3 className="font-serif text-sm font-semibold text-white">{school.name}</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              {school.estd} • {school.nebCode}. Playgroup to Grade 12 education committed to discipline, character, and academic excellence.
            </p>
          </div>

          <div className="grid content-start gap-2 text-xs tabular-nums">
            <h4 className="font-serif text-sm font-semibold text-white">Contact & Hours</h4>
            <p className="grid grid-cols-[auto_1fr] items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 text-[#C9972C]" />
              <span>{school.location}</span>
            </p>
            <p className="grid grid-cols-[auto_1fr] items-start gap-2">
              <PhoneIcon className="mt-0.5 h-4 w-4 text-[#C9972C]" />
              <span>
                {school.phone}, {school.phoneAlt}
              </span>
            </p>
            <p>{school.email}</p>
            <p>Sun–Fri: {school.hours}</p>
          </div>

          <div className="grid content-start gap-2 text-xs">
            <h4 className="font-serif text-sm font-semibold text-white">Quick Links</h4>
            <ul className="grid gap-1.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid content-start gap-2 text-xs">
            <h4 className="font-serif text-sm font-semibold text-white">Connect</h4>
            <ul className="grid gap-1.5">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-2 px-4 py-4 text-xs text-slate-400 sm:grid-cols-[1fr_auto] sm:px-6 lg:px-8">
            <span>© 2083 B.S. {school.name}, Lalitpur. Demo version of Hami360.</span>
            <span>Jawalakhel, Lalitpur-4, Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
