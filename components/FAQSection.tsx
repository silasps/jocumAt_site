'use client'

import { useState } from 'react'
import { useT } from '@/lib/language'

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-[#1e1e1e]">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span
          className="text-[#F5F0E8] font-semibold text-base sm:text-lg pr-4"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          {q}
        </span>
        <span
          className="shrink-0 w-6 h-6 flex items-center justify-center text-[#FF6B35]"
          style={{
            transition: 'transform 0.25s ease',
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
          }}
          aria-hidden
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1.5" />
            <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? '300px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
        }}
      >
        <p className="text-[#8a8278] text-sm leading-relaxed pb-5">{a}</p>
      </div>
    </div>
  )
}

export function FAQSection() {
  const t = useT()
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#050505]">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 text-center">
          <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t.faq.overline}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#F5F0E8]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {t.faq.title}
          </h2>
        </div>

        <div className="border-t border-[#1e1e1e]">
          {t.faq.items.map((item, i) => (
            <FAQItem
              key={i}
              q={item.q}
              a={item.a}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
