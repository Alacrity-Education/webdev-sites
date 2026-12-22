import { Docs, Ext, PageHead } from '@/site/components/ui'
import { CHECKED, JOBS, OFFICIAL } from '@/site/facts'
import { formatDate } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/anunturi',
  'Anunțuri',
  'Concursuri de angajare și alte anunțuri ale Centrului „Tradiții Clujene”, grupate pe posturi.',
)

export default function News() {
  return (
    <>
      <PageHead lead="Concursurile de angajare din 2026, grupate pe posturi. Pasul cel mai nou este primul." title="Anunțuri" />
      <div className="wrap band">
        <p className="notice">
          Verificat pe {formatDate(CHECKED)}. Cinci concursuri au rezultatul final publicat; pentru examenul de promovare nu
          am găsit încă unul. Pentru noutăți, vezi <Ext href={`${OFFICIAL}/despre-noi/anunturi/`}>anunțurile de pe site-⁠ul oficial</Ext>.
        </p>
        <div className="jobs">
          {JOBS.map((j) => (
            <section key={j.post}>
              <h2>{j.post}</h2>
              <Docs items={j.steps} />
            </section>
          ))}
        </div>
        <h2 className="gap">Alte anunțuri</h2>
        <Docs
          items={[
            { label: 'Plan de achiziții publice 2026', href: `${OFFICIAL}/plan-de-achizitii-publice-2026/`, note: '16 iunie 2026' },
            { label: 'Raport de activitate 2025', href: `${OFFICIAL}/raport-de-activitate-2025/`, note: '24 martie 2026' },
          ]}
        />
      </div>
    </>
  )
}
