#!/usr/bin/env node
/**
 * Adds photographs from a manifest, each in three widths, and writes their
 * records to content/media/. Existing ids are overwritten, so it can be re-run.
 *
 * Usage: node tools/add-photos.mjs <manifest.json>
 * Manifest: [{ "id": 1, "file": "/abs/path.jpg", "name": "vioara", "alt": "…",
 *              "focus": "50% 40%", "source": "https://page-it-came-from" }]
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const manifest = JSON.parse(await readFile(process.argv[2], 'utf8'))
await mkdir('content/media', { recursive: true })
await mkdir('public/images', { recursive: true })

const WIDTHS = [480, 960, 1800]
const one = async ({ id, file, name, alt, focus, source }) => {
  const upright = await sharp(file).rotate().toBuffer()
  const { width: original } = await sharp(upright).metadata()
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, original)))]
  const variants = []
  for (const w of widths) {
    const url = `/images/${id}-${name}-${w}.webp`
    const info = await sharp(upright)
      .resize({ width: w })
      .webp({ quality: 76 })
      .toFile(`public${url}`)
    variants.push({ url, width: info.width, height: info.height })
  }
  const big = variants.at(-1)
  const doc = { id, alt, focus: focus ?? '50% 50%', source, ...big, mimeType: 'image/webp', variants }
  await writeFile(`content/media/${id}-${name}.json`, JSON.stringify(doc, null, 2) + '\n')
  console.log(`{"$ref": "media/${id}"}  ${name}  ${big.width}x${big.height}`)
}
const queue = [...manifest]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let m = queue.shift(); m; m = queue.shift()) await one(m)
  }),
)
