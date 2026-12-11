"use client";

import { useEffect, useRef, useState } from "react";
import { toNe, usePrefs } from "./PortalPrefs";

export function DateBanner() {
  const { cal, lang, t } = usePrefs();
  const [now, setNow] = useState<Date | null>(null);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const t0 = setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearTimeout(t0);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 10 || currentY < lastScrollY.current) {
        setVisible(true);
      } else if (currentY > lastScrollY.current && currentY > 44) {
        setVisible(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const rawTime = now
    ? now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kathmandu",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      })
    : "--:--:--";

  const bsDate = t("17 Mangsir 2083, Thursday", "१७ मंसिर २०८३, बिहिवार");
  const adDate = t("Dec 3, 2026, Thursday", "३ डिसेम्बर २०२६, बिहिवार");
  const primary = cal === "BS" ? bsDate : adDate;
  const secondary = cal === "BS" ? adDate : bsDate;
  const timeText = lang === "ne" ? `दिउँसोको ${toNe(rawTime)}` : rawTime;

  return (
    <div
      className={`sticky top-0 z-20 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-900 transition-transform duration-200 sm:px-6 sm:py-2.5 sm:text-[15px] ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className="font-semibold text-slate-900">{primary}</span>
        <span className="text-slate-400" aria-hidden="true">
          /
        </span>
        <span className="font-medium text-slate-700">{secondary}</span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 pr-1">
        <span className="font-semibold tabular-nums text-slate-900">{timeText}</span>
        <span className="hidden text-slate-400 sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="hidden font-medium text-slate-700 sm:inline">
          {t("19°C, Clear · Kathmandu", "१९°C, सफा | काठमाडौं")}
        </span>
      </div>
    </div>
  );
}
