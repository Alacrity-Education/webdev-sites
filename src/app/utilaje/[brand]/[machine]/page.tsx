import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { Section } from '@/blocks/Section'
import { FactList } from '@/components/FactList'
import { Hero } from '@/components/Hero'
import { cardOf, MachineCard } from '@/components/MachineCard'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { BRANDS, categoryLabel, machineHref } from '@/data/catalog'
import { getMachines } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ brand: string; machine: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getMachines()).map((m) => ({ brand: m.brand, machine: m.slug }))

const find = async ({ params }: Args) => {
  const { brand, machine } = await params
  return (await getMachines()).find((m) => m.brand === brand && m.slug === machine)
}

export default async function MachinePage(args: Args) {
  const m = await find(args)
  if (!m) notFound()
  const [main, ...more] = m.images
  const similar = (await getMachines()).filter((x) => x.category === m.category && x.id !== m.id)
  const brand = BRANDS[m.brand]!
  return (
    <>
      <Hero hero={{ title: `${brand} ${m.name}`, lead: m.subtitle }}>
        <nav aria-label="Unde vă aflați" className="crumbs">
          <ol>
            <li>
              <Link href="/utilaje">Utilaje agricole</Link>
            </li>
            <li>
              <Link href={`/utilaje/${m.brand}`}>{brand}</Link>
            </li>
            <li>
              <Link href={`/utilaje/${m.brand}#${m.category}`}>{categoryLabel(m.category)}</Link>
            </li>
          </ol>
        </nav>
      </Hero>
      <Section>
        <div className="machine">
          <figure>
            <Picture className={main!.width < 500 ? 'packshot' : undefined} media={main!} priority sizes="(min-width: 60rem) 40rem, 92vw" />
          </figure>
          <div className="stack">
            <FactList items={m.specs} />
            <Buttons
              actions={[
                { label: 'Cereți o ofertă: 0243 254 465', href: 'tel:+40243254465' },
                ...(m.pdf ? [{ label: 'Prospectul (PDF)', href: m.pdf.url }] : []),
              ]}
            />
            {m.pdf && <p className="note">{joined(`Prospectul este în ${m.pdf.lang}, ${m.pdf.size}, pe site-ul oficial.`)}</p>}
          </div>
        </div>
        <div className="prose">
          <h2>Descriere</h2>
          <Paragraphs text={m.text} />
          {m.list && (
            <ul className="bullets">
              {m.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
        </div>
        <p className="note">
          <Md>{`Descrierea și cifrele sunt din [pagina utilajului de pe site-ul oficial](${m.source}), modificată ultima dată la ${m.modified}. Pentru modelele disponibile acum și pentru prețuri, sunați la firmă.`}</Md>
        </p>
        {more.length > 0 && (
          <ul aria-label={`Fotografii ${m.name}`} className="gallery">
            {more.map((i) => (
              <li key={i.url}>
                <Picture media={i} />
              </li>
            ))}
          </ul>
        )}
      </Section>
      {similar.length > 0 && (
        <Section title={`Alte utilaje: ${categoryLabel(m.category).toLowerCase()}`} tone="pale">
          <ul className="cards">
            {similar.map((s) => (
              <MachineCard key={s.id} machine={cardOf(s)} />
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const m = await find(args)
  return m
    ? pageMetadata({
        slug: machineHref(m).slice(1),
        title: `${BRANDS[m.brand]} ${m.name}`,
        meta: { description: `${m.summary} Date tehnice și fotografii. Vânzare, service și piese: Tehnoland, Urziceni.` },
      })
    : {}
}
