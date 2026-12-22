import { Docs } from '@/site/components/Docs'
import { PageHead } from '@/site/components/ui'
import { DOCS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/informatii-publice',
  'Informații publice',
  'Regulamente, tarife, bugete și salarii de bază ale Centrului Cultural și de Agrement „Chira Chiralina” Brăila.',
)

export default function PublicInfo() {
  return (
    <>
      <PageHead lead="Documentele PDF se deschid de pe site-ul oficial." title="Informații publice" />
      <div className="wrap band docs">
        <Docs groups={DOCS} />
        <p className="more">
          <a href="/anunturi">Vezi și anunțurile: cereri de ofertă, consultări, angajări</a>
        </p>
      </div>
    </>
  )
}
