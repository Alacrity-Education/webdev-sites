import { Docs, Ext, PageHead } from '@/site/components/ui'
import { FINANCE, OFFICIAL, PURCHASES, REGULATIONS, USEFUL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/informatii-publice',
  'Informații publice',
  'Regulamente, situații financiare, achiziții publice și declarații de avere ale Centrului „Tradiții Clujene”.',
)

export default function PublicInfo() {
  return (
    <>
      <PageHead lead="Regulamente, bugete, achiziții și declarații. Documentele se deschid pe site-⁠ul oficial." title="Informații publice" />
      <div className="wrap band groups">
        <section id="regulamente">
          <h2>Legislație și regulamente</h2>
          <div>
            <Docs items={REGULATIONS} />
            <p className="more">
              <Ext href={`${OFFICIAL}/despre-noi/legislatie-si-regulamente/`}>Toate documentele</Ext>
            </p>
          </div>
        </section>
        <section id="situatii-financiare">
          <h2>Situații financiare</h2>
          <div>
            <Docs items={FINANCE} />
            <p className="more">
              <Ext href={`${OFFICIAL}/despre-noi/situatii-financiare/`}>Toate situațiile financiare</Ext>
            </p>
          </div>
        </section>
        <section id="achizitii">
          <h2>Achiziții publice</h2>
          <div>
            <Docs items={PURCHASES} />
            <p className="more">
              <Ext href={`${OFFICIAL}/despre-noi/achizitii-publice/`}>Toate achizițiile</Ext>
            </p>
          </div>
        </section>
        <section id="declaratii">
          <h2>Declarații de avere și interese</h2>
          <div>
            <p>Declarațiile sunt publicate pe site-⁠ul oficial, câte o pagină pentru fiecare persoană.</p>
            <p className="more">
              <Ext href={`${OFFICIAL}/despre-noi/declaratii-de-avere-si-interese/`}>Vezi declarațiile</Ext>
            </p>
          </div>
        </section>
        <section id="raport">
          <h2>Raport de activitate</h2>
          <Docs items={[{ label: 'Raport de activitate 2025', href: `${OFFICIAL}/raport-de-activitate-2025/`, note: '24 martie 2026' }]} />
        </section>
        <section id="legaturi-utile">
          <h2>Legături utile</h2>
          <Docs items={USEFUL} />
        </section>
      </div>
    </>
  )
}
