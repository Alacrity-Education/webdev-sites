import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Facts } from '@/blocks/Facts/Component'
import { Paragraphs } from '@/components/Md'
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
      <section className="wrap trail-head">
        <p className="crumb">
          <Link href="/trasee">Trasee marcate</Link>
        </p>
        <h1>
          <Waymark mark={t.waymark} />
          <span>
            {t.from} – {t.to}
          </span>
        </h1>
        <p className="lead">
          Traseul {t.number}, marcat cu {waymarkName(t.waymark)}. {t.via.length > 0 && <>Trece prin {t.via.join(', ')}.</>}
        </p>
      </section>
      <section className="wrap trail-body">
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
          <p className="actions">
            <a href={t.source} className="arrow">
              Descriere pas cu pas și track GPS
            </a>
          </p>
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
        <section className="band tone-mint">
          <div className="wrap">
            <h2>{t.area.startsWith('Din') ? 'Alte trasee din interiorul parcului' : `Alte trasee din ${t.area.replace('Satul ', '')}`}</h2>
            <ul className="plates plates-row">
              {near.map((o) => (
                <li key={o.number}>
                  <Link href={`/trasee/${o.number}`} className="plate">
                    <Waymark mark={o.waymark} />
                    <strong>{o.to}</strong>
                    <span className="plate-from">din {o.from}</span>
                    <span className="plate-time">{o.summer}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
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
