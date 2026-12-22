import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { projects } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/proiecte',
  'Proiecte',
  'Proiectele Fundației „Speranța” din Târgu Neamț: biodiversitate, reintegrarea românilor întorși acasă, economie socială, cultură.',
)

export default async function Page() {
  const items = await projects()
  return (
    <>
      <PageHead
        lead="Din 1995 am derulat peste 30 de proiecte. Mai jos sunt cele despre care fundația a publicat informații."
        title="Proiecte"
      />
      <div className="wrap band">
        {items.map((p) => (
          <article className="project" id={p.slug} key={p.slug}>
            <div className="project-head">
              <h2>{p.title}</h2>
              <Facts
                rows={[
                  ['Perioada', p.period],
                  ...(p.money ? ([['Buget', p.money]] as [string, string][]) : []),
                  ['Finanțare', p.funder],
                ]}
              />
            </div>
            <div className="prose">
              {p.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {p.points && (
                <ul className="ticks one">
                  {p.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {p.after && <p>{p.after}</p>}
              {p.todo && (
                <p>
                  <Todo>{p.todo}</Todo>
                </p>
              )}
              {p.link && (
                <p>
                  <Ext href={p.link.href}>{p.link.label}</Ext>
                </p>
              )}
              {p.photo && <Pic className="shot small" photo={p.photo} sizes="22rem" />}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
