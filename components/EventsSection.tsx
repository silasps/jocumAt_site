'use client'

import { type Event, formatDate, daysUntil, schoolTypeLabel } from '@/lib/sisgo-api'
import { useT } from '@/lib/language'

function CountdownBadge({ startsAt, todayLabel }: { startsAt: string; todayLabel: string }) {
  const days = daysUntil(startsAt)

  if (days === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B35] uppercase tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-pulse" />
        {todayLabel}
      </span>
    )
  }

  if (days <= 30) {
    return (
      <span className="text-xs font-semibold text-[#FF6B35]">
        {days}d
      </span>
    )
  }

  return <span className="text-xs text-[#8a8278]">{formatDate(startsAt)}</span>
}

function EventCard({ event, t }: { event: Event; t: ReturnType<typeof useT> }) {
  const days = daysUntil(event.starts_at)
  const isUrgent = days <= 30

  return (
    <a
      href={event.school_slug ? `#programas` : '#eventos'}
      className="group card-lift flex flex-col bg-[#111111] border border-[#262626] rounded-2xl overflow-hidden hover:border-[#FF6B35]/40 transition-colors"
    >
      <div className="relative h-44 sm:h-52 bg-[#181818] overflow-hidden">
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
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#050505]/80 backdrop-blur-sm text-[#FF6B35] text-xs font-bold uppercase tracking-wider rounded-full border border-[#FF6B35]/30">
          {schoolTypeLabel(event.school_type)}
        </span>
        {isUrgent && (
          <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full">
            {days === 0 ? t.events.today + '!' : `${days}d`}
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <p className="text-[#8a8278] text-xs mb-1">{event.class_name}</p>
          <h3
            className="text-[#F5F0E8] font-bold text-lg leading-tight group-hover:text-[#FF6B35] transition-colors"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {event.school_name}
          </h3>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#262626]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[#8a8278] text-xs">{t.events.starts}</span>
            <span className="text-[#F5F0E8] text-sm font-medium">{formatDate(event.starts_at)}</span>
          </div>
          <CountdownBadge startsAt={event.starts_at} todayLabel={t.events.today} />
        </div>

        <span className="text-[#FF6B35] text-sm font-semibold group-hover:underline mt-1">
          {t.events.join}
        </span>
      </div>
    </a>
  )
}

export function EventsSection({ events }: { events: Event[] }) {
  const t = useT()

  return (
    <section id="eventos" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t.events.overline}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] leading-tight"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {t.events.title}
          </h2>
          <p className="mt-3 text-[#8a8278] text-base max-w-md">
            {t.events.subtitle}
          </p>
        </div>

        {events.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((event) => (
              <EventCard key={event.id} event={event} t={t} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-[#111111] border border-[#262626] flex items-center justify-center mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <p className="text-[#8a8278] text-base">{t.events.empty}</p>
            <p className="text-[#3d3830] text-sm mt-1">{t.events.emptySub}</p>
          </div>
        )}

        <div className="mt-12 text-center">
          <a href="#programas" className="inline-flex items-center gap-2 text-[#8a8278] hover:text-[#F5F0E8] text-sm transition-colors">
            {t.events.seeAll}
          </a>
        </div>
      </div>
    </section>
  )
}
