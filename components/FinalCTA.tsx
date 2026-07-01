'use client'

import { useT } from '@/lib/language'

export function FinalCTA() {
  const t = useT()

  return (
    <section className="relative py-28 sm:py-36 px-5 sm:px-8 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #0d0905 0%, #1a0f08 50%, #050505 100%)' }}
        aria-hidden
      />
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(255,107,53,0.12) 0%, transparent 70%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Large dramatic text */}
        <h2
          className="leading-[0.9] mb-8 select-none"
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(4rem, 14vw, 11rem)',
            fontWeight: 800,
            color: '#F5F0E8',
          }}
        >
          {t.finalCta.line1}<br />
          <span style={{ color: '#FF6B35' }}>{t.finalCta.line2}</span>
        </h2>

        <p className="text-[#8a8278] text-base sm:text-lg max-w-md mx-auto leading-relaxed mb-10">
          {t.finalCta.sub}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#inscricao"
            className="inline-flex items-center justify-center text-white font-bold px-8 py-4 rounded-full text-base transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #e05520)' }}
          >
            {t.finalCta.cta}
          </a>
          <a
            href={`https://wa.me/5541995620699`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-[#F5F0E8]/60 hover:text-[#F5F0E8] font-medium text-sm transition-colors"
          >
            {t.finalCta.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  )
}
