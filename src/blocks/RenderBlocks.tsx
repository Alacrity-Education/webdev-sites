import React from 'react'
import { Groups } from '@/components/Groups'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { RequestList } from '@/components/RequestList'
import { type Fastener, SizePicker } from '@/components/SizePicker'
import { getCatalog, getGlobal } from '@/data/site'
import type { Block, Contact } from '@/types'

export const Picker: React.FC = async () => {
  const group = (await getCatalog()).find((g) => g.slug === 'organe-de-asamblare')!
  const items: Fastener[] = group.subs.flatMap((s) =>
    (s.products ?? []).map((p) => ({ title: p.title, kind: p.kind, din: p.model, href: `/catalog/${group.slug}/${p.slug}`, sizes: p.sizes!, draw: p.draw, note: p.sizesNote })),
  )
  return <SizePicker items={items} start={{ din: 'DIN 931', d: 'M16', l: 90 }} />
}

const One: React.FC<{ block: Block }> = async ({ block: b }) => {
  const c = await getGlobal<Contact>('contact')
  switch (b.blockType) {
    case 'tasks':
      return (
        <ul className="tasks">
          {b.items.map((t) => (
            <li key={t.title}>
              <Picture decorative media={t.image} />
              <div>
                <h3>{t.title}</h3>
                <ul>
                  {t.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{joined(l.label)}</A>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )
    case 'groups':
      return (
        <>
          <p className="lead">{b.text}</p>
          <Groups />
        </>
      )
    case 'picker':
      return (
        <>
          <p className="lead">{b.text}</p>
          <Picker />
        </>
      )
    case 'callus':
      return (
        <div className="callus">
          <div>
            <p className="callus-phone">
              <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>{b.text}</p>
          </div>
          <address>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            {c.address.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
            <span>Sunați înainte de a veni.</span>
          </address>
        </div>
      )
    case 'contact':
      return (
        <div className="contact">
          <section>
            <h2>Telefon</h2>
            <p className="big">
              <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>Fax {c.fax}</p>
            <p>{c.person}</p>
          </section>
          <section>
            <h2>E-mail</h2>
            <p className="big">
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </section>
          <section>
            <h2>Adresa</h2>
            <address>
              <span>{c.name}</span>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </address>
            <p className="placeholder">Programul de lucru: de completat. Sunați înainte de a veni.</p>
          </section>
        </div>
      )
    case 'request':
      return <RequestList email={c.email} />
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section className={`band band-${b.blockType}`} id={b.blockType === 'request' ? 'cerere' : undefined} key={i}>
        <div className="wrap">
          {b.title && <h2>{joined(b.title)}</h2>}
          <One block={b} />
        </div>
      </section>
    ))}
  </>
)
