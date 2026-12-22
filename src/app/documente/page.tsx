import { Ext, PageHead } from '@/site/components/ui'
import { DOCS, OFFICIAL } from '@/site/facts'
import { formatDate } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/documente',
  'Anunțuri și Arhiva de Documente',
  'Documentele publicate de Centrul Cultural Sighetu Marmației: taxe școlare, calendar, bilanț, stat de funcții, concursuri și angajări.',
)

export default function Documents() {
  return (
    <>
      <PageHead
        lead="Documentele publicate de Centrul Cultural, grupate pe teme. Fiecare se deschide pe site-ul oficial."
        title="Anunțuri și Arhiva de Documente"
      />
      <div className="wrap band docs">
        {DOCS.map((g) => (
          <section id={g.id} key={g.id}>
            <h2>{g.title}</h2>
            <ul className="rows">
              {g.items.map((d) => (
                <li key={d.href}>
                  <Ext href={d.href}>{d.title}</Ext>
                  <span>{formatDate(d.date)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="more">
          <Ext href={`${OFFICIAL}/documente`}>Arhiva completă, cu etapele fiecărui concurs</Ext>
        </p>
      </div>
    </>
  )
}
