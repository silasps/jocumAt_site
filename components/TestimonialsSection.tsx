'use client'

import { useT } from '@/lib/language'

export function TestimonialsSection() {
  const t = useT()

  return (
    <section id="depoimentos" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#0a0a0a] border-y border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t.testimonials.overline}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#F5F0E8]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {t.testimonials.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.testimonials.items.map((item) => (
            <div
              key={item.author}
              className="relative bg-[#0d0d0d] border border-[#1e1e1e] rounded-2xl p-8 flex flex-col gap-5"
            >
              {/* Quote mark */}
              <span
                className="text-7xl leading-none text-[#FF6B35]/20 font-serif absolute top-4 right-6"
                aria-hidden
              >
                "
              </span>

              <blockquote
                className="text-[#F5F0E8]/90 text-lg sm:text-xl leading-relaxed relative z-10"
                style={{ fontFamily: 'var(--font-caveat)', fontSize: 'clamp(1.1rem, 2vw, 1.35rem)' }}
              >
                "{item.quote}"
              </blockquote>

              <div className="mt-auto flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full bg-[#FF6B35]/20 flex items-center justify-center text-[#FF6B35] text-sm font-bold shrink-0"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {item.author.charAt(0)}
                </div>
                <div>
                  <p className="text-[#F5F0E8] text-sm font-semibold">{item.author}</p>
                  <p className="text-[#8a8278] text-xs">
                    {item.role}
                    {'ref' in item && item.ref ? ` · ${item.ref}` : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
