import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { getPractice } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/terms',
    title: 'Terms',
    description: 'Terms for using this website, sending an enquiry, and changing or cancelling an appointment.',
  })
}

export default async function TermsPage() {
  const p = await getPractice()
  return (
    <PageShell title="Terms" lead="Using this website, and booking or changing an appointment." crumbs={[{ label: 'Terms' }]}>
      <p role="note">
        <strong>Draft: to be reviewed by a lawyer before launch.</strong> Details in square brackets are still to be confirmed.
      </p>
      <p>Last updated: 24 December 2026</p>
      <p>
        This website belongs to {p.name}, a physiotherapy practice in {p.city}. By using it you accept these terms. If you do
        not agree with them, please contact us by phone instead.
      </p>

      <h2>Emergencies</h2>
      <p>
        Do not use this website in an emergency. Call 112 or go to the nearest hospital. Sudden weakness or numbness, chest
        pain, severe pain after a fall, or loss of bladder or bowel control needs a doctor urgently.
      </p>

      <h2>General information, not medical advice</h2>
      <p>
        Articles, videos and service pages are general information. They do not replace an assessment by a qualified
        professional, and reading them does not make you our patient. Do not delay or stop treatment because of something you
        read here.
      </p>
      <p>
        The body map and the joint movement tool are guides with rounded figures. They do not measure or diagnose anything.
      </p>
      <p>
        If you try an exercise from this website, stop if it causes pain, dizziness or numbness, and ask a professional. If you
        are pregnant, have recently had surgery or have a medical condition, ask first.
      </p>

      <h2>Enquiries and appointments</h2>
      <ul>
        <li>Sending the form is a request, not a booking. The day and time you choose are a preference.</li>
        <li>An appointment is booked only when we confirm it with you.</li>
        <li>Please give your own correct name and number, or those of someone who has asked you to contact us.</li>
        <li>We tell you the fee before your first session. This website takes no payments.</li>
        <li>For a patient under 18, a parent or guardian must agree to treatment.</li>
      </ul>

      <h2>Cancelling or changing an appointment</h2>
      <p>
        Please call or message {p.phone} as early as you can, so that someone else can use the time. We ask for at least
        [notice period, for example 24 hours]. [Whether a late cancellation or missed visit is charged, and how much.]
      </p>
      <p>If we have to cancel, we will tell you as soon as we can and offer another time.</p>

      <h2>Results</h2>
      <p>Everyone recovers differently. Nothing on this website promises a particular result or number of sessions.</p>

      <h2>Pictures</h2>
      <p>Pictures marked “Illustrative image” do not show our patients, staff or clinic.</p>

      <h2>Using the content</h2>
      <p>
        You may read, print and share links to our pages for personal use. Please ask before copying our text, pictures or
        videos for anything else.
      </p>
      <p>Do not send false enquiries, try to get into areas meant for staff, or do anything that could harm the website.</p>

      <h2>Links to other websites</h2>
      <p>We link to services such as YouTube, WhatsApp and Google Maps. We do not control them, and their own terms apply.</p>

      <h2>Our responsibility</h2>
      <p>
        We try to keep this website correct and working, but we cannot promise that it always will be. As far as the law
        allows, we are not responsible for loss caused by relying on general information here. Nothing in these terms limits
        your rights as a patient or consumer, or our responsibility for the care we give you.
      </p>

      <h2>Your information</h2>
      <p>
        Our <Link href="/privacy">privacy page</Link> explains what we keep and your choices.
      </p>

      <h2>Law and changes</h2>
      <p>
        Indian law applies to these terms, and the courts in {p.city} deal with disputes. If we change these terms, we will
        update the date at the top.
      </p>

      <h2>Contact</h2>
      <p style={{ whiteSpace: 'pre-line' }}>
        {[p.name, p.address, p.phone, p.registrationNumber && `Registration: ${p.registrationNumber}`].filter(Boolean).join('\n')}
      </p>
    </PageShell>
  )
}
