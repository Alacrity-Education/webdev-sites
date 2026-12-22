import { Ext, Missing, MonumentCard } from '@/components/Parts'
import { getMonuments, ZONES } from '@/site/data'
import { meta } from '@/site/meta'

export const dynamicParams = false
export const generateStaticParams = async () => (await getMonuments()).map(({ slug }) => ({ slug }))

type Props = { params: Promise<{ slug: string }> }
const load = async ({ params }: Props) => {
  const { slug } = await params
  const all = await getMonuments()
  return { m: all.find((x) => x.slug === slug)!, all }
}

export const generateMetadata = async (props: Props) => {
  const { m } = await load(props)
  const text = [`${m.name}${m.date ? `, ${m.date}` : ''}, zona etnografică ${ZONES[m.zone]}, la Muzeul Satului din Baia Mare.`, m.text[0]].filter(Boolean).join(' ')
  return meta(m.name, text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, '')}…` : text, m.image?.url)
}

export default async function Page(props: Props) {
  const { m, all } = await load(props)
  const zone = all.filter((x) => x.zone === m.zone)
  const at = zone.indexOf(m)
  const next = [1, 2, 3, 4].map((d) => zone[(at + d) % zone.length]!)
  return (
    <>
      <article className="wrap monument" data-tall={(m.image && m.image.height > m.image.width) || undefined}>
        <header>
          <p className="crumb"><a href="/muzeul-satului">Muzeul Satului</a> / <a href={`/muzeul-satului#${m.zone}`}>{ZONES[m.zone]}</a></p>
          <h1>{m.name}</h1>
          {m.date && <p className="lead">{/^\d/.test(m.date) ? m.date : m.date[0]!.toUpperCase() + m.date.slice(1)}</p>}
        </header>
        {m.image ? (
          <figure><img src={m.image.url} alt={m.image.alt} width={m.image.width} height={m.image.height} fetchPriority="high" /></figure>
        ) : (
          <div className="monument-empty"><Missing><p>Fotografia acestui obiectiv.</p></Missing></div>
        )}
        <div className="prose">
          {m.text.map((t) => <p key={t}>{t}</p>)}
          {!m.text.length && <Missing><p>Descrierea acestui obiectiv.</p></Missing>}
          {m.note && <Missing><p>{m.note}</p></Missing>}
          <ul className="links">
            {m.tour && <li><Ext href={m.tour}>Intrați în turul virtual</Ext></li>}
            {m.story && <li><Ext href={m.story}>Citiți povestea pe larg</Ext></li>}
            <li><Ext href={m.source}>Fișa de pe site-ul muzeului</Ext></li>
          </ul>
        </div>
      </article>
      <section className="section wrap">
        <h2>Tot din {ZONES[m.zone]}</h2>
        <div className="cards cards-4">{next.map((x) => <MonumentCard key={x.id} m={x} />)}</div>
      </section>
    </>
  )
}
