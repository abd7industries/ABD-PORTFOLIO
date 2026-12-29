import { SKILL_GROUPS } from '../data/portfolioData';
import { SectionTraces } from './SectionTraces';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-b border-[#1E3354] bg-[#0F1B30]"
    >
      <SectionTraces variant="left" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <h2
              id="skills-heading"
              className="font-display text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl"
            >
              Skills
            </h2>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {SKILL_GROUPS.map((group, idx) => (
                <div
                  key={group.label}
                  className="chip-card rounded-xl p-5 transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[#1E3354] pb-3">
                    <h3 className="text-xs font-semibold tracking-[0.02em] text-[#67E8F9]">
                      {group.label}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        idx === 1
                          ? 'bg-[#2DD4BF] solder-dot-teal'
                          : 'bg-[#22D3EE] solder-dot'
                      }`}
                    />
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm font-medium text-[#E2E8F0]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
