import { Ended } from '@/site/components/Ended'
import { Ext, Eyes, PageHead, Pic } from '@/site/components/ui'
import { events } from '@/site/content'
import { DAYS, formatRange, weekday } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
const get = async (params: Props['params']) => {
  const { slug } = await params
  return (await events()).find((e) => e.slug === slug)!
}
export const dynamicParams = false
export const generateStaticParams = async () => (await events()).map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => {
  const e = await get(params)
  return pageMeta(`/evenimente/${e.slug}`, e.title, `${formatRange(e.start, e.end)}, ${e.place}. ${e.intro}`)
}

export default async function EventPage({ params }: Props) {
  const e = await get(params)
  const single = e.start === e.end
  return (
    <>
      <PageHead lead={e.intro} title={e.title} />
      <div className="wrap band with-side">
        <div className="prose">
          <Ended end={e.end} time={e.time} />
          <dl className="facts">
            <dt>Când</dt>
            <dd>
              {single && <>{DAYS[weekday(e.start)]}, </>}
              {formatRange(e.start, e.end)}
              {single && e.time && <>, ora{'\u00a0'}{e.time}</>}
            </dd>
            <dt>Unde</dt>
            <dd>{e.place}</dd>
            {e.entry && (
              <>
                <dt>Intrare</dt>
                <dd>{e.entry}</dd>
              </>
            )}
          </dl>
          {e.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {e.program && (
            <>
              <h2>Program</h2>
              <dl className="steps">
                {e.program.map(([d, h, t]) => (
                  <div key={d + h}>
                    <dt>
                      {d}, ora{'\u00a0'}{h}
                    </dt>
                    <dd>{t}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          <p>
            <Ext href={e.source}>Anunțul oficial</Ext>
          </p>
          <p className="more">
            <a href="/evenimente">Toate evenimentele</a>
          </p>
        </div>
        <aside>
          {e.poster ? (
            <Pic className="poster" eager photo={e.poster} sizes="(min-width: 900px) 340px, 92vw" />
          ) : (
            <Eyes className="big-eyes" />
          )}
        </aside>
      </div>
    </>
  )
}
