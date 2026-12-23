import sharp from 'sharp'
import { getPayload, type Payload, type TypedUser } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { ensureOwner } from '@/hooks/owner'
import { passwordProblems } from '@/lib/password'

let payload: Payload
const uid = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
const PASS = 'Blue-Kettle-42-river'
const users = {} as Record<'owner' | 'receptionist' | 'editor', TypedUser>
const as = (role: keyof typeof users) => ({ overrideAccess: false as const, user: users[role] })
let serviceId: number
let n = 0

async function png() {
  const data = await sharp({ create: { width: 8, height: 8, channels: 3, background: '#0a7' } }).png().toBuffer()
  return { data, mimetype: 'image/png', name: `r-${uid}-${n++}.png`, size: data.length }
}
const service = (over = {}) => ({ title: `S ${uid}`, slug: `s-${uid}-${n++}`, summary: 's', order: 1, ...over })

beforeAll(async () => {
  payload = await getPayload({ config: await config })
  await payload.delete({ collection: 'users', where: { id: { exists: true } }, context: { allowNoOwner: true } })
  // The role asked for is ignored: the first account is always the owner.
  const first = await payload.create({ collection: 'users', data: { email: `owner-${uid}@example.test`, password: PASS, role: 'editor' } })
  users.owner = { ...first, collection: 'users' }
  for (const role of ['receptionist', 'editor'] as const) {
    const u = await payload.create({ collection: 'users', data: { email: `${role}-${uid}@example.test`, password: PASS, role }, ...as('owner') })
    users[role] = { ...u, collection: 'users' }
  }
  serviceId = (await payload.create({ collection: 'services', data: service({ _status: 'published' }) })).id
}, 60_000)

describe('users and roles', () => {
  it('the first account is the owner; later ones default to the least access', async () => {
    expect(users.owner.role).toBe('owner')
    const u = await payload.create({ collection: 'users', data: { email: `d-${uid}@example.test`, password: PASS } as never, ...as('owner') })
    expect(u.role).toBe('editor')
  })

  it.each(['receptionist', 'editor'] as const)('%s cannot add, list or delete other users', async (role) => {
    await expect(payload.create({ collection: 'users', data: { email: `x-${uid}@example.test`, password: PASS, role: 'owner' }, ...as(role) })).rejects.toThrow()
    const seen = await payload.find({ collection: 'users', ...as(role) })
    expect(seen.docs.map((u) => u.id)).toEqual([users[role].id])
    await expect(payload.delete({ collection: 'users', id: users.owner.id, ...as(role) })).rejects.toThrow()
    await expect(payload.update({ collection: 'users', id: users.owner.id, data: { password: PASS }, ...as(role) })).rejects.toThrow()
  })

  it.each(['receptionist', 'editor'] as const)('%s can edit their own account but not their role', async (role) => {
    const u = await payload.update({ collection: 'users', id: users[role].id, data: { name: 'New name', role: 'owner' }, ...as(role) })
    expect(u.name).toBe('New name')
    expect(u.role).toBe(role)
  })

  it('the last owner cannot be demoted or deleted', async () => {
    await expect(payload.update({ collection: 'users', id: users.owner.id, data: { role: 'editor' }, ...as('owner') })).rejects.toThrow(/owner/i)
    await expect(payload.delete({ collection: 'users', id: users.owner.id, ...as('owner') })).rejects.toThrow(/owner/i)
  })

  it('an installation from before roles gets its oldest account as owner', async () => {
    await payload.db.updateOne({ collection: 'users', id: users.owner.id, data: { role: 'editor' }, req: { payload } as never })
    await ensureOwner(payload)
    expect((await payload.findByID({ collection: 'users', id: users.owner.id })).role).toBe('owner')
    await ensureOwner(payload)
    expect((await payload.count({ collection: 'users', where: { role: { equals: 'owner' } } })).totalDocs).toBe(1)
  })
})

