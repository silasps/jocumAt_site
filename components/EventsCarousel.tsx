'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { type Event, formatDate, daysUntil, schoolTypeLabel } from '@/lib/sisgo-api'
import { useT } from '@/lib/language'

function EventCard({ event, t }: { event: Event; t: ReturnType<typeof useT> }) {
  const days = daysUntil(event.starts_at)
  const isUrgent = days <= 30

  return (
    <a
      href="#eventos"
      className="card-lift flex flex-col bg-[#0d0d0d] border border-[#1e1e1e] rounded-2xl overflow-hidden hover:border-[#FF6B35]/40 transition-colors h-full"
    >
      {/* Image */}
      <div className="relative h-48 bg-[#181818] overflow-hidden shrink-0">
        {event.hero_image_url ? (
          <img
            src={event.hero_image_url}
            alt={event.school_name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #1a0f08, #0d0905)' }}
          >
            <span className="text-5xl opacity-20">✦</span>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,13,13,0.8) 0%, transparent 50%)' }} />
        {/* Type badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#050505]/80 backdrop-blur-sm text-[#FF6B35] text-xs font-bold uppercase tracking-wider rounded-full border border-[#FF6B35]/30">
          {schoolTypeLabel(event.school_type)}
        </span>
        {/* Countdown badge */}
        {isUrgent && (
          <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full">
            {days === 0 ? `${t.events.today}!` : `${days}d`}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <p className="text-[#3d3830] text-xs mb-1">{event.class_name}</p>
          <h3
            className="text-[#F5F0E8] font-bold text-base leading-snug"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {event.school_name}
          </h3>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-[#1e1e1e]">
          <div>
            <p className="text-[#3d3830] text-xs">{t.events.starts}</p>
            <p className="text-[#F5F0E8] text-sm font-semibold">{formatDate(event.starts_at)}</p>
          </div>
          <span className="text-[#FF6B35] text-sm font-semibold">{t.events.join}</span>
        </div>
      </div>
    </a>
  )
}

function ArrowButton({ dir, onClick, visible }: { dir: 'left' | 'right'; onClick: () => void; visible: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-hidden={!visible}
      className="absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full transition-all"
      style={{
        [dir === 'left' ? 'left' : 'right']: '-20px',
        background: 'rgba(13,13,13,0.95)',
        border: '1px solid rgba(38,38,38,0.9)',
        color: '#F5F0E8',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.2s ease, border-color 0.2s ease, color 0.2s ease',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#FF6B35'; (e.currentTarget as HTMLElement).style.color = '#FF6B35' }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(38,38,38,0.9)'; (e.currentTarget as HTMLElement).style.color = '#F5F0E8' }}
    >
      {dir === 'left' ? '←' : '→'}
    </button>
  )
}

export function EventsCarousel({ events }: { events: Event[] }) {
  const t = useT()
  const trackRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const updateArrows = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateArrows()
    el.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => { el.removeEventListener('scroll', updateArrows); window.removeEventListener('resize', updateArrows) }
  }, [updateArrows, events])

  const scroll = (dir: 'left' | 'right') => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    const gap = 20
    const amount = (card?.offsetWidth ?? 300) + gap
    el.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' })
  }

  return (
    <section id="eventos" className="py-20 sm:py-28 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">{t.events.overline}</p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] leading-tight"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {t.events.title}
            </h2>
            <p className="mt-2 text-[#8a8278] text-base max-w-md">{t.events.subtitle}</p>
          </div>
          <a
            href="#programas"
            className="shrink-0 text-[#8a8278] hover:text-[#F5F0E8] text-sm transition-colors whitespace-nowrap"
          >
            {t.events.seeAll}
          </a>
        </div>

        {events.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-[#111] border border-[#262626] flex items-center justify-center mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <p className="text-[#8a8278]">{t.events.empty}</p>
            <p className="text-[#3d3830] text-sm mt-1">{t.events.emptySub}</p>
          </div>
        ) : (
          <div className="relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-4 w-8 z-10 pointer-events-none hidden sm:block"
              style={{ background: 'linear-gradient(to right, #050505, transparent)' }} />
            <div className="absolute right-0 top-0 bottom-4 w-8 z-10 pointer-events-none hidden sm:block"
              style={{ background: 'linear-gradient(to left, #050505, transparent)' }} />

            {/* Arrows */}
            <ArrowButton dir="left" onClick={() => scroll('left')} visible={canLeft} />
            <ArrowButton dir="right" onClick={() => scroll('right')} visible={canRight} />

            {/* Track */}
            <div
              ref={trackRef}
              className="carousel-track flex gap-5 pb-4"
            >
              {events.map((event) => (
                <div key={event.id} data-card className="carousel-card shrink-0">
                  <EventCard event={event} t={t} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
