import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Media } from '@/components/Media'
import { PageShell } from '@/components/PageShell'
import { getPractice, getService } from '@/lib/content'
import { pageTitle } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

const GENERAL_SAFETY =
  'Sudden weakness or numbness, severe pain after a fall, chest pain, fever with back pain, or loss of bladder or bowel control needs a doctor urgently.'

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [service, practice] = await Promise.all([getService(slug), getPractice()])
  if (!service) return { title: pageTitle('Service not found', practice.name) }
  return { title: pageTitle(service.title, practice.name), description: service.summary }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) notFound()

  return (
    <PageShell title={service.title} lead={service.summary} crumbs={[{ label: 'Services', href: '/#services' }, { label: service.title }]}>
      <Media resource={service.image} sizes="(min-width: 800px) 600px, 100vw" />
      {service.body && <RichText data={service.body} />}
      <h2>When to see a doctor</h2>
      <p>{service.whenToSeeDoctor || GENERAL_SAFETY}</p>
      <p>
        <Link className="btn" href="/#book">
          Book an assessment
        </Link>
      </p>
    </PageShell>
  )
}
