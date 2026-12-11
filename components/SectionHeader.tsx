import { Reveal } from "./Reveal";

export function SectionHeader({
  kicker,
  title,
  highlight,
  desc,
}: {
  kicker: string;
  title: string;
  highlight?: string;
  desc?: string;
}) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : null;

  return (
    <Reveal className="mb-8 grid max-w-2xl gap-2.5">
      <div className="inline-grid grid-flow-col items-center justify-start gap-2.5">
        <span className="reveal-rule h-0.5 w-6 bg-[#C9972C]" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E1B22]">
          {kicker}
        </span>
      </div>
      <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#0F2A4A] sm:text-4xl">
        {parts ? (
          <>
            {parts[0]}
            <span className="relative inline-block">
              {highlight}
              <span
                aria-hidden="true"
                className="reveal-underline absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#9E1B22]"
              />
            </span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {desc && <p className="text-sm leading-relaxed text-[#475569] sm:text-base">{desc}</p>}
    </Reveal>
  );
}
