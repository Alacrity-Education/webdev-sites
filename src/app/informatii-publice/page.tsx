import { Docs, Ext, PageHead, Todo } from '@/site/components/ui'
import { documents } from '@/site/content'
import { DECLARATIONS, EMAIL, EXAMS, OFFICIAL, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/informatii-publice',
  'Informații publice',
  'Regulamente, bugete, documente de integritate, declarații de avere și achiziții ale Centrului Cultural Municipal Râmnicu Vâlcea.',
)

const TOC = [
  ['#organizare', 'Organizarea CCM'],
  ['#buget', 'Bugetul CCM'],
  ['#etica', 'Etică și integritate'],
  ['#declaratii', 'Declarații de avere și interese'],
  ['#achizitii', 'Achiziții publice'],
  ['#concursuri', 'Concursuri și examene'],
]

export default async function PublicInfo() {
  const d = await documents()
  return (
    <>
      <PageHead
        lead="Documente de interes public, pe categorii. Fișierele se deschid de pe site-⁠ul Filarmonicii."
        title="Informații publice"
      />
      <div className="wrap band with-toc">
        <nav aria-label="Categorii de documente" className="toc">
          <ul>
            {TOC.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
            <li>
              <a href="/echipa-ccm">Echipa CCM</a>
            </li>
          </ul>
        </nav>
        <div className="docs">
          <section id="organizare">
            <h2>Organizarea CCM</h2>
            <Docs items={d.organizare} />
            <details>
              <summary>Documente mai vechi, 2021–2026 ({d.organizareArhiva.length})</summary>
              <Docs items={d.organizareArhiva} />
            </details>
          </section>
          <section id="buget">
            <h2>Bugetul CCM</h2>
            <Docs items={d.buget} />
            <p>
              <Todo>bugetele pentru 2024, 2025 și 2026</Todo>
            </p>
          </section>
          <section id="etica">
            <h2>Etică și integritate</h2>
            <Docs items={d.etica} />
          </section>
          <section id="declaratii">
            <h2>Declarații de avere și interese</h2>
            <p>
              Declarațiile sunt grupate pe ani și persoane, pentru 2018–2023, 2025 și 2026, pe{' '}
              <Ext href={DECLARATIONS}>pagina oficială</Ext>.
            </p>
          </section>
          <section id="achizitii">
            <h2>Achiziții publice</h2>
            <Docs items={d.achizitii} />
            <p>
              <Todo>programele anuale de achiziții din 2023 până în 2026</Todo>
            </p>
          </section>
          <section id="concursuri">
            <h2>Concursuri și examene</h2>
            <p>
              Anunțurile și rezultatele sunt pe <Ext href={EXAMS}>site-⁠ul Filarmonicii</Ext>.
            </p>
          </section>
          <section>
            <h2>Nu găsești un document?</h2>
            <p>
              Scrie la <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau sună la{' '}
              <a href={PHONE.href}>{PHONE.label}</a>. Lista oficială este pe{' '}
              <Ext href={`${OFFICIAL}/informatii-publice/`}>centrulculturalvalcea.ro</Ext>.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
