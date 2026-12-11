import Image from "next/image";
import {
  AcademicCapIcon,
  BeakerIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { pillars, photos, school } from "./schoolData";

const pillarIcons = [AcademicCapIcon, UserGroupIcon, ShieldCheckIcon, BeakerIcon];

export function PrincipalEthos() {
  return (
    <section id="about" className="overflow-x-clip bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Principal's Foreword"
          title="Building confident, grounded learners since 2055 B.S."
          highlight="grounded learners"
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal variant="image" className="lg:col-span-6">
            <figure className="overflow-hidden">
              <div className="aspect-[5/4] overflow-hidden bg-[#FAF9F6]">
                <Image
                  src={photos.students}
                  alt={`Sagarmatha Vidya Sadan students and faculty — Principal ${school.principal}`}
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#475569]">
                <span className="font-serif text-base font-medium text-[#0F2A4A]">
                  {school.principal}
                </span>
                <span>Principal • Jawalakhel, Lalitpur</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="grid gap-6 lg:col-span-6">
            <blockquote className="relative bg-[#FAF9F6] p-5 sm:p-7 lg:-ml-12 lg:z-10">
              <span
                aria-hidden="true"
                className="reveal-rule-y absolute inset-y-5 left-5 w-0.5 bg-[#9E1B22] sm:inset-y-7 sm:left-7"
              />
              <p className="reveal-quote-1 pl-4 font-serif text-lg leading-relaxed text-[#0F2A4A] sm:text-xl">
                “For nearly three decades, Sagarmatha Vidya Sadan has partnered with families across Lalitpur and Kathmandu to provide steady, community-centered, and high-standard education.”
              </p>
            </blockquote>

            <p className="reveal-quote-2 text-sm leading-relaxed text-[#475569]">
              Our goal goes beyond exam scores. From Montessori early years to NEB Grade 12, our 82+ educators emphasize daily attendance, personal mentorship, clear moral values, and practical curiosity in science, technology, and culture.
            </p>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {pillars.map((item, idx) => {
                const Icon = pillarIcons[idx] ?? AcademicCapIcon;
                return (
                  <div
                    key={item.title}
                    className="grid grid-cols-[auto_1fr] items-start gap-3.5 py-3.5"
                  >
                    <Icon className="mt-0.5 h-5 w-5 text-[#1B4374]" />
                    <div className="grid gap-0.5">
                      <h3 className="text-sm font-semibold text-[#0F2A4A]">{item.title}</h3>
                      <p className="text-xs leading-relaxed text-[#475569]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
