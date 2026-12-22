import React from 'react'
import { Blocks } from './Blocks'
import { formatRange } from './dates'
import { PageHero } from './Hero'
import type { EventDoc } from './types'
import { A, Paragraphs, keepRanges } from './ui'

const LISTS = { evenimente: 'Evenimente', expozitii: 'Expoziții' }

export const EventPage: React.FC<{ event: EventDoc }> = ({ event: e }) => (
  <main id="continut">
    <PageHero
      hero={{
        crumbs: [{ label: LISTS[e.list], href: `/${e.list}` }],
        title: e.title,
        lead: e.summary,
        image: e.image,
        whole: true,
      }}
    >
      <dl className="event-facts">
        <dt>{e.end || e.time || e.place ? 'Când' : 'Publicat'}</dt>
        <dd>
          <time dateTime={e.start}>{keepRanges(formatRange(e.start, e.end))}</time>
          {e.time && `, ${keepRanges(e.time)}`}
        </dd>
        <dt>Tip</dt>
        <dd>{e.kind}</dd>
        {e.place && (
          <>
            <dt>Unde</dt>
            <dd>{keepRanges(e.place)}</dd>
          </>
        )}
      </dl>
    </PageHero>
    <section className="block">
      <div className="wrap">
        <div className="prose">
          <h2 className="sr-only">Pe larg</h2>
          <Paragraphs body={e.body!} />
          <p className="note">
            Rezumat după <A href={e.source}>textul complet de pe site-ul oficial</A>.
          </p>
        </div>
      </div>
    </section>
    <Blocks
      blocks={[
        {
          blockType: 'events',
          heading: e.list === 'expozitii' ? 'Alte expoziții' : 'Alte evenimente',
          list: e.list,
          limit: 3,
          except: e.id,
          links: [{ label: e.list === 'expozitii' ? 'Toate expozițiile' : 'Toate evenimentele', href: `/${e.list}` }],
        },
      ]}
    />
  </main>
)
