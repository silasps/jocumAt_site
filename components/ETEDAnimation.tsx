'use client'

import { useEffect, useRef, useState } from 'react'
import { useLang, ETED_BASES } from '@/lib/language'

// ── Tipos ────────────────────────────────────────────────────────────────────
type Style = 'grotesk' | 'rounded' | 'tech' | 'accent'
type Palette = { fonts: string[]; weights: number[]; style: Style }

// ── Paletas exatas do site de referência ────────────────────────────────────
const PALETTES: Record<string, Palette> = {
  modern: {
    style: 'grotesk',
    fonts: [
      'var(--font-syne)',
      'var(--font-space-grotesk)',
      'var(--font-instrument-sans)',
      'var(--font-urbanist)',
      'var(--font-manrope)',
      'var(--font-sora)',
    ],
    weights: [600, 700, 800],
  },
  rounded: {
    style: 'rounded',
    fonts: [
      'var(--font-unbounded)',
      'var(--font-gabarito)',
      'var(--font-red-hat-display)',
      'var(--font-onest)',
      'var(--font-urbanist)',
    ],
    weights: [700, 800, 900],
  },
  tech: {
    style: 'tech',
    fonts: [
      'var(--font-inter-tight)',
      'var(--font-space-grotesk)',
      'var(--font-sora)',
      'var(--font-instrument-sans)',
      'var(--font-urbanist)',
    ],
    weights: [500, 600, 700, 800],
  },
}

const ACCENT: Palette = {
  style: 'accent',
  fonts: ['var(--font-kalam)', 'var(--font-caveat)'],
  weights: [600, 700],
}

const PALETTE_KEYS = Object.keys(PALETTES)
const SWAP_INTERVAL  = 400   // ms entre cada troca (igual ao --swap-interval original)
const PALETTE_SWAPS  = 10    // trocas antes de mudar de paleta
const ACCENT_CHANCE  = 0.22  // 22% de chance de usar fonte cursiva

// BASE é dinâmico por idioma — ver useLang() no componente

// ── Helpers ──────────────────────────────────────────────────────────────────
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)]
const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min

function rotFor(style: Style): number {
  if (style === 'rounded' || style === 'accent') return rand(-6, 6)
  if (style === 'grotesk') return rand(-3, 3)
  return rand(-2, 2) // tech
}

function spacingFor(style: Style): string {
  if (style === 'grotesk') return '-0.012em'
  if (style === 'rounded') return '0.006em'
  if (style === 'tech') return '0.01em'
  return '0'
}

// ── Estado por letra ─────────────────────────────────────────────────────────
type Letter = {
  font: string
  weight: number
  style: Style
  rot: number
  char: string
  swapping: boolean
}

// Estado estável para SSR — valores fixos, sem Math.random()
function stableLetters(base: string[]): Letter[] {
  const fonts = ['var(--font-caveat)', 'var(--font-kalam)', 'var(--font-red-hat-display)', 'var(--font-onest)']
  return base.map((b, i) => ({
    font: fonts[i % fonts.length],
    weight: 700,
    style: 'accent' as Style,
    rot: 0,
    char: b.toLowerCase(),
    swapping: false,
  }))
}

// Estado inicial aleatório — só roda no cliente
function initLetters(base: string[]): Letter[] {
  const key = pick(PALETTE_KEYS)
  const p = PALETTES[key]
  const shuffled = [...p.fonts].sort(() => Math.random() - 0.5)
  return base.map((b, i) => ({
    font: shuffled[i % shuffled.length],
    weight: pick(p.weights),
    style: p.style,
    rot: rotFor(p.style),
    char: Math.random() < 0.5 ? b.toUpperCase() : b.toLowerCase(),
    swapping: false,
  }))
}

