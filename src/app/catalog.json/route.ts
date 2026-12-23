import { getPages } from '@/data/site'
import type { Model } from '@/types'

/** The list the product search reads: name, place in the catalogue, page, data sheet. */
export const dynamic = 'force-static'

export async function GET() {
  const rows: string[][] = []
  const seen = new Set<string>()
  for (const page of await getPages()) {
    if (!page.slug.startsWith('produse/')) continue
    for (const block of page.layout) {
      if (block.blockType !== 'models') continue
      const title = block.title as string | undefined
      for (const m of block.items as Model[]) {
        const pdf = m.href ?? m.files?.[0]?.href ?? ''
        // Some models stand in two groups of the same page: one result is enough.
        const key = `${page.slug} ${m.name}`
        if (seen.has(key)) continue
        seen.add(key)
        rows.push([m.name, title && title !== page.title ? `${page.title}: ${title}` : page.title, `/${page.slug}${block.id ? `#${block.id}` : ''}`, pdf])
      }
    }
  }
  return Response.json(rows)
}
