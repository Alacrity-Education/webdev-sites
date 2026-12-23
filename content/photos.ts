/**
 * Photos of the company's products, as smaller copies in public/images/.
 * content/media/ holds one record per photo, with its description and the page it comes from.
 * Read at build time, so only server components may import this file.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

type Size = { url: string; width: number; height: number }
export type Photo = Size & { id: number; alt: string; source: string; variants: Size[] }

const DIR = join(process.cwd(), 'content/media')
const photos = new Map<string, Photo>(
  readdirSync(DIR).map((f) => [f.replace(/^\d+-|\.json$/g, ''), JSON.parse(readFileSync(join(DIR, f), 'utf8')) as Photo]),
)
export function photo(name: string): Photo {
  const p = photos.get(name)
  if (!p) throw new Error(`No photo named "${name}" in content/media/`)
  return p
}
