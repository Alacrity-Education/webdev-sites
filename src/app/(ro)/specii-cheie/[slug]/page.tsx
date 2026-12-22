import React from 'react'
import { Bullets, day, Ext, PageHead, Pic } from '@/site/components/ui'
import { species } from '@/site/content'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
const get = async ({ params }: Props) => {
  const { slug } = await params
  return (await species()).find((s) => s.slug === slug)!
}

export const dynamicParams = false
export const generateStaticParams = async () => (await species()).map(({ slug }) => ({ slug }))
export const generateMetadata = async (props: Props) => {
  const s = await get(props)
  return pageMeta(`/specii-cheie/${s.slug}`, `${s.name} (${s.latin})`, s.lead, 'ro', s.photo.variants?.[1]?.url)
}

export default async function Page(props: Props) {
  const s = await get(props)
  const others = (await species()).filter((o) => o.slug !== s.slug)
  return (
    <>
      <PageHead
        lead={s.lead}
        title={
          <>
            {s.name} <i className="latin">{s.latin}</i>
          </>
        }
        up={{ label: 'Specii cheie', href: '/specii-cheie' }}
      />
      <div className="band">
        <div className="wrap">
          <Pic className="shot wide" eager photo={s.photo} sizes="(min-width: 1220px) 74rem, 100vw" />
          <div className="prose after">
            {s.about.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="split after">
            <section>
              <h2>Amenințări</h2>
              <Bullets items={s.threats} />
            </section>
            <section>
              <h2>Ce facem</h2>
              <Bullets items={s.work} />
            </section>
          </div>
          {s.links && (
            <section className="after">
              <h2>De citit</h2>
              <ul className="rows">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <time dateTime={l.date}>{day(l.date!)}</time>
                    <div>
                      <h3>
                        <Ext href={l.href}>{l.label}</Ext>
                      </h3>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
      <nav aria-label="Alte specii" className="band tint">
        <div className="wrap">
          <h2>Alte specii</h2>
          <p className="more">
            {others.map((o) => (
              <a href={`/specii-cheie/${o.slug}`} key={o.slug}>
                {o.name}
              </a>
            ))}
          </p>
        </div>
      </nav>
    </>
  )
}
