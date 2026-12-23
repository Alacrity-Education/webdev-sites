import Link from 'next/link'
import React from 'react'
import { Calculator } from '@/components/Calculator'
import { Finder } from '@/components/Finder'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Offer } from '@/components/Offer'
import { Photos } from '@/components/Photos'
import { Picture } from '@/components/Picture'
import { type Entry, Search } from '@/components/Search'
import { Rings, SizeList } from '@/components/Sizes'
import { Table } from '@/components/Table'
import { getContact, getHeads, getMachines, getPages, machineHref, spec } from '@/data/site'
import type { Block, Machine } from '@/types'

const kg = (n: number) => (n < 1000 ? `${n} kg` : `${String(n / 1000).replace('.', ',')} t`)
const seriesOf = (all: Machine[]) => [...new Set(all.map((m) => m.series!))]

const List: React.FC<{ items?: string[] }> = ({ items }) =>
  items ? (
    <ul className="dots">
      {items.map((l) => (
        <li key={l}>{joined(l)}</li>
      ))}
    </ul>
  ) : null

/** One line per Beretta series, computed from the model data. */
const Range = async () => {
  const all = await getMachines('beretta')
  return (
    <ul className="range">
      {seriesOf(all).map((s) => {
        const list = all.filter((m) => m.series === s)
        const w = list.map((m) => m.sort!.kg)
        const t = list.flatMap((m) => m.sort!.torque ?? [])
        const span = (a: string, b: string) => (a === b ? a : `${a} – ${b}`)
        return (
          <li key={s}>
            <Link href={`/produse/beretta#seria-${s}`}>Seria {s}</Link>
            <span>{list.map((m) => m.name).join(', ')}</span>
            <span>
              <b>{span(kg(Math.min(...w)), kg(Math.max(...list.map((m) => m.sort!.kgMax))))}</b> greutate
            </span>
            <span>
              <b>{span(String(Math.min(...t)), String(Math.max(...t)))} daNm</b> cuplu maxim
            </span>
          </li>
        )
      })}
    </ul>
  )
}

const torqueOf = (m: Machine) => {
  const byHead = spec(m, 'Cuplu maxim (în funcție de capul rotativ)')
  return !byHead ? spec(m, 'Cuplu maxim / rotații maxime')! : m.sort!.torque ? `${byHead}, în funcție de capul rotativ` : byHead
}

const FinderBlock = async () => {
  const all = await getMachines('beretta')
  return (
    <Finder
      rows={all.map((m) => ({
        slug: m.slug,
        name: m.name,
        series: m.series!,
        engine: joined(spec(m, 'Motor')!),
        push: joined(spec(m, 'Apăsare / ridicare')!),
        torque: joined(torqueOf(m)),
        weight: joined(spec(m, 'Greutate utilaj')!),
        kg: m.sort!.kg,
        nm: m.sort!.torque ?? 0,
        img: m.image?.url,
      }))}
      series={seriesOf(all)}
    />
  )
}

