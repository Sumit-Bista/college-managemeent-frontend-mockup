"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

export function Reveal({
  children,
  variant = "text",
  className = "",
}: {
  children: ReactNode;
  variant?: "text" | "image";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const base = variant === "image" ? "reveal-img" : "reveal";
  const active = variant === "image" ? "reveal-img-in" : "reveal-in";

  return (
    <div ref={ref} className={`${base} ${shown ? active : ""} ${className}`}>
      {children}
    </div>
  );
}

export function SlotRoller({
  items,
  intervalMs = 3500,
}: {
  items: string[];
  intervalMs?: number;
}) {
  const [step, setStep] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    if (items.length <= 1) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setInstant(false);
      setStep((s) => s + 1);
    }, intervalMs);

    const onChange = () => {
      if (mq.matches) {
        window.clearInterval(timer);
        setInstant(true);
        setStep(0);
      }
    };
    mq.addEventListener("change", onChange);
    return () => {
      window.clearInterval(timer);
      mq.removeEventListener("change", onChange);
    };
  }, [items.length, intervalMs]);

  useEffect(() => {
    if (step !== items.length) return;
    const reset = window.setTimeout(() => {
      setInstant(true);
      setStep(0);
    }, 520);
    return () => window.clearTimeout(reset);
  }, [step, items.length]);

  const track = [...items, items[0]];

  return (
    <div className="relative h-5 overflow-hidden text-xs font-medium text-[#1B4374]">
      <div
        className={instant ? "" : "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"}
        style={{ transform: `translate3d(0, -${step * 20}px, 0)` }}
      >
        {track.map((text, idx) => (
          <span key={`${text}-${idx}`} className="block h-5 truncate leading-5">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

export function PanoramicSlice({
  src,
  alt,
  caption,
  location = "Jawalakhel, Lalitpur",
  pos = "object-center",
  eager = false,
}: {
  src: string;
  alt: string;
  caption: string;
  location?: string;
  pos?: string;
  eager?: boolean;
}) {
  return (
    <div className="relative w-full overflow-hidden border-b border-slate-200 bg-[#0F2A4A]">
      <Reveal variant="image" className="h-[30vh] min-h-[220px] w-full md:h-[38vh] md:max-h-[380px]">
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={720}
          loading={eager ? "eager" : "lazy"}
          className={`h-full w-full object-cover ${pos}`}
        />
      </Reveal>
      <div className="border-t border-white/15 bg-[#0F2A4A]/90 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-slate-200 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span>{caption}</span>
          <span className="text-[#C9972C]">{location}</span>
        </div>
      </div>
    </div>
  );
}

export function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(end);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const t0 = performance.now();
        const dur = 850;
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(end * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}
