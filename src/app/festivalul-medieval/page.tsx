import { PageHead, Photo } from '@/components/Parts'
import { getPosts } from '@/site/data'
import { formatDate, formatRange } from '@/site/dates'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('festivalul-medieval')

export default async function Festival() {
  const p = (await getPosts()).find((x) => x.slug === 'festivalul-medieval')!
  return (
    <>
      <PageHead kicker="Noutăți" title={p.title} lead={p.lead} />
      <div className="wrap section stack">
        <div className="split split-top">
          <div className="prose">
            <p className="when">{formatRange(p.start, p.end)}, eveniment încheiat</p>
            {p.body.map((t) => <p key={t}>{t}</p>)}
          </div>
          <figure>
            <Photo img={p.image} eager />
          </figure>
        </div>
        <section>
          <h2>Programul ediției din 2024</h2>
          <div className="two">
            {p.days.map((d) => (
              <table key={d.title} className="agenda">
                <caption>{d.title}</caption>
                <tbody>{d.rows.map((r) => <tr key={r.time}><th scope="row">{r.time}</th><td>{r.text}</td></tr>)}</tbody>
              </table>
            ))}
          </div>
          <p className="intro">{p.note}</p>
          <p className="note">Publicat de muzeu la {formatDate(p.date)}. <a href="/noutati">Toate noutățile</a></p>
        </section>
      </div>
    </>
  )
}
