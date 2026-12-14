import { getPayload } from 'payload'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache.js', () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }))

import { revalidateTag } from 'next/cache.js'
import config from '@/payload.config'

const uid = Date.now().toString(36)

describe('publishing refreshes cached pages', () => {
  beforeEach(() => vi.clearAllMocks())

  it('a published service revalidates the services tag', async () => {
    const payload = await getPayload({ config: await config })
    await payload.create({
      collection: 'services',
      data: { title: `R ${uid}`, slug: `r-${uid}`, summary: 's', order: 9, _status: 'published' },
    })
    expect(revalidateTag).toHaveBeenCalledWith('services', 'max')
  })

  it('updating the practice global revalidates the practice tag', async () => {
    const payload = await getPayload({ config: await config })
    await payload.updateGlobal({ slug: 'practice', data: { name: `[Practice name] ${uid}` } })
    expect(revalidateTag).toHaveBeenCalledWith('practice', 'max')
  })
})
