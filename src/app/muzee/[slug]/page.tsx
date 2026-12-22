import { Gallery } from '@/components/Gallery'
import { Card, Ext, mapsUrl, Missing, Photo, tel } from '@/components/Parts'
import { getLocations, getProgram, GROUPS } from '@/site/data'
import { meta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = async () => (await getLocations()).map((l) => ({ slug: l.slug }))
const find = async (props: Props) => {
  const { slug } = await props.params
  const all = await getLocations()
  return { all, l: all.find((x) => x.slug === slug)! }
}
export const generateMetadata = async (props: Props) => {
  const { l } = await find(props)
  return meta(l.name, `${l.lead} Program, bilete, adresă și fotografii.`, l.image?.url)
}

export default async function Museum(props: Props) {
  const { all, l } = await find(props)
  const program = await getProgram()
  const fee = program.fees.find((f) => f.key === l.fees)
  return (
    <>
      <div className="page-head museum-head" data-photo={!!l.image}>
        <div className="wrap">
          <div>
            <p className="kicker"><a href="/muzee">Muzee</a> / {l.group === 'ramnicu' ? GROUPS.ramnicu : l.place}</p>
            <h1>{l.name}</h1>
            <p className="lead">{l.lead}</p>
          </div>
          {l.image && (
            <figure data-tall={l.image.height > l.image.width || undefined}>
              <Photo img={l.image} eager />
              <figcaption>{l.image.alt}</figcaption>
            </figure>
          )}
        </div>
      </div>

      <div className="wrap">
        <dl className="facts">
          <div>
            <dt>Program</dt>
            {fee ? (
              <>
                <dd>Vara {program.summer.join('–')}</dd>
                <dd>Iarna {program.winter.join('–')}</dd>
                <dd>Luni închis</dd>
              </>
            ) : (
              <dd className="todo">De completat de muzeu</dd>
            )}
          </div>
          <div>
            <dt>Bilete</dt>
            {fee ? (
              <>
                <dd>Adulți {fee.adult} lei</dd>
                <dd>Pensionari {fee.senior} lei</dd>
                <dd><a href="/program-tarife#tarife">Toate tarifele</a></dd>
              </>
            ) : (
              <dd className="todo">De completat de muzeu</dd>
            )}
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>{l.address}</dd>
            <dd><Ext href={mapsUrl(l)}>Deschide în Google Maps</Ext></dd>
          </div>
          <div>
            <dt>Telefon</dt>
            <dd><a href={tel(l.phone)}>{l.phone}</a></dd>
            {l.phoneNote && <dd className="note">{l.phoneNote}</dd>}
          </div>
        </dl>
      </div>

      <div className="wrap article">
        {l.missing && (
          <Missing>
            <p>Pe site-ul oficial nu sunt publicate:</p>
            <ul>{l.missing.map((m) => <li key={m}>{m}</li>)}</ul>
          </Missing>
        )}
        {l.sections.map((s) => (
          <section key={s.title} data-photo={!!s.image || undefined}>
            <div>
              <h2>{s.title}</h2>
              {s.body.map((p) => <p key={p}>{p}</p>)}
              {s.items && (
                <dl className="items">
                  {s.items.map((i) => <div key={i.title}><dt>{i.title}</dt><dd>{i.text}</dd></div>)}
                </dl>
              )}
            </div>
            {s.image && (
              <figure>
                <Photo img={s.image} />
                <figcaption>{s.image.alt}</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>

      {l.gallery.length > 0 && (
        <section className="wrap section" id="galerie">
          <h2>Galerie foto</h2>
          {l.galleryNote && <p>{l.galleryNote}</p>}
          <Gallery images={l.gallery} />
        </section>
      )}

      <section className="section band">
        <div className="wrap">
          <h2>Alte muzee</h2>
          <div className="cards cards-3">{l.near.map((s) => <Card key={s} l={all.find((x) => x.slug === s)!} />)}</div>
          <p className="note"><Ext href={l.source}>Pagina oficială a muzeului</Ext></p>
        </div>
      </section>
    </>
  )
}
