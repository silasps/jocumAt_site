'use client'

import { useT } from '@/lib/language'

export function PathwaysSection() {
  const t = useT()

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-[#0a0a0a] border-y border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t.pathways.overline}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] leading-tight"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {t.pathways.title}
          </h2>
          <p className="mt-3 text-[#8a8278] text-base">{t.pathways.subtitle}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.pathways.items.map((item, i) => (
            <a
              key={i}
              href="#programas"
              className="group card-lift flex flex-col bg-[#0d0d0d] border border-[#1e1e1e] hover:border-[#FF6B35]/40 rounded-2xl p-7 gap-4 transition-colors"
            >
              {/* Icon */}
              <span className="text-4xl">{item.icon}</span>

              {/* Divider like ywamkona */}
              <div className="w-8 h-px bg-[#262626] group-hover:bg-[#FF6B35]/60 transition-colors" />

              <div className="flex flex-col gap-1.5 flex-1">
                <h3
                  className="text-[#F5F0E8] font-bold text-lg leading-snug group-hover:text-[#FF6B35] transition-colors"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {item.name}
                </h3>
                <p className="text-[#8a8278] text-sm leading-relaxed">{item.tagline}</p>
              </div>

              <span className="text-[#FF6B35] text-sm font-semibold mt-auto group-hover:underline">
                {t.pathways.cta}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
