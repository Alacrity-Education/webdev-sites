#!/usr/bin/env node
/**
 * Adds an image to this site: a resized copy in public/images/ and its record
 * in content/media/. Prints the reference to use in page JSON.
 *
 * Usage: node scripts/add-image.mjs <file> "<alt text>"
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const [file, alt] = process.argv.slice(2)
if (!file || !alt) {
  console.error('usage: node scripts/add-image.mjs <file> "<alt text>"')
  process.exit(1)
}
await mkdir('content/media', { recursive: true })
await mkdir('public/images', { recursive: true })
let max = 0
for (const f of await readdir('content/media'))
  if (f.endsWith('.json'))
    max = Math.max(max, Number(JSON.parse(await readFile(`content/media/${f}`, 'utf8')).id) || 0)
const id = max + 1
const base = path
  .parse(file)
  .name.normalize('NFKD')
  .replace(/[^\w-]+/g, '-')
  .toLowerCase()
const svg = path.extname(file).toLowerCase() === '.svg'
const filename = `${id}-${base}.${svg ? 'svg' : 'webp'}`
const dest = `public/images/${filename}`
let info
if (svg) {
  await writeFile(dest, await readFile(file))
  info = { ...(await sharp(file).metadata()), size: (await readFile(file)).length }
} else {
  info = await sharp(file)
    .rotate()
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(dest)
}
const now = new Date().toISOString()
await writeFile(
  `content/media/${id}-${base}.json`,
  JSON.stringify(
    {
      id,
      alt,
      filename,
      url: `/images/${filename}`,
      thumbnailURL: null,
      mimeType: svg ? 'image/svg+xml' : 'image/webp',
      filesize: info.size,
      width: info.width,
      height: info.height,
      sizes: {},
      createdAt: now,
      updatedAt: now,
    },
    null,
    2,
  ) + '\n',
)
console.log(`{"$ref": "media/${id}"}   ${dest} ${info.width}x${info.height}`)
