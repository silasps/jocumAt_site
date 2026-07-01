import { fetchBaseInfo, fetchEvents, fetchSchools } from '@/lib/sisgo-api'
import { LangProvider } from '@/lib/language'
import { BaseNavbar } from '@/components/BaseNavbar'
import { VideoHero } from '@/components/VideoHero'
import { EventsCarousel } from '@/components/EventsCarousel'
import { PathwaysSection } from '@/components/PathwaysSection'
import { JourneySection } from '@/components/JourneySection'
import { StatsSection } from '@/components/StatsSection'
import { ProgramsGrid } from '@/components/ProgramsGrid'
import { BaseSection } from '@/components/BaseSection'
import { MissionSection } from '@/components/MissionSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { FAQSection } from '@/components/FAQSection'
import { MediaSection } from '@/components/MediaSection'
import { FinalCTA } from '@/components/FinalCTA'
import { Footer } from '@/components/Footer'

export const revalidate = 60

export default async function HomePage() {
  const [info, events, schools] = await Promise.all([
    fetchBaseInfo(),
    fetchEvents(),
    fetchSchools(),
  ])

  const slug = process.env.NEXT_PUBLIC_BASE_SLUG ?? 'jocumpr'

  return (
    <LangProvider>
      <div className="min-h-screen bg-[#050505] text-[#F5F0E8]">
        <BaseNavbar baseName={info?.name ?? 'JOCUM AT'} />
        <VideoHero />
        <EventsCarousel events={events ?? []} />
        <PathwaysSection />
        <JourneySection />
        <StatsSection />
        <ProgramsGrid schools={schools ?? []} slug={slug} />
        <BaseSection />
        <MissionSection />
        <TestimonialsSection />
        <FAQSection />
        <MediaSection />
        <FinalCTA />
        <Footer info={info} />
      </div>
    </LangProvider>
  )
}
