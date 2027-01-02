import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { noticeShows } from '@/lib/notice'
import config from '@/payload.config'

// Payload keeps a chosen day as midday, so it is the same day in India and in UTC.
const day = (d: string) => `${d}T12:00:00.000Z`

describe('when the notice shows', () => {
  const week = { text: 'Closed', from: day('2027-03-10'), until: day('2027-03-12') }
  it.each([
    ['the evening before, in India', '2027-03-09T18:29:00Z', false],
    ['from midnight in India', '2027-03-09T18:31:00Z', true],
    ['through the last day', '2027-03-12T18:29:00Z', true],
    ['not after the last day', '2027-03-12T18:31:00Z', false],
  ])('%s', (_, now, shows) => {
    expect(noticeShows(week, new Date(now))).toBe(shows)
  })

  it('needs a text, and without dates it stays', () => {
    const now = new Date('2027-03-11T06:00:00Z')
    expect(noticeShows({ ...week, text: '  ' }, now)).toBe(false)
    expect(noticeShows(undefined, now)).toBe(false)
    expect(noticeShows({ text: 'Moved' }, now)).toBe(true)
    expect(noticeShows({ text: 'Soon', from: day('2027-04-01') }, now)).toBe(false)
  })
})

describe('clinic details in the admin', () => {
  let payload: Payload
  const save = (data: object) => payload.updateGlobal({ slug: 'practice', data })
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })
  afterAll(async () => {
    await save({ phone: '[Phone number]', whatsapp: '[WhatsApp number]', notice: { text: null, from: null, until: null }, fees: [], feesNote: null })
  })

  it('refuses a wrong number and keeps the old one', async () => {
    await save({ phone: '98765 43210' })
    await expect(save({ phone: '77152546554' })).rejects.toThrow(/Phone/)
    await expect(save({ phone: '' })).rejects.toThrow(/Phone/)
    await expect(save({ whatsapp: '1800 123 4567' })).rejects.toThrow(/Whatsapp/i)
    expect((await payload.findGlobal({ slug: 'practice' })).phone).toBe('98765 43210')
  })

  it('allows an empty WhatsApp number', async () => {
    await expect(save({ whatsapp: '' })).resolves.toBeTruthy()
  })

  it('refuses a notice that ends before it starts', async () => {
    await expect(save({ notice: { text: 'Closed', from: day('2027-03-12'), until: day('2027-03-10') } })).rejects.toThrow(/Until/i)
    await expect(save({ notice: { text: 'Closed', from: day('2027-03-10'), until: day('2027-03-10') } })).resolves.toBeTruthy()
  })

  it('keeps fees in order and refuses a price below zero', async () => {
    const { fees } = await save({ fees: [{ name: 'First visit', price: 800, details: '45 minutes' }, { name: 'Follow-up', price: 0 }] })
    expect(fees?.map((f) => [f.name, f.price])).toEqual([['First visit', 800], ['Follow-up', 0]])
    await expect(save({ fees: [{ name: 'Wrong', price: -5 }] })).rejects.toThrow()
  })
})
