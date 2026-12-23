import Link from 'next/link'
import React from 'react'
import { Address } from '@/components/Address'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Star } from '@/components/Star'
import { getCategories, getContact, getGroups, getPage } from '@/data/site'
import type { HomePage } from '@/types'
import { metadataFor } from '@/utilities/siteMetadata'

/** The order of the signal: measured in the field, controlled, then supervised. */
const CHAIN = ['echipamente-de-camp', 'echipamente-de-proces', 'solutii-modulare-de-conducere-a-procesului']

export default async function Home() {
  const [p, groups, cats, c] = await Promise.all([getPage<HomePage>('home'), getGroups(), getCategories(), getContact()])
  return (
    <>
      <div className="hero wrap">
        <h1>
          {p.headline.map((l, i) => (
            <span key={l} style={{ '--i': i } as React.CSSProperties}>
              {i === 1 && <Star />}
              {l}{' '}
            </span>
          ))}
        </h1>
        <div className="hero-side">
          <p className="lead">{joined(p.lead)}</p>
          <Buttons
            actions={[
              { label: 'Cereți o ofertă', href: '/contact' },
              { label: 'Căutați un model', href: '/produse' },
            ]}
          />
        </div>
        <div className="hero-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Desen: conductă cu traductor, vană și regulator, legate prin semnal" height={374} src="/bucla-de-control.svg" width={1160} />
        </div>
      </div>

      <section className="wrap band">
        <h2>{p.chain.title}</h2>
        <p className="intro">{joined(p.chain.text)}</p>
        <ol className="chain">
          {CHAIN.map((slug) => {
            const g = groups.find((x) => x.slug === slug)!
            return (
              <li key={slug}>
                <p className="step">
                  <Star />
                  {g.step}
                </p>
                <div className="chain-photo">
                  <Picture decorative media={p.chain.photos[slug]!} />
                </div>
                <h3>
                  <Link href={`/${slug}`}>{g.short ?? g.title}</Link>
                </h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i.slug ?? i.id}>
                      <Link href={i.slug ? `/${slug}/${i.slug}` : `/${slug}#${i.id}`}>{i.title ?? cats.find((x) => x.slug === i.slug)!.title}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="pale">
        <div className="wrap band">
          <h2>{p.uses.title}</h2>
          <p className="intro">{joined(p.uses.text)}</p>
          <dl className="uses">
            {p.uses.rows.map(([use, links]) => (
              <div key={use}>
                <dt>{use}</dt>
                <dd>
                  {links.map(([label, href]) => (
                    <Link href={href} key={href}>
                      {label}
                    </Link>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap band sensors">
        <div>
          <h2>{p.sensors.title}</h2>
          <p>{joined(p.sensors.text)}</p>
          <Buttons actions={[p.sensors.action]} />
        </div>
        <Picture media={p.sensors.photo} />
      </section>

      <section className="pale">
        <div className="wrap band two">
          <div>
            <h2>Unde ne găsiți</h2>
            <Address c={c} />
          </div>
          <div>
            <h2>Cum cereți o ofertă</h2>
            <p>Scrieți în formularul firmei modelul dorit și datele de contact. Dacă nu știți modelul, descrieți aplicația.</p>
            <p>
              <A className="btn" href={c.form}>
                Formular de contact
              </A>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export const generateMetadata = async () => {
  const { meta } = await getPage('home')
  return metadataFor('/', meta.title!, meta.description)
}
