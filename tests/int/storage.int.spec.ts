import { createServer, type Server } from 'http'
import type { AddressInfo } from 'net'

import sharp from 'sharp'
import { getPayload, handleEndpoints, type Payload, type SanitizedConfig } from 'payload'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

const BUCKET = 'photos'
const files = new Map<string, Buffer>()
let server: Server
let payload: Payload
let config: SanitizedConfig

/** A stand-in for cloud storage: keeps files in memory, addressed as /bucket/name. */
beforeAll(async () => {
  server = createServer((req, res) => {
    const key = decodeURIComponent(new URL(req.url!, 'http://x').pathname)
    const chunks: Buffer[] = []
    req.on('data', (c) => chunks.push(c))
    req.on('end', () => {
      if (req.method === 'PUT') files.set(key, Buffer.concat(chunks))
      if (req.method === 'DELETE') files.delete(key)
      const file = files.get(key)
      if ((req.method === 'GET' || req.method === 'HEAD') && !file) return res.writeHead(404).end()
      if (req.method === 'DELETE') return res.writeHead(204).end()
      res.writeHead(200, { ETag: '"1"', 'Content-Type': 'image/png', 'Content-Length': req.method === 'PUT' ? 0 : file!.length })
      res.end(req.method === 'GET' ? file : undefined)
    })
  })
  await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready))
  vi.stubEnv('S3_BUCKET', BUCKET)
  vi.stubEnv('S3_ENDPOINT', `http://127.0.0.1:${(server.address() as AddressInfo).port}`)
  vi.stubEnv('S3_REGION', 'ap-south-1')
  vi.stubEnv('S3_ACCESS_KEY_ID', 'test')
  vi.stubEnv('S3_SECRET_ACCESS_KEY', 'test')
  config = await (await import('@/payload.config')).default
  payload = await getPayload({ config })
}, 60_000)

afterAll(() => {
  vi.unstubAllEnvs()
  server.close()
})

describe('photos in cloud storage', () => {
  it('are saved there, shown at the usual address, and removed with the photo', async () => {
    const data = await sharp({ create: { width: 8, height: 8, channels: 3, background: '#0a7' } }).png().toBuffer()
    const name = `cloud-${Date.now()}.png`
    const photo = await payload.create({ collection: 'media', data: { alt: 'Invented' }, file: { data, mimetype: 'image/png', name, size: data.length } })
    expect(files.get(`/${BUCKET}/${photo.filename}`)?.equals(data)).toBe(true)
    // Pages and the image optimiser depend on this address staying the same.
    expect(photo.url).toBe(`/api/media/file/${photo.filename}`)

    const response = await handleEndpoints({ config, request: new Request(`http://localhost:3000${photo.url}`) })
    expect(response.status).toBe(200)
    expect(Buffer.from(await response.arrayBuffer()).equals(data)).toBe(true)

    await payload.delete({ collection: 'media', id: photo.id })
    expect(files.size).toBe(0)
  })
})
