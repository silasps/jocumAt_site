'use client'

import { useT } from '@/lib/language'

export function JourneySection() {
  const t = useT()

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t.journey.overline}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] leading-tight"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {t.journey.title}
          </h2>
          <p className="mt-3 text-[#8a8278] text-base">{t.journey.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connector line — desktop only */}
          <div
            className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-px"
            style={{ background: 'linear-gradient(to right, transparent, #FF6B35, transparent)' }}
            aria-hidden
          />

          {t.journey.steps.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col bg-[#0d0d0d] border border-[#1e1e1e] rounded-2xl p-7 gap-5"
            >
              {/* Number */}
              <span
                className="text-6xl font-bold leading-none"
                style={{
                  fontFamily: 'var(--font-syne)',
                  background: 'linear-gradient(135deg, #FF6B35, #e05520)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {step.number}
              </span>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3
                    className="text-[#F5F0E8] font-bold text-lg"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {step.phase}
                  </h3>
                </div>
                <span className="inline-block text-xs font-semibold text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/20 px-2.5 py-1 rounded-full mb-3">
                  {step.duration}
                </span>
                <p className="text-[#8a8278] text-sm leading-relaxed">{step.desc}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-[#3d3830] border border-[#262626] px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
