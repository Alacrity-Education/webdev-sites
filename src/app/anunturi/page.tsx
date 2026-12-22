import { Docs } from '@/site/components/Docs'
import { Ext, PageHead } from '@/site/components/ui'
import { CHECKED, NOTICES, OFFICIAL } from '@/site/facts'
import { formatDate } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/anunturi',
  'Anunțuri',
  'Cereri de ofertă, consultări publice și concursuri de angajare la Centrul Cultural „Chira Chiralina” Brăila.',
)

export default function Notices() {
  return (
    <>
      <PageHead
        lead={`Cele mai noi anunțuri publicate până la ${formatDate(CHECKED)}. Termenele sunt în fiecare document.`}
        title="Anunțuri"
      />
      <div className="wrap band docs">
        <Docs groups={NOTICES} />
        <section id="toate">
          <h2>Toate anunțurile</h2>
          <ul className="rows">
            <li>
              <Ext href={`${OFFICIAL}/anunturi/`}>Lista completă, cu bibliografii, calendare și rezultate</Ext>
            </li>
            <li>
              <Ext href={`${OFFICIAL}/noutati/`}>Concursuri de angajare 2024–2025</Ext>
            </li>
            <li>
              <Ext href={`${OFFICIAL}/informatii-de-interes-public/`}>Noutăți publicate în 2024</Ext>
            </li>
          </ul>
        </section>
      </div>
    </>
  )
}
