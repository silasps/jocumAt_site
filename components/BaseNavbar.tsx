'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import Image from 'next/image'
import { useLang, useT, NAV_HREFS, NAV_CTA_HREF, type Lang } from '@/lib/language'

const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: 'pt', label: 'PT', flag: '🇧🇷' },
  { code: 'en', label: 'EN', flag: '🇺🇸' },
  { code: 'es', label: 'ES', flag: '🇪🇸' },
]

export function BaseNavbar({ baseName }: { baseName: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null)
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null)
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { lang, setLang } = useLang()
  const t = useT()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = useCallback(() => {
    setClosing(true)
    setTimeout(() => { setMenuOpen(false); setClosing(false); setMobileExpanded(null) }, 280)
  }, [])

  const toggleMenu = () => menuOpen ? closeMenu() : setMenuOpen(true)

  const handleNavClick = (href: string) => {
    closeMenu()
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  // Dropdown hover handlers with delay to prevent accidental close
  const openDropdown = (i: number) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current)
    setActiveDropdown(i)
  }
  const closeDropdown = () => {
    dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 120)
  }
  const stayOpen = () => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current)
  }

  const isOpen = menuOpen && !closing

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          transition: 'background 0.45s ease, border-color 0.45s ease, box-shadow 0.45s ease, backdrop-filter 0.45s ease',
          background: scrolled || menuOpen ? 'rgba(5, 5, 5, 0.95)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(20px) saturate(1.4)' : 'none',
          WebkitBackdropFilter: scrolled || menuOpen ? 'blur(20px) saturate(1.4)' : 'none',
          borderBottom: scrolled || menuOpen ? '1px solid rgba(38,38,38,0.8)' : '1px solid transparent',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.35)' : 'none',
        }}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-[70px] flex items-center justify-between gap-4">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center shrink-0"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          >
            <Image
              src="/logo-jocumat.png"
              alt="JOCUM Almirante Tamandaré"
              width={130}
              height={36}
              className="h-8 w-auto object-contain"
              priority
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </a>

          {/* Desktop mega menu */}
          <div className="hidden lg:flex items-center gap-1">
            {t.nav.menu.map((group, gi) => (
              <div
                key={gi}
                className="relative"
                onMouseEnter={() => openDropdown(gi)}
                onMouseLeave={closeDropdown}
              >
                <button
                  className="flex items-center gap-1 px-3 py-2 text-sm rounded-lg transition-colors"
                  style={{ color: activeDropdown === gi ? '#F5F0E8' : '#8a8278' }}
                >
                  {group.label}
                  <svg
                    width="10" height="6" viewBox="0 0 10 6" fill="none"
                    style={{ transition: 'transform 0.2s ease', transform: activeDropdown === gi ? 'rotate(180deg)' : 'none' }}
                  >
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {/* Dropdown panel */}
                <div
                  className="nav-dropdown absolute top-full left-0 pt-2 min-w-[220px]"
                  style={{ visibility: activeDropdown === gi ? 'visible' : 'hidden', pointerEvents: activeDropdown === gi ? 'auto' : 'none' }}
                  onMouseEnter={stayOpen}
                  onMouseLeave={closeDropdown}
                >
                  <div
                    className="rounded-xl p-1.5 flex flex-col gap-0.5"
                    style={{
                      background: 'rgba(13,13,13,0.98)',
                      border: '1px solid rgba(38,38,38,0.9)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                      backdropFilter: 'blur(16px)',
                    }}
                  >
                    {group.items.map((item, ii) => (
                      <a
                        key={ii}
                        href={NAV_HREFS[gi][ii]}
                        onClick={(e) => { e.preventDefault(); setActiveDropdown(null); handleNavClick(NAV_HREFS[gi][ii]) }}
                        className="flex flex-col px-3 py-2.5 rounded-lg transition-colors hover:bg-[#1a1a1a] group/item"
                      >
                        <span className="text-[#F5F0E8] text-sm font-medium group-hover/item:text-[#FF6B35] transition-colors">
                          {item.label}
                        </span>
                        <span className="text-[#3d3830] text-xs mt-0.5">{item.sub}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">

            {/* Language switcher — desktop */}
            <div
              className="hidden md:flex items-center gap-0.5 rounded-full px-1 py-0.5"
              style={{ background: 'rgba(17,17,17,0.8)', border: '1px solid rgba(38,38,38,0.8)' }}
            >
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all"
                  style={{
                    background: lang === l.code ? '#FF6B35' : 'transparent',
                    color: lang === l.code ? '#fff' : '#8a8278',
                  }}
                >
                  <span>{l.flag}</span><span>{l.label}</span>
                </button>
              ))}
            </div>

            {/* Contribute — desktop */}
            <a
              href="#contato"
              className="hidden lg:inline-flex items-center text-[#8a8278] hover:text-[#F5F0E8] text-sm font-medium px-4 py-2 rounded-full border border-[#262626] hover:border-[#3d3830] transition-all"
            >
              {t.nav.contribute}
            </a>

            {/* CTA — desktop */}
            <a
              href={NAV_CTA_HREF}
              className="hidden sm:inline-flex items-center text-white text-sm font-bold px-5 py-2 rounded-full transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FF6B35, #e05520)' }}
            >
              {t.nav.cta}
            </a>

            {/* Hamburger — mobile */}
            <button
              onClick={toggleMenu}
              className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-[5px]"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
            >
              {[
                isOpen ? 'translateY(7px) rotate(45deg)' : 'none',
                undefined,
                isOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
              ].map((transform, i) => (
                <span
                  key={i}
                  style={{
                    display: 'block', width: 22, height: 2,
                    background: '#F5F0E8', borderRadius: 2,
                    transition: i === 1 ? 'opacity 0.2s ease' : 'transform 0.3s ease',
                    opacity: i === 1 && isOpen ? 0 : 1,
                    transform: transform ?? 'none',
                  }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile fullscreen menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col lg:hidden"
          style={{
            background: 'rgba(5, 5, 5, 0.98)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            animation: `${closing ? 'menuSlideUp' : 'menuSlideDown'} 0.3s ease forwards`,
          }}
        >
          <div style={{ height: 70 }} />

          <div className="flex flex-col px-6 pt-4 pb-8 flex-1 overflow-y-auto">
            {/* Nav groups with accordion */}
            <div className="flex flex-col gap-0">
              {t.nav.menu.map((group, gi) => (
                <div key={gi} className="border-b border-[#1a1a1a]">
                  <button
                    onClick={() => setMobileExpanded(mobileExpanded === gi ? null : gi)}
                    className="w-full flex items-center justify-between py-4"
                  >
                    <span
                      className="text-2xl font-bold"
                      style={{
                        fontFamily: 'var(--font-space-grotesk)',
                        color: mobileExpanded === gi ? '#FF6B35' : '#F5F0E8',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {group.label}
                    </span>
                    <span
                      style={{
                        color: '#3d3830', fontSize: 18,
                        transition: 'transform 0.25s ease',
                        transform: mobileExpanded === gi ? 'rotate(45deg)' : 'none',
                      }}
                    >
                      +
                    </span>
                  </button>

                  {/* Sub-items */}
                  <div
                    style={{
                      maxHeight: mobileExpanded === gi ? '300px' : '0',
                      overflow: 'hidden',
                      transition: 'max-height 0.3s ease',
                    }}
                  >
                    <div className="pb-3 flex flex-col gap-0.5">
                      {group.items.map((item, ii) => (
                        <a
                          key={ii}
                          href={NAV_HREFS[gi][ii]}
                          onClick={(e) => { e.preventDefault(); handleNavClick(NAV_HREFS[gi][ii]) }}
                          className="flex items-center gap-2 px-2 py-2.5 rounded-lg hover:bg-[#111] transition-colors"
                          style={{ animation: `linkFadeIn 0.3s ease forwards`, animationDelay: `${ii * 40}ms`, opacity: 0 }}
                        >
                          <span className="text-[#F5F0E8] text-base font-medium">{item.label}</span>
                          <span className="text-[#3d3830] text-xs ml-auto">{item.sub}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom */}
            <div className="mt-6 flex flex-col gap-4">
              {/* Language */}
              <div className="flex items-center gap-2">
                <span className="text-[#3d3830] text-xs uppercase tracking-widest mr-1">Idioma</span>
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold border transition-all"
                    style={{
                      background: lang === l.code ? '#FF6B35' : 'transparent',
                      borderColor: lang === l.code ? '#FF6B35' : '#262626',
                      color: lang === l.code ? '#fff' : '#8a8278',
                    }}
                  >
                    {l.flag} {l.label}
                  </button>
                ))}
              </div>

              {/* CTA */}
              <a
                href={NAV_CTA_HREF}
                onClick={(e) => { e.preventDefault(); handleNavClick(NAV_CTA_HREF) }}
                className="flex items-center justify-center text-white font-bold text-base py-4 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, #FF6B35, #e05520)' }}
              >
                {t.nav.cta}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
