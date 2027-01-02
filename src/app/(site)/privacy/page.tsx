import Link from 'next/link'

import { PageShell } from '@/components/PageShell'
import { getPractice } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const p = await getPractice()
  return pageMetadata({
    practice: p,
    path: '/privacy',
    title: 'Privacy',
    description: 'What this website stores about you, why, how long, and how to have it corrected or deleted.',
  })
}

export default async function PrivacyPage() {
  const p = await getPractice()
  return (
    <PageShell title="Privacy" lead="What this website keeps about you, why, and what you can ask for." crumbs={[{ label: 'Privacy' }]}>
      <p role="note">
        <strong>Draft: to be reviewed by a lawyer before launch.</strong> Details in square brackets are still to be confirmed.
      </p>
      <p>Last updated: 2 January 2027</p>
      <p>
        {p.name} is a physiotherapy practice in {p.city}. We decide how the information you give on this website is used, and
        we are responsible for looking after it. This page covers the website only. Records of your treatment are kept
        separately and are explained to you at the clinic.
      </p>

      <h2>What we collect</h2>
      <p>You can read the whole website without telling us who you are. If you send an enquiry, we store:</p>
      <ul>
        <li>your name and phone number</li>
        <li>the area that hurts, if you choose one</li>
        <li>the day and time you prefer, if you choose them</li>
        <li>your message</li>
        <li>your consent, and the time you sent the enquiry</li>
        <li>how we followed it up, such as “called” or “booked”, and short notes about the call</li>
      </ul>
      <p>
        We do not ask for your medical history here. Please leave medical details out of your message; we will ask about
        them at your visit.
      </p>

      <h2>Why we use it</h2>
      <p>
        Only to reply to you and arrange an appointment. We use it because you agreed to this when you sent the form. We do
        not sell it, use it for advertising or make automatic decisions about you.
      </p>

      <h2>Protection against misuse</h2>
      <p>
        To stop spam, we limit how many enquiries and reviews can come from one internet connection. For this we store a scrambled code
        made from your internet address, not the address itself. A code counts for one hour and is removed when the next
        one arrives after that.
      </p>

      <h2>Counting visits</h2>
      <p>
        We count how many times each page is opened on each day, to see what people find useful. We store only the page, the
        day and the number. Nothing in it can be linked to you or your device. If your browser asks sites not to track, your
        visit is not counted.
      </p>

      <h2>Patient reviews</h2>
      <p>
        If you send us a review, we store the name you want shown, your words, the service you chose, if any, and the time you
        agreed. We read it first, and publish it only if it comes from a patient. Anyone can then read it on this website. If
        you chose a service, it shows what you were treated for. You can ask us to remove your review at any time.
      </p>

      <h2>Cookies and your browser</h2>
      <p>We use no advertising or visitor-tracking cookies. Your browser itself remembers two small things:</p>
      <ul>
        <li>whether you turned motion off, until you clear your browser data</li>
        <li>the area you tapped on the body map, until the booking form has filled it in or you close the tab</li>
      </ul>
      <p>Staff who sign in to manage the website get a cookie that keeps them signed in.</p>

      <h2>Other services</h2>
      <p>These companies receive information only when you choose to use them, under their own privacy policies:</p>
      <ul>
        <li>
          <strong>Videos:</strong> nothing loads from the video service until you press play. Videos play through
          YouTube, which belongs to Google, or Instagram, which belongs to Meta. They may then set their own cookies.
        </li>
        <li>
          <strong>WhatsApp:</strong> if you message us there, WhatsApp handles the conversation.
        </li>
        <li>
          <strong>Maps:</strong> “Open in Maps” takes you to Google Maps.
        </li>
      </ul>
      <p>
        The website and its database are run for us by [hosting company and country], which may keep technical logs, such as
        internet addresses, to keep the service safe.
      </p>

      <h2>Who can see it</h2>
      <p>
        Only the owner and reception staff of {p.name}, after signing in. People who only write articles for the website
        cannot see enquiries. We share your information with anyone else only if the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep an enquiry for [period to be confirmed by the owner, for example 12 months] after our last contact with you,
        and then delete it. You can ask us to delete it sooner.
      </p>

      <h2>Your choices</h2>
      <p>You can ask us at any time to:</p>
      <ul>
        <li>tell you what we hold about you and how we have used it</li>
        <li>correct or complete it</li>
        <li>delete it</li>
        <li>stop using it, by withdrawing your consent</li>
        <li>record someone who can act for you if you die or cannot act yourself</li>
      </ul>
      <p>
        Call or message {p.phone}, or use the form on our <Link href="/contact">contact page</Link>. We may ask you to confirm
        your phone number, so that nobody else can ask about you. Withdrawing consent is free and does not affect what we did
        before. We cannot reply to an open enquiry after you withdraw.
      </p>

      <h2>Children</h2>
      <p>
        If you are under 18, please ask a parent or guardian to send the enquiry for you. If we learn that a child sent one
        without them, we will delete it or ask the parent or guardian for consent.
      </p>

      <h2>Keeping it safe</h2>
      <p>
        Staff have their own accounts with strong passwords, which lock after repeated wrong tries, and see only what their
        role needs. No website is completely safe. If a breach affects your information, we will tell you and the Data
        Protection Board of India, as the law requires.
      </p>

      <h2>Complaints</h2>
      <p>
        Please contact us first: [name of the person who handles privacy complaints], {p.phone}. We will answer within 90
        days. If you are not satisfied, you can complain to the Data Protection Board of India.
      </p>

      <h2>Changes</h2>
      <p>
        If this page changes, we will update the date at the top. We will ask for your consent again before using your
        information for anything new.
      </p>
    </PageShell>
  )
}