describe('receptionist', () => {
  it('has full use of enquiries', async () => {
    const e = await payload.create({ collection: 'enquiries', data: { name: 'Test Person', phone: '+910000000000', message: 'Invented', consent: true, status: 'new' }, ...as('receptionist') })
    await payload.update({ collection: 'enquiries', id: e.id, data: { message: 'Invented 2' }, ...as('receptionist') })
    expect((await payload.delete({ collection: 'enquiries', id: e.id, ...as('receptionist') })).id).toBe(e.id)
  })

  it('can follow an enquiry up: change its status, add a note and list what is still new', async () => {
    const e = await payload.create({ collection: 'enquiries', data: { name: `Follow ${uid}`, phone: '+910000000000', message: 'Invented', consent: true, status: 'new' }, ...as('receptionist') })
    expect(e.status).toBe('new')
    const open = () => payload.find({ collection: 'enquiries', where: { and: [{ status: { equals: 'new' } }, { name: { equals: `Follow ${uid}` } }] }, ...as('receptionist') })
    expect((await open()).totalDocs).toBe(1)
    const called = await payload.update({ collection: 'enquiries', id: e.id, data: { status: 'called', notes: 'Call back after 5' }, ...as('receptionist') })
    expect([called.status, called.notes]).toEqual(['called', 'Call back after 5'])
    expect((await open()).totalDocs).toBe(0)
    await expect(payload.update({ collection: 'enquiries', id: e.id, data: { status: 'lost' as never }, ...as('receptionist') })).rejects.toThrow()
  })

  it('cannot change content, see drafts or change settings', async () => {
    await expect(payload.create({ collection: 'posts', data: { title: 'x', slug: `x-${uid}`, excerpt: 'x', author: 'x' }, ...as('receptionist') })).rejects.toThrow()
    await expect(payload.update({ collection: 'services', id: serviceId, data: { title: 'x' }, ...as('receptionist') })).rejects.toThrow()
    await expect(payload.create({ collection: 'media', data: { alt: 'x' }, file: await png(), ...as('receptionist') })).rejects.toThrow()
    await expect(payload.findVersions({ collection: 'services', ...as('receptionist') })).rejects.toThrow()
    const slug = `hidden-${uid}`
    await payload.create({ collection: 'services', data: service({ slug, _status: 'draft' }) })
    expect((await payload.find({ collection: 'services', draft: true, where: { slug: { equals: slug } }, ...as('receptionist') })).totalDocs).toBe(0)
    for (const slug of ['practice', 'home-page', 'portfolio'] as const) await expect(payload.updateGlobal({ slug, data: {}, ...as('receptionist') })).rejects.toThrow()
  })
})

