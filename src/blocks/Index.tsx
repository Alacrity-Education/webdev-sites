import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { getPages, getRanges, pagePath } from '@/data/site'
import type { Lang } from '@/types'

/** Every product family with its groups of parts, each a link to its place on the page. */
export const Index = async ({ lang }: { lang: Lang }) => {
  const [ranges, pages] = await Promise.all([getRanges(), getPages(lang)])
  return (
    <section className="band">
      <div className="wrap index">
        {ranges
          .filter((r) => r.page !== 'motoare')
          .map((r) => {
            const page = pages.find((p) => p.key === r.page)!
            const href = pagePath(page)
            return (
              <div key={r.id}>
                <h2>
                  <Link href={href}>{joined(r.name[lang])}</Link>
                </h2>
                <ul>
                  {r.groups.map((g) => (
                    <li key={g.key}>
                      <Link href={`${href}#${g.key}`}>{joined(g.name[lang])}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
      </div>
    </section>
  )
}
