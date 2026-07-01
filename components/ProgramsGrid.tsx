'use client'

import { type School, schoolTypeLabel } from '@/lib/sisgo-api'
import { useT } from '@/lib/language'

function SchoolCard({ school, learnMore }: { school: School; learnMore: string }) {
  const href = school.slug ? `/programas/${school.slug}` : `#programas`

  return (
    <a
      href={href}
      className="group card-lift flex flex-col bg-[#111111] border border-[#262626] rounded-2xl overflow-hidden hover:border-[#FF6B35]/30 transition-colors"
    >
      <div className="relative h-52 bg-[#181818] overflow-hidden">
        {school.hero_image_url ? (
          <img
            src={school.hero_image_url}
            alt={school.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #1a0f08, #0d0905)' }}
          >
            <span
              className="text-6xl font-bold text-[#FF6B35]/20"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {school.acronym ?? school.name.charAt(0)}
            </span>
          </div>
        )}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(255,107,53,0.15) 0%, transparent 60%)' }}
        />
      </div>

      <div className="p-5 flex flex-col gap-2 flex-1">
        <span className="text-[#FF6B35] text-xs font-bold uppercase tracking-wider">
          {schoolTypeLabel(school.school_type)}
        </span>
        <h3
          className="text-[#F5F0E8] font-bold text-lg leading-snug group-hover:text-[#FF6B35] transition-colors"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          {school.name}
        </h3>
        {school.subtitle && (
          <p className="text-[#8a8278] text-sm leading-relaxed line-clamp-2">{school.subtitle}</p>
        )}
        <span className="mt-auto pt-3 text-sm font-semibold text-[#FF6B35] group-hover:underline">
          {learnMore}
        </span>
      </div>
    </a>
  )
}

type Props = { schools: School[]; slug: string }

export function ProgramsGrid({ schools, slug }: Props) {
  const t = useT()

  return (
    <section id="programas" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="text-[#FF6B35] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              {t.programs.overline}
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F5F0E8] leading-tight"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {t.programs.title}
            </h2>
            <p className="mt-3 text-[#8a8278] text-base max-w-md">
              {t.programs.subtitle}
            </p>
          </div>
        </div>

        {schools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {schools.map((school) => (
              <SchoolCard key={school.slug ?? school.name} school={school} learnMore={t.programs.learnMore} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-[#8a8278]">
            <p>{t.programs.empty}</p>
          </div>
        )}
      </div>
    </section>
  )
}
