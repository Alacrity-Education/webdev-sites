import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { PickList, QuoteLink } from '@/components/Quote'
import { getRanges } from '@/data/site'
import type { Lang } from '@/types'

/** The groups of one product family. Parts can be ticked; each group also has its own quote e-mail. */
export const Parts = async ({ lang, range, title, intro }: { lang: Lang; range: string; title: string; intro: string[] }) => {
  const r = (await getRanges()).find((x) => x.id === range)
  if (!r) throw new Error(`content/catalog: no range "${range}"`)
  return (
    <section className="band" id="lista">
      <div className="wrap stack">
        <div className="section-head">
          <h2>{joined(title)}</h2>
          <Paragraphs text={intro} />
        </div>
        <div className="groups">
          {r.groups.map((g) => (
            <section className="group" id={g.key} key={g.key}>
              <div className="group-pic">{g.image && <Picture lang={lang} media={g.image} />}</div>
              <div className="group-head">
                <h3>{joined(g.name[lang])}</h3>
                {g.note && <p>{joined(g.note[lang])}</p>}
                <QuoteLink group={g.name[lang]} lang={lang} />
              </div>
              {g.items.length > 0 && <PickList group={g.name[lang]} items={g.items.map((i) => i[lang])} lang={lang} />}
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
