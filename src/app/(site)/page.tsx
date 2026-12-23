import { Approach } from '@/components/home/Approach'
import { Book } from '@/components/home/Book'
import { Faq } from '@/components/home/Faq'
import { FirstVisit } from '@/components/home/FirstVisit'
import { Hero } from '@/components/home/Hero'
import { BodyMap } from '@/components/home/BodyMap'
import { Move } from '@/components/home/Move'
import { Services } from '@/components/home/Services'
import { Statement } from '@/components/home/Statement'
import { Watch } from '@/components/home/Watch'
import { Portfolio } from '@/components/home/Portfolio'
import { getFaqs, getHome, getPortfolio, getPractice, getServices, getVideos } from '@/lib/content'
import { getHeroSlides } from '@/lib/heroSlides'

export default async function HomePage() {
  const [home, practice, portfolio, services, videos, faqs] = await Promise.all([
    getHome(),
    getPractice(),
    getPortfolio(),
    getServices(),
    getVideos(),
    getFaqs(),
  ])

  const topics = [...new Set([...services.map((s) => s.title), ...(portfolio.specialties ?? []).map((s) => s.name)])]

  return (
    <>
      <Hero slides={getHeroSlides(home, practice.city)} practiceName={practice.name} />
      <Statement topics={topics} />
      <Portfolio portfolio={portfolio} practice={practice} />
      <Move />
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
