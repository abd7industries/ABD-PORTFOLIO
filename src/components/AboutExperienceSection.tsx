import { EXPERIENCE, PROFILE } from '../data/portfolioData';
import { HowIWorkSection } from './HowIWorkSection';
import { SectionTraces } from './SectionTraces';

export function AboutExperienceSection() {
  return (
    <>
      {/* About — Navy B */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative overflow-hidden border-b border-[#1E3354] bg-[#0F1B30]"
      >
        <SectionTraces variant="right" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <h2
                id="about-heading"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl"
              >
                About
              </h2>
            </div>

            <div className="md:col-span-8">
              <p className="max-w-[65ch] text-base leading-[1.7] text-[#E2E8F0] md:text-lg">
                {PROFILE.aboutSummary}
              </p>

              <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#1E3354] pt-8 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium tracking-[0.02em] text-[#67E8F9]">
                    Education
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-white leading-relaxed">
                    {PROFILE.education.college}, {PROFILE.education.location}
                  </dd>
                  <dd className="mt-1 text-sm text-[#CBD5E1]">
                    {PROFILE.education.degree}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium tracking-[0.02em] text-[#2DD4BF]">
                    Duration
                  </dt>
                  <dd className="mt-1.5 font-mono text-sm font-medium tabular-nums text-white">
                    {PROFILE.education.period}
                  </dd>
                  <dd className="mt-1 text-sm text-[#CBD5E1]">
                    {PROFILE.education.stage}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* How I Work — Navy A */}
      <HowIWorkSection />

      {/* Experience with circuit-line timeline — Navy B */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="relative overflow-hidden border-b border-[#1E3354] bg-[#0F1B30]"
      >
        <SectionTraces variant="split" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <h2
                id="experience-heading"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl"
              >
                Experience
              </h2>
            </div>

            <div className="md:col-span-8">
              <div className="relative space-y-10 pl-8 sm:pl-10">
                {/* Vertical circuit-line timeline rail */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-[9px] top-2 w-[2px] bg-gradient-to-b from-[#22D3EE] via-[#14B8A6]/75 to-[#1E3354]"
                />

                {EXPERIENCE.map((item) => (
                  <article
                    key={`${item.company}-${item.role}`}
                    className="relative"
                  >
                    {/* Glowing solder-point node aligned with role heading */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#22D3EE]/70 bg-[#0F1B30] sm:-left-10"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#22D3EE] solder-dot" />
                    </span>

                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-white">
                        {item.role}{' '}
                        <span aria-hidden="true" className="mx-1.5 font-normal text-[#475569]">
                          ·
                        </span>{' '}
                        <span className="text-[#67E8F9]">{item.company}</span>
                      </h3>
                      <p className="font-mono text-xs tabular-nums text-[#94A3B8] shrink-0">
                        {item.period}
                      </p>
                    </div>

                    {/* Branching horizontal trace line + responsibility nodes */}
                    <ul className="relative mt-6 space-y-3 border-t border-[#1E3354] pt-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:space-y-0">
                      {item.responsibilities.map((task) => (
                        <li
                          key={task}
                          className="relative flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:block sm:rounded-lg sm:border sm:border-[#1E3354] sm:bg-[#122038]/80 sm:p-4"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF] solder-dot-teal sm:mb-2.5 sm:mt-0 sm:block"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
