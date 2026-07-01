'use client'

import { useT } from '@/lib/language'

const PILLAR_ICONS = ['📖', '🌍', '🤝', '✈️']

export function MissionSection() {
  const t = useT()

  return (
    <section id="missao" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-4">
              {t.mission.overline}
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] leading-tight mb-6"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {t.mission.title}<br />
              <span className="text-[#FF6B35]">{t.mission.titleAccent}</span>
            </h2>
            <p className="text-[#8a8278] text-base leading-relaxed mb-5">{t.mission.p1}</p>
            <p className="text-[#8a8278] text-base leading-relaxed mb-8">{t.mission.p2}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#eventos"
                className="inline-flex items-center justify-center bg-[#FF6B35] hover:bg-[#e05520] text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 text-sm"
              >
                {t.mission.cta}
              </a>
              <a
                href="https://jocum.org.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-[#F5F0E8]/70 hover:text-[#F5F0E8] font-medium px-6 py-3 rounded-full border border-[#262626] hover:border-[#3d3830] transition-colors text-sm"
              >
                {t.mission.ctaLink}
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-3">
              {t.mission.pillars.map((label, i) => (
                <div
                  key={label}
                  className="bg-[#111111] border border-[#262626] rounded-2xl p-6 flex flex-col gap-3"
                >
                  <span className="text-3xl">{PILLAR_ICONS[i]}</span>
                  <p className="text-[#F5F0E8] font-semibold text-sm leading-snug" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div
              className="absolute -inset-8 -z-10 rounded-3xl opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(ellipse at center, #FF6B35, transparent 70%)' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
