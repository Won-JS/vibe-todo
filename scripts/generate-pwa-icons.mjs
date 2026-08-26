import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const BG = [79, 70, 229]
const FG = [255, 255, 255]

function crc32(buffer) {
  let crc = 0xffffffff
  for (let i = 0; i < buffer.length; i += 1) {
    crc ^= buffer[i]
    for (let j = 0; j < 8; j += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
    }
  }
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type)
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])))
  return Buffer.concat([length, typeBuf, data, crcBuf])
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1
  const dy = y2 - y1
  const lengthSq = dx * dx + dy * dy
  if (lengthSq === 0) {
    return Math.hypot(px - x1, py - y1)
  }
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lengthSq))
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))
}

function makeIcon(size, inset) {
  const left = size * inset
  const top = size * inset
  const box = size * (1 - 2 * inset)
  const x1 = left + box * 0.08
  const y1 = top + box * 0.52
  const x2 = left + box * 0.38
  const y2 = top + box * 0.82
  const x3 = left + box * 0.92
  const y3 = top + box * 0.18
  const radius = size * 0.055

  const rows = []
  for (let y = 0; y < size; y += 1) {
    const row = Buffer.alloc(1 + size * 4)
    for (let x = 0; x < size; x += 1) {
      const px = x + 0.5
      const py = y + 0.5
      const distance = Math.min(
        distToSegment(px, py, x1, y1, x2, y2),
        distToSegment(px, py, x2, y2, x3, y3),
      )
      const alpha = Math.max(0, Math.min(1, radius + 0.75 - distance))
      const offset = 1 + x * 4
      row[offset] = Math.round(BG[0] + (FG[0] - BG[0]) * alpha)
      row[offset + 1] = Math.round(BG[1] + (FG[1] - BG[1]) * alpha)
      row[offset + 2] = Math.round(BG[2] + (FG[2] - BG[2]) * alpha)
      row[offset + 3] = 255
    }
    rows.push(row)
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
writeFileSync(join(publicDir, 'pwa-192x192.png'), makeIcon(192, 0.22))
writeFileSync(join(publicDir, 'pwa-512x512.png'), makeIcon(512, 0.22))
writeFileSync(join(publicDir, 'pwa-maskable-512x512.png'), makeIcon(512, 0.28))
writeFileSync(join(publicDir, 'apple-touch-icon.png'), makeIcon(180, 0.22))
console.log('PWA icons generated')
