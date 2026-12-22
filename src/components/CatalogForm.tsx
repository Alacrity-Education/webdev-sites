import type { Site } from '@/lib/types'
import { SmartLink } from './Text'

/** A plain GET form to the library's own catalogue: same address and field name as its search page. */
export const CatalogForm = ({ catalog, id }: { catalog: Site['catalog']; id: string }) => (
  <form className="catalog-form" action={catalog.search} method="get" role="search">
    <label htmlFor={id}>Titlu, autor sau subiect</label>
    <div>
      <input id={id} name="q" type="search" required autoComplete="off" />
      <button type="submit" className="button">Caută în catalog</button>
    </div>
    <p className="hint">
      Rezultatele se deschid în <SmartLink href={catalog.home}>catalogul oficial</SmartLink>.
    </p>
  </form>
)
