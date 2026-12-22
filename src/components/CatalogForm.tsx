import type { Site } from '@/lib/types'

/** A plain GET form to the library's own catalogue: same address and field name as its search page. */
export const CatalogForm = ({ catalog, id }: { catalog: Site['catalog']; id: string }) => (
  <form className="catalog-form" action={catalog.search} method="get" role="search">
    <label htmlFor={id}>Titlu, autor sau subiect</label>
    <div>
      <input id={id} name="q" type="search" required autoComplete="off" />
      <button type="submit">Caută în catalog</button>
    </div>
    <p className="hint">
      Rezultatele se deschid în catalogul oficial. Poți merge și direct la <a href={catalog.home}>pagina catalogului</a>.
    </p>
  </form>
)
