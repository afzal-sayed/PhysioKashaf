import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { processEnquiry } from '@/lib/enquiry'
import { normalisePhone, parseEnquiry } from '@/lib/enquirySchema'

let payload: Payload
const uid = Date.now().toString(36)
let n = 0
// A fresh address per test so the per-address limit never leaks between tests.
const ip = () => `203.0.113.${(++n % 250) + 1}-${uid}`

const valid = (over: Record<string, string> = {}) => ({
  name: 'Test Person',
  phone: '9876543210',
  message: `Invented test message ${uid} ${Math.random()}`,
  consent: 'on',
  website: '',
  ...over,
})

const count = async (phone: string) =>
  (await payload.find({ collection: 'enquiries', where: { phone: { equals: phone } }, limit: 0 })).totalDocs

describe('phone and form parsing', () => {
  it('accepts 10-digit Indian mobiles in common shapes and stores +91 form', () => {
    for (const p of ['9876543210', '98765 43210', '+91 98765-43210', '09876543210', '919876543210']) {
      expect(normalisePhone(p)).toBe('+919876543210')
    }
  })
  it('rejects numbers that are not Indian mobiles', () => {
    for (const p of ['12345', '5876543210', '98765432', '98765432101234', 'abcdefghij', '']) {
      expect(normalisePhone(p)).toBeNull()
    }
  })
  it('returns a field error for each problem', () => {
    const r = parseEnquiry(valid({ name: '', phone: '1', message: '', consent: '' }))
    expect(r.ok).toBe(false)
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['consent', 'message', 'name', 'phone'])
  })
})

