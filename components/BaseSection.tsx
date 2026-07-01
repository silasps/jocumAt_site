'use client'

import { useT } from '@/lib/language'

export function BaseSection() {
  const t = useT()

  return (
    <section id="nossa-base" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left */}
          <div>
            <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-4">
              {t.base.overline}
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] leading-tight mb-5"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {t.base.title}
            </h2>
            <p className="text-[#8a8278] text-base leading-relaxed mb-6">{t.base.desc}</p>
            <p
              className="text-[#F5F0E8]/50 text-sm italic border-l-2 border-[#FF6B35]/40 pl-4"
              style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.1rem' }}
            >
              {t.base.lema}
            </p>
          </div>

          {/* Right — stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
            {t.base.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#0d0d0d] border border-[#1e1e1e] rounded-2xl p-5 flex flex-col gap-1"
              >
                <span
                  className="text-2xl sm:text-3xl font-bold text-[#FF6B35] leading-none"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {stat.value}
                </span>
                <span className="text-[#8a8278] text-xs leading-snug">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