describe('content editor', () => {
  it('writes drafts and uploads photos', async () => {
    const s = await payload.create({ collection: 'services', data: service(), draft: true, ...as('editor') })
    expect(s._status).toBe('draft')
    const e = await payload.update({ collection: 'services', id: s.id, data: { title: 'Edited' }, draft: true, ...as('editor') })
    expect([e.title, e._status]).toEqual(['Edited', 'draft'])
    expect((await payload.create({ collection: 'media', data: { alt: 'x' }, file: await png(), ...as('editor') })).alt).toBe('x')
  })

  it('cannot publish, in any way', async () => {
    await expect(payload.create({ collection: 'services', data: service({ _status: 'published' }), ...as('editor') })).rejects.toThrow()
    const s = await payload.create({ collection: 'services', data: service(), draft: true, ...as('editor') })
    await expect(payload.update({ collection: 'services', id: s.id, data: { _status: 'published' }, ...as('editor') })).rejects.toThrow()
    await expect(payload.update({ collection: 'services', where: { id: { equals: s.id } }, data: { _status: 'published' }, ...as('editor') }).then((r) => { if (r.docs.length === 0) throw new Error('refused') })).rejects.toThrow()
    expect((await payload.findByID({ collection: 'services', id: s.id }))._status).toBe('draft')
  })

  it('editing a live page only makes a draft: the live version stays, and cannot be taken down', async () => {
    const live = await payload.create({ collection: 'services', data: service({ title: 'Live', _status: 'published' }) })
    // Without the draft flag, and asking to unpublish: still only a draft.
    await payload.update({ collection: 'services', id: live.id, data: { title: 'Changed', _status: 'draft' }, ...as('editor') })
    const now = await payload.findByID({ collection: 'services', id: live.id })
    expect([now.title, now._status]).toEqual(['Live', 'published'])
    const draft = await payload.findByID({ collection: 'services', id: live.id, draft: true })
    expect(draft.title).toBe('Changed')
    const [version] = (await payload.findVersions({ collection: 'services', where: { parent: { equals: live.id } }, sort: 'createdAt' })).docs
    await expect(payload.restoreVersion({ collection: 'services', id: version.id, ...as('editor') })).rejects.toThrow()
  })

  it('cannot delete content, replace photos, see enquiries or change settings', async () => {
    await expect(payload.delete({ collection: 'services', id: serviceId, ...as('editor') })).rejects.toThrow()
    const m = await payload.create({ collection: 'media', data: { alt: 'x' }, file: await png() })
    await expect(payload.update({ collection: 'media', id: m.id, data: { alt: 'y' }, ...as('editor') })).rejects.toThrow()
    await expect(payload.find({ collection: 'enquiries', ...as('editor') })).rejects.toThrow()
    for (const slug of ['practice', 'home-page', 'portfolio'] as const) await expect(payload.updateGlobal({ slug, data: {}, ...as('editor') })).rejects.toThrow()
  })

  it('cannot upload anything but photos', async () => {
    const data = Buffer.from('<script>alert(1)</script>')
    await expect(payload.create({ collection: 'media', data: { alt: 'x' }, file: { data, mimetype: 'text/html', name: 'x.html', size: data.length }, ...as('editor') })).rejects.toThrow()
  })
})

describe('owner', () => {
  it('can publish, delete and change settings', async () => {
    const s = await payload.create({ collection: 'services', data: service(), draft: true, ...as('owner') })
    expect((await payload.update({ collection: 'services', id: s.id, data: { _status: 'published' }, ...as('owner') }))._status).toBe('published')
    await payload.delete({ collection: 'services', id: s.id, ...as('owner') })
    await payload.updateGlobal({ slug: 'practice', data: {}, ...as('owner') })
    await payload.find({ collection: 'enquiries', ...as('owner') })
  })
})

describe('password rules', () => {
  it('names each problem, and accepts a strong password', () => {
    expect(passwordProblems('short', {})).toEqual(expect.arrayContaining(['length', 'upper', 'number', 'symbol']))
    expect(passwordProblems('Password@12345', {})).toContain('common')
    expect(passwordProblems('Priya-Rocks-2026', { email: 'priya@example.test' })).toContain('personal')
    expect(passwordProblems(PASS, { email: 'someone@example.test', name: 'Someone' })).toEqual([])
  })

  it('applies when adding a user, changing a password and resetting it', async () => {
    await expect(payload.create({ collection: 'users', data: { email: `w-${uid}@example.test`, password: 'weak', role: 'editor' }, ...as('owner') })).rejects.toMatchObject({ data: { errors: [{ path: 'password' }] } })
    await expect(payload.update({ collection: 'users', id: users.editor.id, data: { password: 'weakweakweak' }, ...as('editor') })).rejects.toThrow()
    const token = await payload.forgotPassword({ collection: 'users', data: { email: users.editor.email! }, disableEmail: true })
    await expect(payload.resetPassword({ collection: 'users', data: { token, password: 'weak' }, overrideAccess: true })).rejects.toThrow()
    await payload.resetPassword({ collection: 'users', data: { token, password: 'Green-Teapot-77-hill' }, overrideAccess: true })
    await payload.login({ collection: 'users', data: { email: users.editor.email!, password: 'Green-Teapot-77-hill' } })
  })

  it('checks a new password against the saved email and name too', async () => {
    const u = await payload.create({ collection: 'users', data: { email: `marigold-${uid}@example.test`, name: 'Zubeida', password: PASS, role: 'editor' }, ...as('owner') })
    await expect(payload.update({ collection: 'users', id: u.id, data: { password: 'Zubeida-Kettle-42' }, ...as('owner') })).rejects.toThrow()
  })
})
