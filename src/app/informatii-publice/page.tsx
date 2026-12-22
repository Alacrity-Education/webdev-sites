import { Ext, PageHead } from '@/site/components/ui'
import { BALANCES, BUDGETS, DOCS, LAWS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/informatii-publice',
  'Informații publice',
  'Documentele de organizare, bugetele, bilanțurile, declarațiile și legislația Centrului Cultural „Drăgan Muntean” Deva.',
)

const Docs = ({ items }: { items: readonly (readonly [string, string, string?])[] }) => (
  <ul className="rows two">
    {items.map(([label, href, note]) => (
      <li key={label}>
        <Ext href={href}>{label}</Ext>
        {note && <span>{note}</span>}
      </li>
    ))}
  </ul>
)

export default function PublicInfo() {
  return (
    <>
      <PageHead lead="Documentele se deschid de pe site-ul oficial al instituției." title="Informații publice" />
      <div className="wrap band docs">
        <section id="organizare">
          <h2>Organizare</h2>
          <Docs
            items={[
              ['Regulamentul de Organizare și Funcționare', DOCS.rof, '2023'],
              ['Regulamentul Intern', DOCS.ri, '2019'],
              ['Organigrama', DOCS.organigrama, 'încărcată în aprilie 2024'],
              ['Statul de Funcții', DOCS.functii, 'septembrie 2026'],
              ['Situația drepturilor salariale', DOCS.salarii, '30 martie 2026'],
              ['Codul de Conduită', DOCS.conduita, 'încărcat în martie 2019'],
            ]}
          />
        </section>
        <section id="buget">
          <h2>Buget din toate sursele de venituri</h2>
          <Docs items={BUDGETS} />
        </section>
        <section id="bilanturi">
          <h2>Bilanțuri contabile</h2>
          <Docs items={BALANCES} />
        </section>
        <section id="declaratii">
          <h2>Declarații și integritate</h2>
          <Docs
            items={[
              ['Declarații de avere și de interese', DOCS.declaratii, 'lista pe ani'],
              ['SNA', DOCS.sna, 'declarația privind Strategia Națională Anticorupție'],
              ['Informare privind prelucrarea datelor personale', DOCS.gdpr],
            ]}
          />
        </section>
        <section id="legislatie">
          <h2>Legislație</h2>
          <p>Actele se aplică împreună cu modificările și completările ulterioare.</p>
          <ul className="rows">
            {LAWS.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
