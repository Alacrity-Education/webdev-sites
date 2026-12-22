import { PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { EMAIL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/clubul-de-lectura',
  'Clubul de lectură „Coperți”',
  'Clubul de lectură „Coperți” din Brăila: schimb de cărți, recenzii, lectură în aer liber și dezbateri pentru tineri.',
)

const ACTIVITIES = [
  ['Schimb de cărți', 'bilunar'],
  ['Concurs de recenzii literare', 'o dată la 2 luni'],
  ['Sesiuni de lectură în aer liber', null],
  ['Competiții de creație literară', 'pentru copii și tineri, în școli'],
  ['Concursuri de interpretare și expresivitate artistică', 'pentru tineri'],
  ['Competiții de debate', 'pentru tineri, pe teme și idei din literatură'],
] as const

export default async function Club() {
  return (
    <>
      <PageHead
        lead="Un spațiu de lectură amenajat pentru tinerii brăileni, la Centrul Cultural."
        title="Clubul de lectură „Coperți”"
      />
      <section className="band">
        <div className="wrap split top">
          <div>
            <h2>Ce își propune clubul</h2>
            <ul className="rows">
              {ACTIVITIES.map(([a, note]) => (
                <li key={a}>
                  <strong>{a}</strong>
                  {note && <span className="note">{note}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="prose">
            <Pic className="shot" eager photo={await photo(6)} sizes="(min-width: 900px) 560px, 92vw" />
            <p>
              Clubul a luat naștere prin programul de granturi „Books4Youth”. Vrea să încurajeze lectura și spiritul
              creativ și să apropie tinerii de memoria literară românească.
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split top">
          <div>
            <h2>Vino la club</h2>
            <p>Pentru întâlniri și înscriere, întreabă la Centrul Cultural.</p>
            <p className="actions">
              <a className="btn" href={PHONE.href}>
                Sună la {PHONE.label}
              </a>
              <a className="btn btn-line" href={`mailto:${EMAIL}`}>
                Scrie un e-⁠mail
              </a>
            </p>
          </div>
          <dl className="facts">
            <dt>Întâlniri</dt>
            <dd>
              <Todo>zilele și orele întâlnirilor</Todo>
            </dd>
            <dt>Înscriere</dt>
            <dd>
              <Todo>cine se poate înscrie și cum</Todo>
            </dd>
          </dl>
        </div>
      </section>
    </>
  )
}
