import { Cover, PageHead } from '@/site/components/ui'
import { publications } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/editura/carti-si-albume', 'Cărți și albume', 'Cărți și albume apărute la Editura „Tradiții Clujene”: etnografie, folclor, biserici de lemn, meșteșuguri și fotografie.')

export default async function Shelf() {
  const items = (await publications()).carti
  return (
    <>
      <PageHead lead="Etnografie, folclor, biserici de lemn, meșteșuguri și fotografie. Titlurile se deschid pe site-⁠ul oficial." title="Cărți și albume" />
      <div className="wrap band">
        <ul className="covers">
          {items.map((x) => (
            <Cover item={x} key={x.href} level={2} />
          ))}
        </ul>
      </div>
    </>
  )
}
