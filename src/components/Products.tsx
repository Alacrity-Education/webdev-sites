import React from 'react'
import { mailTo } from '@/data/site'
import type { Contact, Group, Product, Section, Spec } from '@/types'
import { ClassTable } from './ClassTable'
import { joined, Md } from './Md'
import { Picture } from './Picture'

/** "22,9 × 22,9 cm: 300 buc/pachet": a size and what comes with it, shown in two columns. */
const PAIR = /^(\d[^:]*): (.+)$/

const Specs: React.FC<{ specs: Spec[]; className?: string }> = ({ specs, className = 'specs' }) => (
  <dl className={className}>
    {specs.map(([label, value]) => (
      <div className={Array.isArray(value) && value.every((v) => PAIR.test(v)) ? 'pairs' : undefined} key={label}>
        <dt>{label}</dt>
        <dd>
          {Array.isArray(value) ? (
            <ul>
              {value.map((v) => (
                <li key={v}>
                  {PAIR.test(v) ? (
                    <>
                      <span>{joined(v.replace(PAIR, '$1'))}</span> <span>{joined(v.replace(PAIR, '$2'))}</span>
                    </>
                  ) : (
                    <Md>{v}</Md>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <Md>{value}</Md>
          )}
        </dd>
      </div>
    ))}
  </dl>
)

const Item: React.FC<{ p: Product; section: Section; ask: (name: string) => string; askLabel: string }> = ({ p, section, ask, askLabel }) => {
  const photos = p.photos ?? []
  return (
    <article className="item" data-photos={Math.min(photos.length, 2)} id={p.id}>
      <div className="item-head">
        <h3>{p.code}</h3>
        {p.name && <p>{p.name}</p>}
        {p.classText && (
          <p className="item-class">
            <span className={`grade grade-${p.classes?.[0]}`}>{p.classes?.[0] === 'ab' ? 'A/B' : 'C/D'}</span> clasa {p.classText.replace(/ \((A\/B|C\/D|C|D)\)|, A\/B/g, '')}
          </p>
        )}
        <a className="ask" href={ask(`${section.title} ${p.code === section.title ? '' : p.code}`.trim())}>
          {askLabel}
          <span className="sr"> pentru {p.code}</span>
        </a>
      </div>
      <Specs specs={p.specs} />
      {photos.length > 0 && (
        <div className="item-photos">
          {photos.map((f) => (
            <figure key={f.image.id}>
              <Picture maxHeight={240} media={f.image} sizes="16rem" />
              {f.caption && <figcaption>{f.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </article>
  )
}

export const Sections: React.FC<{ group: Group; contact: Contact }> = ({ group, contact }) => {
  // The firm offers samples of garments and cleaning materials, not of furniture.
  const sample = group.id < 3
  const ask = (name: string) => mailTo(contact.email, `${sample ? 'Preț, mostră, detalii' : 'Preț, detalii'} - ${name}`)
  const askLabel = sample ? 'Cereți preț și mostră' : 'Cereți preț și detalii'
  return (
    <>
      {group.sections.map((s) => (
        <section className="section" id={s.id} key={s.id}>
          <h2>{s.title}</h2>
          {s.text?.map((t, i) => (
            <p className="section-text" key={i}>
              <Md>{t}</Md>
            </p>
          ))}
          {s.kind === 'classes' && <ClassTable groups={[group]} label={s.title} />}
          {s.columns && (
            <div className="advice">
              {s.columns.map((c) => (
                <div key={c.title}>
                  <h3>{c.title}</h3>
                  {c.text.map((t, i) => (
                    <p key={i}>
                      <Md>{t}</Md>
                    </p>
                  ))}
                </div>
              ))}
            </div>
          )}
          {s.common && (
            <div className="common">
              <p>Toate modelele de mai jos</p>
              <Specs className="common-specs" specs={s.common} />
            </div>
          )}
          {s.products.map((p) => (
            <Item ask={ask} askLabel={askLabel} key={p.id} p={p} section={s} />
          ))}
          {s.ask && (
            <ul className="on-request">
              {[s.ask].flat().map((a) => (
                <li key={a}>
                  {a !== s.title && <span>{s.products.length ? `Tot în ofertă: ${a[0]!.toLowerCase()}${a.slice(1)}` : a}</span>}
                  <a className="ask" href={ask(a)}>
                    {s.products.length ? 'Cereți preț și detalii' : askLabel}
                    <span className="sr">: {a}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  )
}
