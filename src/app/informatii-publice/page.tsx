import { Docs } from '@/site/components/Docs'
import { Ext, PageHead } from '@/site/components/ui'
import { DOCS } from '@/site/docs'
import { EMAIL, OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/informatii-publice',
  'Informații publice',
  'Regulamente, rapoarte, liste de funcții, buget, bilanț, achiziții și formulare ale Centrului Județean de Cultură Dâmbovița.',
)

export default function PublicInfo() {
  return (
    <>
      <PageHead lead="Documentele se deschid de pe site-⁠ul oficial." title="Informații publice" />
      <div className="wrap band docs">
        <section>
          <h2>Cum ceri o informație de interes public</h2>
          <p>
            Completează <a href="#formulare-tip">formularul tip</a> și trimite-⁠l la{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, în baza Legii 544/2001. Persoana responsabilă cu difuzarea informațiilor
            publice este Cristina Dragomir.
          </p>
        </section>
        <nav aria-label="Pe această pagină">
          <h2>Pe această pagină</h2>
          <ul className="jump">
            {DOCS.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
            <li>
              <a href="/finantari-nerambursabile">Finanțări nerambursabile</a>
            </li>
            <li>
              <a href="/avertizori-in-interes-public">Avertizori în interes public</a>
            </li>
            <li>
              <Ext href={`${OFFICIAL}/declaratii-de-avere-si-interese`}>Declarații de avere și interese</Ext>
            </li>
          </ul>
        </nav>
        <Docs groups={DOCS} />
      </div>
    </>
  )
}
