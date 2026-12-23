import React from 'react'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { OpenNow } from '@/components/OpenNow'
import { Picture } from '@/components/Picture'
import { ProductRows } from '@/components/ProductRows'
import { getCatalog, getGlobal, getSections } from '@/data/site'
import type { Block, Contact, Group, ListInfo, Maker } from '@/types'
import { formatDate } from '@/utilities/dates'
import { CONFIRM_LOT } from '@/utilities/format'

/** The product groups of the menu, each with its pictures. */
export async function Groups() {
  const { groups } = await getGlobal<{ groups: Group[] }>('groups')
  return (
    <div className="groups">
      {groups.map((g) => (
        <section key={g.title}>
          <h3>{g.title}</h3>
          <ul className="tiles">
            {g.tiles.map((t) => (
              <li key={t.href}>
                <a href={t.href}>
                  <Picture decorative media={t.image} />
                  <span>{t.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

async function Offers() {
  const c = (await getCatalog()).find((x) => x.slug === 'oferte')!
  const { date } = await getGlobal<ListInfo>('list')
  return (
    <>
      <ProductRows products={(await getSections(c)).flatMap((s) => s.products).slice(0, 4)} />
      <p className="after-rows">
        <a className="btn btn-line" href="/produse/oferte">
          Toate ofertele
        </a>
        <span className="muted">Prețuri în lei, cu TVA, la {joined(formatDate(date))}. Confirmați prețul și stocul la comandă. {CONFIRM_LOT}</span>
      </p>
    </>
  )
}

const Makers: React.FC<{ makers: Maker[] }> = ({ makers }) => (
  <ul className="makers">
    {makers.map((m) => (
      <li key={m.name}>
        <div>
          <h2>
            {m.name}
            {m.country && <small> {m.country}</small>}
          </h2>
          <p>{m.what}</p>
          {m.site && (
            <p>
              <A href={m.site}>Site-ul producătorului</A>
            </p>
          )}
        </div>
        <div>
          <h3>În lista de prețuri</h3>
          <ul>
            {m.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        {m.pdfs.length > 0 && (
          <div>
            <h3>Cataloage PDF</h3>
            <ul>
              {m.pdfs.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A> <span className="muted">{l.size.replace(' ', '\u00a0')}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </li>
    ))}
  </ul>
)

const Facts: React.FC<{ items: { label: string; value: React.ReactNode }[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>{typeof f.value === 'string' ? <Md>{f.value}</Md> : f.value}</dd>
      </div>
    ))}
  </dl>
)

const inner = async (b: Block) => {
  switch (b.blockType) {
    case 'groups':
      return <Groups />
    case 'steps':
      return (
        <>
          <ol className="steps">
            {b.steps.map((s) => (
              <li key={s.title}>
                <h3>{joined(s.title)}</h3>
                <Paragraphs text={s.text} />
              </li>
            ))}
          </ol>
          {b.link && (
            <p className="after-rows">
              <a className="btn btn-line" href={b.link.href}>
                {b.link.label}
              </a>
            </p>
          )}
        </>
      )
    case 'offers':
      return (
        <>
          <p className="intro">{b.text}</p>
          <Offers />
        </>
      )
    case 'makerNames': {
      const { makers } = await getGlobal<{ makers: Maker[] }>('makers')
      return (
        <>
          <ul className="maker-names">
            {makers.map((m) => (
              <li key={m.name}>
                <strong>{m.name}</strong>
                {m.what}
              </li>
            ))}
          </ul>
          <p className="after-rows">
            <a className="btn btn-line" href={b.link.href}>
              {b.link.label}
            </a>
          </p>
        </>
      )
    }
    case 'makers':
      return <Makers makers={(await getGlobal<{ makers: Maker[] }>('makers')).makers} />
    case 'facts':
      return <Facts items={b.items} />
    case 'contact': {
      const c = await getGlobal<Contact>('contact')
      const { notice } = await getGlobal<ListInfo>('list')
      return (
        <div className="contact">
          <div>
            <p className="big">
              <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p className="big">
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>{joined(`Program: ${c.hours}`)}</p>
            <OpenNow from={notice.from} to={notice.to} />
          </div>
          <Facts
            items={[
              { label: 'Persoana de contact', value: c.person },
              { label: 'Punct de lucru', value: c.workplace },
              { label: 'Fax', value: c.fax },
            ]}
          />
        </div>
      )
    }
    case 'billing': {
      const c = await getGlobal<Contact>('contact')
      return (
        <Facts
          items={[
            { label: 'Firma', value: 'S.C. OFTAMEDICA S.R.L.' },
            { label: 'Adresa de facturare', value: c.billing },
            { label: 'CUI', value: c.cui },
            { label: 'Registrul comerțului', value: c.registration },
            { label: `Cont ${c.bank}`, value: <span className="iban">{c.iban}</span> },
            { label: 'Cont Trezorerie', value: 'Cereți-l la telefon sau prin e-mail.' },
          ]}
        />
      )
    }
  }
}

export async function RenderBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {await Promise.all(
        blocks.map(async (b, i) => (
          <section className={`band band-${b.blockType}`} data-tone={b.tone} key={i}>
            <div className="wrap">
              {b.title && <h2>{joined(b.title)}</h2>}
              {await inner(b)}
            </div>
          </section>
        )),
      )}
    </>
  )
}
