'use client'

import { ETEDAnimation } from './ETEDAnimation'
import { useT } from '@/lib/language'

type Props = {
  videoSrc?: string
  posterSrc?: string
}

export function VideoHero({ videoSrc, posterSrc }: Props) {
  const t = useT()

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {videoSrc ? (
        <video
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #0d0905 0%, #1a0f08 40%, #050505 100%)' }}
          aria-hidden
        />
      )}

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,5,5,0.6) 0%, rgba(5,5,5,0.1) 40%, rgba(5,5,5,0.5) 70%, rgba(5,5,5,0.95) 100%)',
        }}
        aria-hidden
      />

      <div className="grain absolute inset-0 pointer-events-none" style={{ opacity: 0.04 }} aria-hidden />

      <div className="relative z-10 flex flex-col items-center text-center px-5 sm:px-8 max-w-4xl mx-auto">
        <p
          className="text-[#FF6B35] text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-6"
          style={{ animation: 'fadeUp 0.6s ease forwards', animationDelay: '100ms', opacity: 0 }}
        >
          {t.hero.overline}
        </p>

        <ETEDAnimation />

        <h1
          className="mt-4 sm:mt-6 text-[clamp(1.1rem,3vw,1.6rem)] text-[#F5F0E8]/80 font-light max-w-xl leading-relaxed"
          style={{ animation: 'fadeUp 0.7s ease forwards', animationDelay: '700ms', opacity: 0, fontFamily: 'var(--font-inter)' }}
        >
          {t.hero.acronymFull}
        </h1>

        <p
          className="mt-3 text-[clamp(0.85rem,2vw,1rem)] text-[#8a8278] max-w-md leading-relaxed"
          style={{ animation: 'fadeUp 0.7s ease forwards', animationDelay: '850ms', opacity: 0 }}
        >
          {t.hero.tagline.split('\n').map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </p>

        <div
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3"
          style={{ animation: 'fadeUp 0.7s ease forwards', animationDelay: '1000ms', opacity: 0 }}
        >
          <a
            href="#eventos"
            className="inline-flex items-center bg-[#FF6B35] hover:bg-[#e05520] text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:scale-105 text-sm sm:text-base"
          >
            {t.hero.ctaPrimary}
          </a>
          <a
            href="#programas"
            className="inline-flex items-center text-[#F5F0E8]/70 hover:text-[#F5F0E8] font-medium px-5 py-3.5 rounded-full border border-[#F5F0E8]/20 hover:border-[#F5F0E8]/40 transition-all text-sm sm:text-base"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ animation: 'fadeUp 0.6s ease forwards, scrollBounce 2s ease-in-out 1.5s infinite', opacity: 0 }}
        aria-hidden
      >
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#8a8278]/60" />
        <div className="w-1 h-1 rounded-full bg-[#8a8278]/60" />
      </div>
    </section>
  )
}
