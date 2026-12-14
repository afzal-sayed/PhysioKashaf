import { Approach } from '@/components/home/Approach'
import { Book } from '@/components/home/Book'
import { Faq } from '@/components/home/Faq'
import { FirstVisit } from '@/components/home/FirstVisit'
import { Hero } from '@/components/home/Hero'
import { BodyMap } from '@/components/home/BodyMap'
import { Services } from '@/components/home/Services'
import { Statement } from '@/components/home/Statement'
import { Watch } from '@/components/home/Watch'
import { getFaqs, getHome, getPractice, getServices, getVideos } from '@/lib/content'

export default async function HomePage() {
  const [home, practice, services, videos, faqs] = await Promise.all([
    getHome(),
    getPractice(),
    getServices(),
    getVideos(),
    getFaqs(),
  ])

  return (
    <>
      <Hero home={home} />
      <Statement />
      <Approach />
      <Services services={services} />
      <BodyMap />
      <FirstVisit />
      <Watch videos={videos} />
      <Faq faqs={faqs} />
      <Book practice={practice} />
    </>
  )
}
