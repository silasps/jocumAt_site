'use client'

import Image from 'next/image'
import { type BaseInfo } from '@/lib/sisgo-api'
import { useT } from '@/lib/language'

export function Footer({ info }: { info: BaseInfo | null }) {
  const year = new Date().getFullYear()
  const t = useT()

  return (
    <footer id="contato" className="bg-[#070707] border-t border-[#1a1a1a] px-5 sm:px-8 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 mb-14">

          {/* Brand column — spans 1 col on mobile, col-span on lg */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col gap-4">
            <Image
              src="/logo-jocumat.png"
              alt="JOCUM AT"
              width={110}
              height={30}
              className="h-7 w-auto object-contain"
              style={{ filter: 'brightness(0) invert(1)', opacity: 0.8 }}
            />
            <p className="text-[#8a8278] text-sm">{t.footer.tagline}</p>
            {info?.city && (
              <p className="text-[#3d3830] text-xs leading-relaxed">
                {t.footer.address}
              </p>
            )}
            {/* Socials */}
            <div className="flex items-center gap-3 mt-1">
              {[
                { label: 'YT', href: 'https://www.youtube.com/@cmjocum' },
                { label: 'IG', href: 'https://instagram.com/etedalmirante' },
                { label: 'FB', href: 'https://facebook.com/etedalmirante' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#111] border border-[#1e1e1e] flex items-center justify-center text-[#3d3830] hover:text-[#F5F0E8] hover:border-[#3d3830] transition-colors text-xs font-bold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {t.footer.columns.map((col) => (
            <div key={col.title}>
              <p
                className="text-[#F5F0E8] text-xs font-bold uppercase tracking-widest mb-4"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#8a8278] hover:text-[#F5F0E8] text-sm transition-colors break-all"
                      {...(link.href.startsWith('http') || link.href.startsWith('mailto')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[#3d3830] text-xs">
            © {year} {info?.name ?? 'JOCUM Almirante Tamandaré'} · {t.footer.rights}
          </p>
          <p className="text-[#3d3830] text-xs">
            {t.footer.managed}{' '}
            <a href="https://sisgo.app" target="_blank" rel="noopener noreferrer" className="hover:text-[#8a8278] transition-colors">
              SISGO
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
