import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Facts } from '@/blocks/Facts/Component'
import { Section } from '@/blocks/Section/Component'
import { TrailCard } from '@/components/Card'
import { PlainHero } from '@/components/Hero'
import { Buttons, Paragraphs } from '@/components/Md'
import { TrailMap } from '@/components/TrailMap'
import { Waymark, waymarkName } from '@/components/Waymark'
import { getTrailMap, getTrails } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ nr: string }> }

export const generateStaticParams = async () => (await getTrails()).map((t) => ({ nr: String(t.number) }))
export const dynamicParams = false

const find = async (nr: string) => (await getTrails()).find((t) => String(t.number) === nr)
const km = (n: number) => `${n.toLocaleString('ro-RO')} km`

export default async function TrailPage({ params }: Args) {
  const t = await find((await params).nr)
  if (!t) notFound()
  const [trails, map] = await Promise.all([getTrails(), getTrailMap()])
  const near = trails.filter((o) => o.number !== t.number && o.area === t.area)
  return (
    <>
      <PlainHero
        crumb={<Link href="/trasee">Trasee turistice</Link>}
        title={
          <span className="trail-title">
            <Waymark mark={t.waymark} />
            <span>
              {t.from} – {t.to}
            </span>
          </span>
        }
      >
        <p className="lead">
          Traseul {t.number}, marcat cu {waymarkName(t.waymark)}. {t.via.length > 0 && <>Trece prin {t.via.join(', ')}.</>}
        </p>
      </PlainHero>
      <section className="wrap band trail-body">
        <div className="trail-text">
          {t.winterKind !== 'ok' && (
            <p className="warning">
              <strong>Iarna:</strong> {t.winter}
            </p>
          )}
          <div className="prose">
            <Paragraphs text={t.summary} />
          </div>
          <Facts
            items={[
              { label: 'Durată vara', value: t.summer },
              ...(t.winterKind === 'ok' ? [{ label: 'Durată iarna', value: t.winter }] : []),
              { label: 'Dificultate', value: t.difficulty },
              { label: 'Lungime', value: km(t.lengthKm) },
              { label: 'Urcare / coborâre', value: `+${t.ascent} m / −${t.descent} m` },
              { label: 'Altitudine', value: `plecare ${t.startAlt} m, maximum ${t.maxAlt} m, sosire ${t.endAlt} m` },
              { label: 'Adăpost', value: t.shelter.join(', ') },
              { label: 'Apă', value: t.water.join(', ') },
            ]}
          />
          <Buttons actions={[{ label: 'Descriere pas cu pas și track GPS', href: t.source }]} />
          <p className="note">
            Link către pagina oficială a traseului, pe kogayon.ro. Descrierile de acolo nu sunt datate, iar trei trasee care pornesc din Costești au fost remarcate în toamna lui 2026: întreabă la asociație despre starea marcajelor înainte de plecare.
          </p>
        </div>
        <div className="trail-map-box">
          <TrailMap map={map} trails={trails} active={t.number} title={`Harta schematică a traseului ${t.number}, de la ${t.from} la ${t.to}`} />
          <p className="note">Hartă schematică, desenată după tracklogul GPS publicat de asociație. Nu o folosi pentru orientare.</p>
        </div>
      </section>
      {near.length > 0 && (
        <Section title={t.area.startsWith('Din') ? 'Alte trasee din interiorul parcului' : `Alte trasee din ${t.area.replace('Satul ', '')}`} tone="mint">
          <ul className="cards">
            {near.map((o) => (
              <TrailCard key={o.number} trail={o} />
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const t = await find((await params).nr)
  if (!t) return {}
  return pageMetadata({
    title: `Traseul ${t.number}: ${t.from} – ${t.to}`,
    description: `Traseu marcat cu ${waymarkName(t.waymark)} în Parcul Național Buila-Vânturarița: ${km(t.lengthKm)}, ${t.summer} vara, dificultate: ${t.difficulty}. Adăposturi, apă și restricții de iarnă.`,
    path: `/trasee/${t.number}`,
  })
}
