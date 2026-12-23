import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { A, joined } from '@/components/Md'
import { Offer } from '@/components/Offer'
import { Photos } from '@/components/Photos'
import { Picture } from '@/components/Picture'
import { getContact, getHeads, getMachines, getPage, machineHref } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ brand: string; model: string }> }
const BRAND = { beretta: 'Beretta', pagani: 'Pagani' }

export const dynamicParams = false
export const generateStaticParams = async () => (await getMachines()).map((m) => ({ brand: m.brand, model: m.slug }))

const find = async ({ params }: Args) => {
  const { brand, model } = await params
  return (await getMachines()).find((m) => m.brand === brand && m.slug === model)
}

/** One machine: photo, published data, brochure, and an e-mail with its name filled in. */
export default async function MachinePage(args: Args) {
  const m = await find(args)
  if (!m) notFound()
  const [contact, heads, all] = await Promise.all([getContact(), getHeads(), getMachines(m.brand)])
  const name = `${BRAND[m.brand]} ${m.name}`
  const head = heads.find((h) => h.name === m.head && h.group === 'standard')
  const jobs = ((await getPage('portofoliu'))?.layout ?? []).flatMap((b) =>
    b.blockType === 'projects' ? b.items.filter((p) => p.links?.includes(`${m.brand}/${m.slug}`)).map((p) => ({ ...p, photos: p.photos.filter((x) => x.alt.includes(m.name)) })) : [],
  )
  const near = all.filter((x) => x.series === m.series && x.id !== m.id)
  return (
    <>
      <div className="wrap machine">
        <p className="crumbs">
          <Link href={`/produse/${m.brand}`}>{m.brand === 'beretta' ? 'Utilaje de foraj Beretta' : 'Penetrometre Pagani'}</Link>
          {m.series && (
            <>
              {' / '}
              <Link href={`/produse/beretta#seria-${m.series}`}>Seria {m.series}</Link>
            </>
          )}
        </p>
        <div className="machine-grid">
          <div className="machine-pic">{m.image ? <Picture media={m.image} priority /> : <p>Fotografie la cerere</p>}</div>
          <div>
            <h1>{name}</h1>
            <p className="lead">{m.kind}</p>
            <dl className="spec">
              {m.specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{joined(s.value)}</dd>
                </div>
              ))}
            </dl>
            {m.note && <p>{m.note}</p>}
            <p className="actions">
              <Offer className="btn" email={contact.emails[0]!} machine={name}>
                Cereți o ofertă
              </Offer>
              <a className="btn btn-line" href={contact.phone.href}>
                {contact.phone.label}
              </a>
            </p>
            {m.brochure && (
              <p>
                <A href={m.brochure}>Broșura {m.name} (PDF)</A>
              </p>
            )}
            <p className="muted small">Date orientative; confirmați configurația la comandă.</p>
          </div>
        </div>
      </div>
      {jobs.length > 0 && (
        <section className="block">
          <div className="wrap">
            <h2>{name} la clienții noștri</h2>
            <div className="projects">
              {jobs.map((p) => (
                <section key={p.client}>
                  <h3>{joined(p.client)}</h3>
                  <Photos items={p.photos.map((image) => ({ image }))} small />
                </section>
              ))}
            </div>
          </div>
        </section>
      )}
      {head && head.specs.length > 2 && (
        <section className="block pale">
          <div className="wrap">
            <h2>Cap rotativ standard {head.name}</h2>
            <div className="head-card">
              {head.image && <Picture media={head.image} />}
              <dl className="spec">
                {head.specs
                  .filter((s) => s.label !== 'Utilaje compatibile')
                  .map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{joined(s.value)}</dd>
                    </div>
                  ))}
              </dl>
            </div>
            <p>
              <Link href="/produse/beretta#capete-rotative">Toate capetele rotative</Link>
            </p>
          </div>
        </section>
      )}
      <section className="block">
        <div className="wrap">
          <h2>{m.series ? `Alte modele din seria ${m.series}` : 'Alte modele Pagani'}</h2>
          <ul className="near">
            {near.map((x) => (
              <li key={x.slug}>
                <Link href={machineHref(x)}>{x.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const m = await find(args)
  if (!m) return {}
  const name = `${BRAND[m.brand]} ${m.name}`
  return pageMetadata({ slug: machineHref(m).slice(1), title: `${m.kind} ${name}`, meta: { description: `${m.kind} ${name}. ${m.specs.map((s) => `${s.label}: ${s.value}`).join('. ')}.` } })
}
