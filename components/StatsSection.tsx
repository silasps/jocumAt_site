'use client'

import { useEffect, useRef, useState } from 'react'
import { useT } from '@/lib/language'

function AnimatedNumber({ display, suffix }: { display: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={ref} className={`transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      {display}{suffix}
    </span>
  )
}

export function StatsSection() {
  const t = useT()

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-[#0a0a0a] border-y border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t.stats.overline}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#F5F0E8]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {t.stats.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {t.stats.items.map((stat, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#FF6B35] leading-none"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                <AnimatedNumber display={stat.value} suffix="" />
              </div>
              <p className="text-[#8a8278] text-sm leading-snug">{stat.label}</p>
              <div className="w-8 h-0.5 bg-[#FF6B35]/40 mt-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
