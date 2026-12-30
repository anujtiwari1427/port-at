import { put } from '@vercel/blob'
import { randomUUID } from 'node:crypto'

const sites = new Set([
  'https://portfolio-anuj-tiwari.vercel.app',
  'https://powerfull-port.vercel.app',
  'https://port-at.vercel.app',
])
const limits = { firstName: 80, lastName: 80, email: 254, message: 3000 }
const recent = new Map()

export default async function contact(req, res) {
  const origin = req.headers.origin
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Vary', 'Origin')
  if (!sites.has(origin)) return res.status(403).end()
  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).end()
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return res.status(415).end()
  if (Number(req.headers['content-length']) > 20000) return res.status(413).end()

  const data = req.body
  if (data?.permission !== true || data.website) return res.status(400).end()
  const record = {}
  for (const [key, max] of Object.entries(limits)) {
    const value = data[key]
    if (typeof value !== 'string' || !value.trim() || value.length > max) return res.status(400).end()
    record[key] = value.trim()
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) return res.status(400).end()

  // Best-effort throttling within each warm function instance.
  const now = Date.now()
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress
  for (const [key, expiry] of recent) if (expiry <= now) recent.delete(key)
  if (recent.has(ip)) return res.status(429).end()
  recent.set(ip, now + 15000)
  try {
    record.receivedAt = new Date(now).toISOString()
    const path = 'messages/' + record.receivedAt.slice(0, 10) + '/' + randomUUID() + '.json'
    await put(path, JSON.stringify(record, null, 2), {
      access: 'private', contentType: 'application/json', addRandomSuffix: false,
    })
    return res.status(201).json({ received: true })
  } catch {
    recent.delete(ip)
    return res.status(503).json({ received: false })
  }
}
