import { PageHead } from '@/site/components/ui'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/404', 'Pagina nu există', 'Adresa căutată nu există pe acest site.')

export default function NotFound() {
  return (
    <PageHead lead="Adresa căutată nu există sau a fost mutată." title="Pagina nu există">
      <p className="actions">
        <a className="btn" href="/">
          Mergi la prima pagină
        </a>
        <a className="btn btn-line" href="/agenda-culturala">
          Vezi agenda culturală
        </a>
      </p>
    </PageHead>
  )
}
