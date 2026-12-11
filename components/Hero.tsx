import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { SlotRoller } from "./Reveal";
import { heroTaglines, photos, school } from "./schoolData";

export function Hero() {
  return (
    <section id="home" className="overflow-x-clip bg-white py-14 lg:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="min-w-0 grid justify-items-start gap-5 lg:col-span-6">
          <div className="hero-stagger-1 grid gap-2">
            <div className="inline-grid grid-flow-col items-center justify-start gap-2.5">
              <span className="h-0.5 w-6 bg-[#C9972C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E1B22]">
                {school.estd} • Jawalakhel, Lalitpur
              </span>
            </div>
            <div className="flex items-center gap-2 border-l-2 border-[#C9972C] pl-2.5">
              <SlotRoller items={heroTaglines} />
            </div>
          </div>

          <h1 className="font-serif text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#0F2A4A] sm:text-4xl lg:text-[42px]">
            <span className="block overflow-hidden pb-1 -mb-1">
              <span className="hero-line-1">Disciplined schooling</span>
            </span>
            <span className="block overflow-hidden pb-1 -mb-1">
              <span className="hero-line-2">
                and{" "}
                <span className="relative inline-block">
                  academic excellence
                  <span
                    aria-hidden="true"
                    className="hero-underline absolute inset-x-0 -bottom-0.5 h-[2.5px] bg-[#9E1B22]"
                  />
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-1 -mb-1">
              <span className="hero-line-3">in the heart of Lalitpur.</span>
            </span>
          </h1>

          <p className="hero-stagger-3 max-w-lg text-base leading-relaxed text-[#475569]">
            Over 1,250 students from Playgroup to Grade 12 ({school.nebCode}) mentored through Montessori early years, SEE excellence, and four +2 streams.
          </p>

          <div className="hero-stagger-4 flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#apply"
              className="rounded-[2px] bg-[#9E1B22] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#C42B33]"
            >
              Admission Inquiry
            </a>
            <a
              href="#academics"
              className="group inline-flex items-center gap-2 rounded-[2px] border border-[#1B4374] px-5 py-2.5 text-sm font-medium text-[#1B4374] transition-colors hover:bg-[#F5F8FC]"
            >
              Explore Programs
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="grid gap-3">
            <div className="aspect-[4/3] overflow-hidden bg-[#FAF9F6]">
              <Image
                src={photos.campus}
                alt="Sagarmatha Vidya Sadan classroom wing in Jawalakhel, Lalitpur"
                width={1280}
                height={720}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2.5 text-xs text-[#475569]">
              <span className="font-medium text-[#0F2A4A]">
                Academic Wing • Morning Learning Session
              </span>
              <span>Jawalakhel, Lalitpur</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
