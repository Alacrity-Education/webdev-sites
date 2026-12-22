import { Ended } from '@/site/components/Ended'
import { Ext, Facts, PageHead, Pic } from '@/site/components/ui'
import { events } from '@/site/content'
import { DAYS, formatRange, weekday } from '@/site/lib/dates'
import { hour } from '@/site/lib/events'
import { pageMeta } from '@/site/meta'

type Props = { params: Promise<{ slug: string }> }
/** Festival editions are described on the festival's own page. */
const own = async () => (await events()).filter((e) => !e.festival)
const get = async (params: Props['params']) => {
  const { slug } = await params
  return (await own()).find((e) => e.slug === slug)!
}
export const dynamicParams = false
export const generateStaticParams = async () => (await own()).map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => {
  const e = await get(params)
  return pageMeta(
    `/evenimente/${e.slug}`,
    e.title,
    `${formatRange(e.start, e.end)}, ${e.place}. ${e.intro}`,
  )
}

export default async function EventPage({ params }: Props) {
  const e = await get(params)
  const single = e.start === e.end
  const at = e.time ? `, ora\u00a0${hour(e.time)}` : ''
  return (
    <>
      <PageHead lead={e.intro} title={e.title} />
      <div className="wrap band with-side">
        <div className="prose">
          <Ended end={e.end} time={e.last ?? e.time}>
            <p>
              <strong>Evenimentul s-⁠a încheiat.</strong>
            </p>
          </Ended>
          <Facts
            rows={[
              [
                'Când',
                `${single ? `${DAYS[weekday(e.start)]}, ` : ''}${formatRange(e.start, e.end)}${at}`,
              ],
              ['Unde', e.place],
              ...(e.entry ? ([['Intrare', e.entry]] as [string, string][]) : []),
            ]}
          />
          {e.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {e.program && (
            <>
              <h2>Program</h2>
              <dl className="steps">
                {e.program.map(([d, h, what]) => (
                  <div key={d + h}>
                    <dt>ora {hour(h)}</dt>
                    <dd>{what}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {e.gallery.length > 0 && (
            <div className={e.gallery.length > 1 ? 'pics two' : 'pics'}>
              {e.gallery.map((g) => (
                <Pic className="shot" key={g.id} photo={g} sizes="(min-width: 900px) 640px, 92vw" />
              ))}
            </div>
          )}
          <ul className="plain">
            {e.more && (
              <li>
                <a href={e.more[0]}>{e.more[1]}</a>
              </li>
            )}
            {e.docs.map((d) => (
              <li key={d.href}>
                <Ext href={d.href}>{d.label}</Ext>
              </li>
            ))}
            <li>
              <Ext href={e.source}>Articolul de pe site-ul oficial</Ext>
            </li>
            <li>
              <a href="/evenimente">Toate evenimentele</a>
            </li>
          </ul>
        </div>
        <aside>
          <Pic className="poster" eager photo={e.pic} sizes="(min-width: 900px) 380px, 92vw" />
        </aside>
      </div>
    </>
  )
}
