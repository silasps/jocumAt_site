'use client'

import { useT } from '@/lib/language'

const PLATFORM_COLORS: Record<string, string> = {
  YouTube: '#FF0000',
  Instagram: '#E1306C',
  Facebook: '#1877F2',
}

export function MediaSection() {
  const t = useT()

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              {t.media.overline}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#F5F0E8]"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {t.media.title}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {t.media.items.map((item) => {
            const accentColor = PLATFORM_COLORS[item.platform] ?? '#FF6B35'
            return (
              <a
                key={item.platform}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-lift flex flex-col bg-[#0d0d0d] border border-[#1e1e1e] rounded-2xl p-7 gap-5 transition-colors"
                style={{ '--accent': accentColor } as React.CSSProperties}
              >
                {/* Platform badge */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{ color: accentColor, background: `${accentColor}18`, border: `1px solid ${accentColor}30` }}
                  >
                    {item.platform}
                  </span>
                  <span className="text-[#3d3830] group-hover:text-[#F5F0E8] transition-colors text-lg">↗</span>
                </div>

                <div className="flex flex-col gap-1.5 flex-1">
                  <p
                    className="text-[#F5F0E8] font-bold text-lg group-hover:text-[#FF6B35] transition-colors"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {item.name}
                  </p>
                  <p className="text-[#8a8278] text-sm leading-relaxed">{item.desc}</p>
                </div>

                <span
                  className="text-sm font-semibold"
                  style={{ color: accentColor }}
                >
                  {item.cta} →
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