describe('processEnquiry', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  it('stores one record for a valid name, 10-digit mobile and consent', async () => {
    const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
    const r = await processEnquiry(payload, valid({ phone }), { ip: ip() })
    expect(r).toEqual({ ok: true })
    expect(await count(`+91${phone}`)).toBe(1)
  })

  it('stores the sore area when one is chosen, and nothing when it is left empty or made up', async () => {
    for (const [sent, stored] of [['lower-back', 'lower-back'], ['', null], ['<script>', null]]) {
      const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
      expect(await processEnquiry(payload, valid({ phone, area: sent! }), { ip: ip() })).toEqual({ ok: true })
      const { docs } = await payload.find({ collection: 'enquiries', where: { phone: { equals: `+91${phone}` } } })
      expect(docs[0].area ?? null).toBe(stored)
    }
  })

  it('stores the preferred day and time, and ignores values that are not on the lists', async () => {
    for (const [sent, stored] of [
      [{ day: 'tuesday', time: 'evening' }, ['tuesday', 'evening']],
      [{ day: '', time: 'morning' }, [null, 'morning']],
      [{ day: 'someday', time: '3am' }, [null, null]],
    ] as const) {
      const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
      expect(await processEnquiry(payload, valid({ phone, ...sent }), { ip: ip() })).toEqual({ ok: true })
      const { docs } = await payload.find({ collection: 'enquiries', where: { phone: { equals: `+91${phone}` } } })
      expect([docs[0].day ?? null, docs[0].time ?? null]).toEqual(stored)
    }
  })

  it('every enquiry starts as new, whatever the visitor sends', async () => {
    const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
    await processEnquiry(payload, valid({ phone, status: 'booked', notes: 'from a visitor' }), { ip: ip() })
    const { docs } = await payload.find({ collection: 'enquiries', where: { phone: { equals: `+91${phone}` } } })
    expect(docs[0].status).toBe('new')
    expect(docs[0].notes ?? null).toBeNull()
  })

  it('returns a field error and stores nothing when consent is missing', async () => {
    const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
    const r = await processEnquiry(payload, valid({ phone, consent: '' }), { ip: ip() })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.consent).toBeTruthy()
    expect(await count(`+91${phone}`)).toBe(0)
  })

  it('returns a field error for a bad phone number', async () => {
    const r = await processEnquiry(payload, valid({ phone: '12345' }), { ip: ip() })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.phone).toBeTruthy()
  })

  it('a filled honeypot looks successful but stores nothing', async () => {
    const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
    const r = await processEnquiry(payload, valid({ phone, website: 'http://spam.example' }), { ip: ip() })
    expect(r).toEqual({ ok: true })
    expect(await count(`+91${phone}`)).toBe(0)
  })

  it('the same phone and message within 10 minutes stores one record', async () => {
    const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
    const input = valid({ phone, message: `Same message ${uid} ${phone}` })
    expect(await processEnquiry(payload, input, { ip: ip() })).toEqual({ ok: true })
    expect(await processEnquiry(payload, input, { ip: ip() })).toEqual({ ok: true })
    expect(await count(`+91${phone}`)).toBe(1)
  })

  it('the same phone and message after 10 minutes is stored again', async () => {
    const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
    const input = valid({ phone, message: `Later message ${uid} ${phone}` })
    const now = new Date()
    await processEnquiry(payload, input, { ip: ip(), now })
    await processEnquiry(payload, input, { ip: ip(), now: new Date(now.getTime() + 11 * 60 * 1000) })
    expect(await count(`+91${phone}`)).toBe(2)
  })

  it('a sixth try from one address within an hour is refused', async () => {
    const same = ip()
    const phone = `9${Math.floor(100000000 + Math.random() * 899999999)}`
    for (let i = 0; i < 5; i++) {
      const r = await processEnquiry(payload, valid({ phone, message: `Rate message ${i} ${uid} ${phone}` }), { ip: same })
      expect(r).toEqual({ ok: true })
    }
    const sixth = await processEnquiry(payload, valid({ phone, message: `Rate message 6 ${uid} ${phone}` }), { ip: same })
    expect(sixth.ok).toBe(false)
    if (!sixth.ok) expect(sixth.errors.form).toBeTruthy()
    expect(await count(`+91${phone}`)).toBe(5)
  })

  it('mistakes do not use up tries: a visitor can still send after many errors', async () => {
    const same = ip()
    for (let i = 0; i < 8; i++) {
      const r = await processEnquiry(payload, valid({ message: 'abc' }), { ip: same })
      expect(r.ok).toBe(false)
      if (!r.ok) expect(Object.keys(r.errors)).toEqual(['message'])
    }
    expect(await processEnquiry(payload, valid(), { ip: same })).toEqual({ ok: true })
  })

  it('a refused enquiry comes back with everything the visitor entered', async () => {
    const same = ip()
    for (let i = 0; i < 5; i++) await processEnquiry(payload, valid(), { ip: same })
    const input = valid({ phone: '098765 43210', area: 'knee', day: 'monday', time: 'morning' })
    expect(await processEnquiry(payload, input, { ip: same })).toMatchObject({
      ok: false,
      values: { name: input.name, phone: '098765 43210', message: input.message, area: 'knee', day: 'monday', time: 'morning', consent: true },
    })
  })

  it('the limit is per address: another address is not affected', async () => {
    const a = ip()
    for (let i = 0; i < 5; i++) await processEnquiry(payload, valid({ phone: '9000000001' }), { ip: a })
    expect((await processEnquiry(payload, valid({ phone: '9000000002' }), { ip: ip() })).ok).toBe(true)
  })

  it('attempt records hold a hash, never the address', async () => {
    const addr = ip()
    await processEnquiry(payload, valid(), { ip: addr })
    const all = await payload.find({ collection: 'enquiry-attempts', limit: 200, sort: '-createdAt' })
    expect(JSON.stringify(all.docs)).not.toContain(addr)
  })

  it('anonymous visitors cannot read enquiry attempts', async () => {
    await expect(payload.find({ collection: 'enquiry-attempts', overrideAccess: false, user: null })).rejects.toThrow()
  })
})
