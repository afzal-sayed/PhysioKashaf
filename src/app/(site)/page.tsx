import { Approach } from '@/components/home/Approach'
import { Book } from '@/components/home/Book'
import { Faq } from '@/components/home/Faq'
import { FirstVisit } from '@/components/home/FirstVisit'
import { Hero } from '@/components/home/Hero'
import { BodyMap } from '@/components/home/BodyMap'
import { Move } from '@/components/home/Move'
import { Services } from '@/components/home/Services'
import { JsonLd } from '@/components/JsonLd'
import { Statement } from '@/components/home/Statement'
import { Watch } from '@/components/home/Watch'
import { Portfolio } from '@/components/home/Portfolio'
import { Reveal } from '@/components/motion/Reveal'
import { FollowUs } from '@/components/FollowUs'
import { Reviews } from '@/components/Reviews'
import { getFaqs, getHome, getPortfolio, getPractice, getReviews, getServices, getSocialPosts, getVideos } from '@/lib/content'
import { getHeroSlides } from '@/lib/heroSlides'
import { clinicData, pageMetadata } from '@/lib/seo'
import { socialLinks } from '@/lib/social'

export async function generateMetadata() {
  const [home, practice] = await Promise.all([getHome(), getPractice()])
  const title = `${practice.name} Physiotherapy, ${practice.city}`
  return pageMetadata({
    practice,
    path: '/',
    title,
    description: `${practice.name}: one-to-one physiotherapy in ${practice.city}.`,
    // The practice name already starts this title, so it is not added again.
    seo: { ...home.seo, title: home.seo?.title?.trim() || title },
  })
}

export default async function HomePage() {
  const [home, practice, portfolio, services, videos, faqs, reviews, posts] = await Promise.all([
    getHome(),
    getPractice(),
    getPortfolio(),
    getServices(),
    getVideos(),
    getFaqs(),
    getReviews(),
    getSocialPosts(),
  ])

  const profiles = socialLinks(practice)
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
      {(posts.length > 0 || profiles.length > 0) && (
        <div className="sheet">
          <Reveal className="wrap">
            <FollowUs posts={posts.slice(0, 6)} profiles={profiles} more={posts.length > 0} />
          </Reveal>
        </div>
      )}
      <div className="sheet">
        <Reveal className="wrap">
          <Reviews reviews={reviews.slice(0, 6)} invite />
        </Reveal>
      </div>
      <Faq faqs={faqs} />
      <Book practice={practice} />
      <JsonLd data={clinicData(practice)} />
    </>
  )
}
