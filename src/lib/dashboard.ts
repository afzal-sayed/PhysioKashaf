import type { Payload, TypedUser } from 'payload'

import { is } from '../access/roles'
import { dayInIndia } from './notice'

const DAY = 24 * 60 * 60 * 1000
const ago = (days: number) => new Date(Date.now() - days * DAY)

async function enquiryFacts(payload: Payload, user: TypedUser) {
  const access = { collection: 'enquiries' as const, overrideAccess: false, user }
  const isNew = { status: { equals: 'new' } }
  const count = async (where: object) => (await payload.count({ ...access, where: where as never })).totalDocs
  const [fresh, overdue, month, waiting] = await Promise.all([
    count(isNew),
    count({ and: [isNew, { createdAt: { less_than: ago(1).toISOString() } }] }),
    count({ createdAt: { greater_than: ago(30).toISOString() } }),
    payload.find({ ...access, where: isNew, sort: 'createdAt', limit: 5, depth: 0, select: { name: true, createdAt: true } }),
  ])
  return { new: fresh, overdue, month, waiting: waiting.docs }
}

async function visitFacts(payload: Payload, user: TypedUser) {
  const { docs } = await payload.find({
    collection: 'page-views',
    where: { day: { greater_than: dayInIndia(ago(30)) } },
    pagination: false,
    overrideAccess: false,
    user,
  })
  const sum = (rows: typeof docs) => rows.reduce((total, r) => total + r.views, 0)
  const weekAgo = dayInIndia(ago(7))
  const twoWeeksAgo = dayInIndia(ago(14))
  const pages = new Map<string, number>()
  for (const r of docs) pages.set(r.path, (pages.get(r.path) ?? 0) + r.views)
  return {
    week: sum(docs.filter((r) => r.day > weekAgo)),
    weekBefore: sum(docs.filter((r) => r.day > twoWeeksAgo && r.day <= weekAgo)),
    month: sum(docs),
    top: [...pages].map(([path, views]) => ({ path, views })).sort((a, b) => b.views - a.views).slice(0, 5),
  }
}

/** Reviews sent from the website that nobody has published or deleted yet. */
const reviewsWaiting = async (payload: Payload, user: TypedUser) =>
  (await payload.count({ collection: 'reviews', where: { and: [{ source: { equals: 'website' } }, { _status: { equals: 'draft' } }] }, overrideAccess: false, user })).totalDocs

/** What the first admin screen shows. Each role gets only what it may see. */
export async function dashboardFacts(payload: Payload, user: TypedUser) {
  const [enquiries, visits, reviews] = await Promise.all([
    is(user, 'owner', 'receptionist') ? enquiryFacts(payload, user) : null,
    is(user, 'owner') ? visitFacts(payload, user) : null,
    is(user, 'owner') ? reviewsWaiting(payload, user) : null,
  ])
  return { enquiries, visits, reviews }
}
