import { Cpu, Users, Wrench } from 'lucide-react';
import { HOW_I_WORK, HowIWorkItem } from '../data/portfolioData';
import { SectionTraces } from './SectionTraces';

const ICONS: Record<HowIWorkItem['id'], typeof Wrench> = {
  ownership: Wrench,
  ai: Cpu,
  team: Users,
};

export function HowIWorkSection() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="relative overflow-hidden border-b border-[#1E3354] bg-[#0A1120]"
    >
      <SectionTraces variant="left" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
        <div className="max-w-xl">
          <h2
            id="how-i-work-heading"
            className="font-display text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl"
          >
            How I Work
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_I_WORK.map((item, idx) => {
            const Icon = ICONS[item.id];
            const isTeal = idx === 1;

            return (
              <article
                key={item.id}
                className="chip-card flex flex-col justify-between rounded-xl p-6 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#243B61] bg-[#0B1528] text-[#22D3EE]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isTeal
                          ? 'bg-[#2DD4BF] solder-dot-teal'
                          : 'bg-[#22D3EE] solder-dot'
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 font-display text-lg font-semibold tracking-[-0.015em] text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