// ── Componente ───────────────────────────────────────────────────────────────
export function ETEDAnimation() {
  const { lang } = useLang()
  const base = ETED_BASES[lang]

  // Inicia com estado estável (SSR-safe), randomiza no cliente após mount
  const [letters, setLetters] = useState<Letter[]>(() => stableLetters(ETED_BASES.pt))
  const pausedRef    = useRef(false)
  const swapCountRef = useRef(0)
  const paletteRef   = useRef('modern')

  // Reseta letras quando idioma muda
  useEffect(() => {
    setLetters(stableLetters(base))
  }, [lang]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let cancelled = false
    let nextId: ReturnType<typeof setTimeout>

    function scheduleNext() {
      nextId = setTimeout(swapOne, SWAP_INTERVAL)
    }

    function swapOne() {
      if (cancelled) return
      if (pausedRef.current) { scheduleNext(); return }

      // Troca de paleta a cada N swaps
      swapCountRef.current++
      if (swapCountRef.current % PALETTE_SWAPS === 0) {
        const others = PALETTE_KEYS.filter(k => k !== paletteRef.current)
        paletteRef.current = pick(others)
      }

      const currentBase = ETED_BASES[lang]
      const idx     = rand(0, currentBase.length - 1)
      const palette = Math.random() < ACCENT_CHANCE ? ACCENT : PALETTES[paletteRef.current]

      // Fase 1 — ativa is-swapping (translateY + scale + blur)
      setLetters(prev => {
        const next = [...prev]
        next[idx] = { ...next[idx], swapping: true }
        return next
      })

      // Fase 2 — troca fonte após 90ms
      setTimeout(() => {
        if (cancelled) return
        setLetters(prev => {
          const next = [...prev]
          const cur   = next[idx]
          const pool  = palette.fonts.filter(f => f !== cur.font)
          const font  = pick(pool.length ? pool : palette.fonts)
          const currentBase = ETED_BASES[lang]
          const b     = currentBase[idx] ?? currentBase[0]
          next[idx]   = {
            font,
            weight:   pick(palette.weights),
            style:    palette.style,
            rot:      rotFor(palette.style),
            char:     Math.random() < 0.5 ? b.toUpperCase() : b.toLowerCase(),
            swapping: true,
          }
          return next
        })

        // Fase 3 — remove is-swapping após 160ms
        setTimeout(() => {
          if (cancelled) return
          setLetters(prev => {
            const next = [...prev]
            next[idx] = { ...next[idx], swapping: false }
            return next
          })
        }, 160)
      }, 90)

      scheduleNext()
    }

    // Randomiza estado inicial no cliente e aguarda reveal CSS (~1300ms)
    paletteRef.current = pick(PALETTE_KEYS)
    setLetters(initLetters(ETED_BASES[lang]))

    const startId = setTimeout(swapOne, 1400)

    return () => {
      cancelled = true
      clearTimeout(startId)
      clearTimeout(nextId)
    }
  }, [lang]) // reinicia ciclo quando idioma muda

  return (
    <div
      className="flex justify-center items-end select-none"
      style={{
        gap: 'clamp(4px, 1.2vw, 16px)',
        filter: 'drop-shadow(0 14px 36px rgba(0,0,0,.28))',
        lineHeight: 1,
      }}
      aria-label="ETED"
    >
      {letters.map((l, i) => (
        // Wrapper externo: reveal animation (opacity 0→1)
        <span
          key={i}
          aria-hidden
          style={{
            display: 'inline-block',
            opacity: 0,
            animation: `letterReveal 0.8s cubic-bezier(.22,1,.36,1) forwards`,
            animationDelay: `${i * 150}ms`,
          }}
        >
          {/* Inner: controla font, peso, swap effect — independente do reveal */}
          <span
            style={{
              display:        'inline-block',
              fontFamily:     l.font,
              fontWeight:     l.weight,
              fontSize:       'clamp(130px, 18vw, 300px)',
              color:          '#F5F0E8',
              letterSpacing:  spacingFor(l.style),
              transform:      l.swapping
                ? `translateY(-6px) scale(1.05) rotate(${l.rot}deg)`
                : `rotate(${l.rot}deg)`,
              opacity:        l.swapping ? 0.92 : 1,
              filter:         l.swapping ? 'blur(0.35px)' : 'none',
              transition:     'transform .22s ease, opacity .22s ease, filter .22s ease',
            }}
          >
            {l.char}
          </span>
        </span>
      ))}
    </div>
  )
}
