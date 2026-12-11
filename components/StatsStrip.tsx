import { CountUp } from "./Reveal";
import { stats } from "./schoolData";

export function StatsStrip() {
  return (
    <section className="border-y border-slate-200 bg-[#FAF9F6] py-10 lg:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="grid gap-1.5">
              <span className="h-0.5 w-6 bg-[#C9972C]" />
              <span className="font-serif text-3xl font-medium tracking-tight text-[#0F2A4A] tabular-nums sm:text-4xl">
                <CountUp end={item.num} suffix={item.suffix} />
              </span>
              <span className="text-xs leading-relaxed text-[#475569]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
