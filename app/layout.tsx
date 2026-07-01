import type { Metadata } from 'next'
import {
  Inter,
  Inter_Tight,
  Space_Grotesk,
  Syne,
  Kalam,
  Gabarito,
  Unbounded,
  Sora,
  Instrument_Sans,
  Urbanist,
  Manrope,
  Red_Hat_Display,
  Onest,
  Caveat,
} from 'next/font/google'
import './globals.css'

const inter          = Inter({ subsets: ['latin'], variable: '--font-inter',           display: 'swap' })
const interTight     = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight',    weight: ['500','600','700','800'], display: 'swap' })
const spaceGrotesk   = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', weight: ['300','400','500','600','700'], display: 'swap' })
const syne           = Syne({ subsets: ['latin'], variable: '--font-syne',            weight: ['600','700','800'],       display: 'swap' })
const kalam          = Kalam({ subsets: ['latin'], variable: '--font-kalam',           weight: ['400','700'],             display: 'swap' })
const gabarito       = Gabarito({ subsets: ['latin'], variable: '--font-gabarito',       weight: ['400','800'],             display: 'swap' })
const unbounded      = Unbounded({ subsets: ['latin'], variable: '--font-unbounded',      weight: ['700','800','900'],       display: 'swap' })
const sora           = Sora({ subsets: ['latin'], variable: '--font-sora',            weight: ['500','600','700'],       display: 'swap' })
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', weight: ['600','700'],      display: 'swap' })
const urbanist       = Urbanist({ subsets: ['latin'], variable: '--font-urbanist',       weight: ['600','700','800'],       display: 'swap' })
const manrope        = Manrope({ subsets: ['latin'], variable: '--font-manrope',         weight: ['600','700','800'],       display: 'swap' })
const redHatDisplay  = Red_Hat_Display({ subsets: ['latin'], variable: '--font-red-hat-display', weight: ['700','800','900'], display: 'swap' })
const onest          = Onest({ subsets: ['latin'], variable: '--font-onest',           weight: ['700','800','900'],       display: 'swap' })
const caveat         = Caveat({ subsets: ['latin'], variable: '--font-caveat',          weight: ['600','700'],             display: 'swap' })

export const metadata: Metadata = {
  title: 'JOCUM Almirante Tamandaré | Jovens Com Uma Missão',
  description: 'A jornada do seu chamado começa aqui. ETED, escolas de missões e voluntariado em Almirante Tamandaré, Paraná.',
  openGraph: {
    title: 'JOCUM Almirante Tamandaré',
    description: 'A jornada do seu chamado começa aqui.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [
    inter.variable, interTight.variable, spaceGrotesk.variable,
    syne.variable, kalam.variable, gabarito.variable, unbounded.variable,
    sora.variable, instrumentSans.variable, urbanist.variable,
    manrope.variable, redHatDisplay.variable, onest.variable, caveat.variable,
  ].join(' ')

  return (
    <html lang="pt-BR" className={`${fontVars} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