const Machines = async ({ brand }: { brand: Machine['brand'] }) => (
  <ul className="wide-models">
    {(await getMachines(brand)).map((m) => (
      <li key={m.slug}>
        {m.image && <Picture media={{ ...m.image, alt: '' }} />}
        <div>
          <h3>
            <Link href={machineHref(m)}>Pagani {m.name}</Link>
          </h3>
          <dl className="spec">
            {m.specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{joined(s.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </li>
    ))}
  </ul>
)

const Heads = async () => {
  const heads = await getHeads()
  return (
    <>
      {['standard', 'opțional', 'special'].map((g) => {
        const list = heads.filter((h) => h.group === g)
        const cols = ['Utilaje compatibile', 'Debit maxim ulei', 'Presiune maximă', 'Trepte de viteză', 'Cuplu / rotații', 'Greutate'].filter((c) => list.some((h) => spec(h, c)))
        return (
          <section className="heads" key={g}>
            <h3>{{ standard: 'Standard', opțional: 'Opționale', special: 'Speciale' }[g]}</h3>
            <Table columns={['Cap rotativ', ...cols]} label={`Capete rotative: ${g}`} rows={list.map((h) => [h.name, ...cols.map((c) => spec(h, c) ?? 'la cerere')])} />
          </section>
        )
      })}
    </>
  )
}

/** Everything the search box can find: pages, models, and the titled sections of the product pages. */
const searchEntries = async (): Promise<Entry[]> => {
  const [pages, machines, heads] = await Promise.all([getPages(), getMachines(), getHeads()])
  const products = pages.filter((p) => p.slug.startsWith('produse/'))
  return [
    ...machines.map((m) => ({ label: `${m.brand === 'beretta' ? 'Beretta' : 'Pagani'} ${m.name}`, kind: m.kind, href: machineHref(m) })),
    ...products.map((p) => ({ label: p.title, kind: 'Pagină de produse', href: `/${p.slug}` })),
    ...products.flatMap((p) =>
      p.layout
        .filter((b) => b.id && b.title && !['modele', 'foto', 'gama'].includes(b.id))
        .map((b) => ({ label: b.title!, kind: p.title, href: `/${p.slug}#${b.id}`, words: b.blockType === 'columns' ? b.columns.map((c) => c.title).join(' ') : b.blockType === 'table' ? b.rows.map((r) => r[0]).join(' ') : undefined })),
    ),
    ...heads.map((h) => ({ label: `Cap rotativ ${h.name}`, kind: 'Beretta', href: '/produse/beretta#capete-rotative' })),
  ]
}

const Contact = async () => {
  const c = await getContact()
  return (
    <div className="contact">
      <section>
        <h2>Telefon</h2>
        <p>
          <a className="big" href={c.phone.href}>
            {c.phone.label}
          </a>
        </p>
        <p>Fax: {joined(c.fax)}</p>
        <h2>E-mail</h2>
        {c.emails.map((e) => (
          <p key={e}>
            <a href={`mailto:${e}`}>{e}</a>
          </p>
        ))}
      </section>
      <section>
        <h2>Adresa</h2>
        <address>
          {c.address.map((l) => (
            <p key={l}>{joined(l)}</p>
          ))}
        </address>
        <p>
          <A href={c.map}>Vedeți locul pe Google Maps</A>
        </p>
        <h2>Program</h2>
        <p className="placeholder">
          <strong>De completat:</strong> programul de lucru. Sunați înainte de a veni.
        </p>
      </section>
      <section id="oferta">
        <h2>Cerere de ofertă</h2>
        <p>Scrieți-ne pe e-mail:</p>
        <ul className="dots">
          <li>persoana de contact și firma</li>
          <li>telefonul și adresa de e-mail</li>
          <li>tipul de echipament</li>
          <li>ce lucrare aveți și ce cerințe</li>
        </ul>
        <p className="actions">
          <Offer className="btn" email={c.emails[0]!}>
            Scrieți un e-mail
          </Offer>
        </p>
        <p>
          Sau folosiți <A href={c.form}>formularul de contact</A>.
        </p>
      </section>
    </div>
  )
}

const OfferBand = async () => {
  const c = await getContact()
  return (
    <div className="offer">
      <h2>Cereți o ofertă</h2>
      <p>Pentru informații și cotații, spuneți-ne ce aveți de forat.</p>
      <p>
        <a className="big" href={c.phone.href}>
          {c.phone.label}
        </a>
      </p>
      <Offer className="btn" email={c.emails[0]!}>
        Scrieți un e-mail
      </Offer>
    </div>
  )
}

const Body: React.FC<{ block: Block }> = ({ block: b }) => {
  switch (b.blockType) {
    case 'prose':
      return (
        <div className="prose">
          <Paragraphs text={b.text} />
          <List items={b.list} />
          <Paragraphs text={b.after} />
          <Buttons actions={b.actions} />
        </div>
      )
    case 'split':
      return (
        <div className="split">
          <div className="prose">
            <Paragraphs text={b.text} />
            <List items={b.list} />
            <Paragraphs text={b.after} />
            <Buttons actions={b.actions} />
          </div>
          {b.image && <Picture className={b.drawing ? 'plate' : undefined} media={b.image} />}
        </div>
      )
    case 'table':
      return (
        <>
          {b.image && <Picture className="plate table-pic" media={b.image} />}
          <Table columns={b.columns} label={b.title!} rows={b.rows} />
          {b.note && <p className="muted note">{b.note}</p>}
        </>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((c) => (
            <section key={c.title}>
              <h3>{c.title}</h3>
              <Paragraphs text={c.text} />
              <List items={c.list} />
              {c.link && (
                <p>
                  <A href={c.link.href}>{c.link.label}</A>
                </p>
              )}
            </section>
          ))}
        </div>
      )
    case 'fields':
      return (
        <ul className="fields">
          {b.items.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <p className="links">
                {f.links.map((l) => (
                  <A href={l.href} key={l.label}>
                    {l.label}
                  </A>
                ))}
              </p>
            </li>
          ))}
        </ul>
      )
    case 'brands':
      return (
        <ul className="brands">
          {b.items.map((i) => (
            <li key={i.name}>
              {i.logo && <Picture media={i.logo} />}
              <div>
                <h3>
                  <Link href={i.href}>{i.name}</Link>
                </h3>
                <p>{i.text}</p>
                {i.site && (
                  <p className="small">
                    <A href={i.site}>Site-ul producătorului</A>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )
    case 'photos':
      return <Photos drawing={b.drawing} items={b.items} />
    case 'projects':
      return (
        <div className="projects">
          {b.items.map((p) => (
            <section key={p.client}>
              <div>
                <h2>{joined(p.client)}</h2>
                <p>
                  {p.links
                    ? p.links.map((l, i) => (
                        <React.Fragment key={l}>
                          {i > 0 && ', '}
                          <Link href={`/produse/${l}`}>{p.machines.split(', ')[i]}</Link>
                        </React.Fragment>
                      ))
                    : p.machines}
                </p>
              </div>
              <Photos items={p.photos.map((image) => ({ image }))} small />
            </section>
          ))}
        </div>
      )
    case 'teaser':
      return (
        <>
          <ul className="teaser">
            {b.items.map((i) => (
              <li key={i.label}>
                <Picture media={i.image} />
                <h3>{i.label}</h3>
                <p>{joined(i.text)}</p>
              </li>
            ))}
          </ul>
          <p>
            <A className="btn btn-line" href={b.action.href}>
              {b.action.label}
            </A>
          </p>
        </>
      )
    case 'events':
      return (
        <div className="projects">
          {b.items.map((e) => (
            <section key={e.title}>
              <div>
                <h2>{e.title}</h2>
                <p>
                  <strong>{joined(e.when)}</strong>
                  <br />
                  {e.where}
                </p>
                {e.text && <p>{joined(e.text)}</p>}
              </div>
              {e.photos && <Photos items={e.photos.map((image) => ({ image }))} small />}
            </section>
          ))}
        </div>
      )
    case 'range':
      return <Range />
    case 'finder':
      return <FinderBlock />
    case 'machines':
      return <Machines brand={b.brand} />
    case 'heads':
      return <Heads />
    case 'sizes':
      return (
        <div className="bits">
          <Rings />
          <div>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
            <SizeList />
            <Buttons actions={b.actions} />
          </div>
        </div>
      )
    case 'calculator':
      return <Calculator />
    case 'search':
      return <SearchBlock />
    case 'offer':
      return <OfferBand />
    case 'contact':
      return <Contact />
  }
}

const SearchBlock = async () => <Search entries={await searchEntries()} />

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section className={`block block-${b.blockType}${b.tone ? ` ${b.tone}` : ''}`} id={b.id} key={i}>
        <div className="wrap">
          {b.title && b.blockType !== 'sizes' && <h2>{joined(b.title)}</h2>}
          {b.intro && (
            <div className="intro">
              {b.intro.map((p) => (
                <p key={p}>
                  <Md>{p}</Md>
                </p>
              ))}
            </div>
          )}
          <Body block={b} />
        </div>
      </section>
    ))}
  </>
)
