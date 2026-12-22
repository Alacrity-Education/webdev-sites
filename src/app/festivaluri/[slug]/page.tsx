import { Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { EMAIL, PHONE } from '@/site/facts'
import { FESTIVALS } from '@/site/festivals'
import { formatRange } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
const get = async (params: Props['params']) => {
  const { slug } = await params
  return FESTIVALS.find((f) => f.slug === slug)!
}
export const dynamicParams = false
export const generateStaticParams = () => FESTIVALS.map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => {
  const f = await get(params)
  return pageMeta(`/festivaluri/${f.slug}`, `${f.name} 2026`, `${f.full}, ${f.edition}, ${formatRange(f.start, f.end)}. ${f.lead}`)
}

export default async function FestivalPage({ params }: Props) {
  const f = await get(params)
  const poster = f.poster ? await photo(f.poster) : null
  return (
    <>
      <PageHead lead={f.lead} title={`${f.name} 2026`}>
        <p>
          {f.full}, {f.edition}, {formatRange(f.start, f.end)}
        </p>
      </PageHead>
      <div className="wrap band with-side">
        <div className="prose">
          <div className="notice">
            <p>
              <strong>Înscrierile pentru ediția 2026 s-⁠au încheiat.</strong> <Todo>datele ediției 2027</Todo>
            </p>
          </div>
          <h2>Cine poate participa</h2>
          <p>{f.who}.</p>
          {f.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {f.lists.length > 0 && (
            <div className="cols">
              {f.lists.map((l) => (
                <div key={l.title}>
                  <h3>{l.title}</h3>
                  <ul className="plain">
                    {l.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          <h2>Calendarul ediției 2026</h2>
          <dl className="steps">
            {f.steps.map(([d, t]) => (
              <div key={d}>
                <dt>{d}</dt>
                <dd>{t}</dd>
              </div>
            ))}
          </dl>
          {f.prizes.map((p) => (
            <div key={p.title}>
              <h2>{p.title}</h2>
              <dl className="rates">
                {p.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <p>{f.fee}</p>
        </div>
        <aside>
          {poster && <Pic className="poster" photo={poster} sizes="(min-width: 900px) 340px, 92vw" />}
          <h2>Documente</h2>
          <ul className="plain">
            {f.docs.map(([label, href]) => (
              <li key={href}>
                <Ext href={href}>{label}</Ext>
              </li>
            ))}
            <li>
              <Ext href={f.source}>Pagina oficială a ediției</Ext>
            </li>
          </ul>
          <h2>Întrebări</h2>
          <ul className="plain">
            <li>
              <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              <a className="break" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </>
  )
}
