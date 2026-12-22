import { Ext, PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { DOCS, EMAIL, FAX, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/conducere',
  'Conducere și compartimente',
  'Managerul și compartimentele Centrului Cultural „Drăgan Muntean” Deva.',
)

const UNITS = [
  'Compartiment Financiar-Contabil și Resurse Umane',
  'Compartiment Juridic, Derulare Contracte și Achiziții',
  'Compartimentul Proiecte și Programe Culturale',
  'Compartiment Administrativ',
  'Compartimentul Centrul Național de Informare și Promovare Turistică',
]

export default async function Management() {
  const p = await photo(4)
  return (
    <>
      <PageHead title="Conducere" />
      <section className="band">
        <div className="wrap person">
          <Pic eager photo={p} sizes="(min-width: 700px) 320px, 80vw" />
          <div>
            <h2>Cristian Sebastian Fodor</h2>
            <p className="role">Manager</p>
            <dl className="facts">
              <dt>Telefon</dt>
              <dd>
                <a href={PHONE.href}>{PHONE.label}</a>
              </dd>
              <dt>E-mail</dt>
              <dd>
                <a className="break" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </dd>
            </dl>
            <p>
              <Ext href={DOCS.declaratii}>Declarații de avere și de interese</Ext>
            </p>
          </div>
        </div>
      </section>
      <section className="band tint" id="compartimente">
        <div className="wrap">
          <h2>Secții / Compartimente</h2>
          <ul className="rows">
            {UNITS.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p>
            Telefon: <a href={PHONE.href}>{PHONE.label}</a>. Fax: {FAX}.
          </p>
          <p>
            <Ext href={DOCS.organigrama}>Organigrama</Ext>
          </p>
        </div>
      </section>
    </>
  )
}
