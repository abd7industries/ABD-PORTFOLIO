import { useState } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { CircuitLines } from './CircuitLines';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden hero-backdrop border-b border-[#1E3354]"
    >
      <CircuitLines />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10">
          {/* Primary typography column */}
          <div className="order-2 md:order-1 md:col-span-7 animate-soft-rise">
            <p className="mb-4 font-sans text-sm font-medium tracking-[0.01em] text-[#67E8F9]">
              {PROFILE.heroKicker}
            </p>

            <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-5 max-w-xl text-[clamp(1.2rem,2.4vw,1.65rem)] font-medium leading-[1.35] tracking-[-0.015em] text-[#E2E8F0] [text-wrap:balance]">
              {PROFILE.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md accent-gradient px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(34,211,238,0.45)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#2C4A75] bg-[#101E34]/85 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-[#22D3EE] hover:text-[#67E8F9] hover:bg-[#132541] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <Mail className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Portrait column with neat circular crop and soft cyan glow */}
          <div className="order-1 md:order-2 md:col-span-5 flex justify-center md:justify-end animate-soft-rise-delay">
            <div className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-84 lg:w-84">
              {/* Soft cyan ambient glow halo behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-7 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.3)_0%,rgba(20,184,166,0.16)_46%,transparent_72%)] blur-xl"
              />

              {/* Outer fine concentric hardware compass ring */}
              <svg
                viewBox="0 0 360 360"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
              >
                <defs>
                  <linearGradient id="ring-cyan-teal" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#2DD4BF" />
                  </linearGradient>
                </defs>
                <circle
                  cx="180"
                  cy="180"
                  r="172"
                  stroke="#1E3354"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 180 8 A 172 172 0 0 1 334 106"
                  stroke="url(#ring-cyan-teal)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M 180 352 A 172 172 0 0 1 26 254"
                  stroke="#14B8A6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.75"
                />
                <circle cx="180" cy="8" r="3.5" fill="#22D3EE" />
                <circle cx="334" cy="106" r="3" fill="#0A1120" stroke="#2DD4BF" strokeWidth="1.5" />
                <circle cx="180" cy="352" r="2.8" fill="#0A1120" stroke="#22D3EE" strokeWidth="1.4" />
              </svg>

              {/* Circular portrait aperture (face completely unchanged) */}
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#22D3EE]/55 bg-[#0F1B30] portrait-cyan-glow">
                {!imageError ? (
                  <img
                    src={PROFILE.photoPath}
                    alt={PROFILE.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-[50%_24%] scale-[1.18]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#122038] text-4xl font-display font-semibold text-white">
                    A
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
