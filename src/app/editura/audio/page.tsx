import { Cover, PageHead } from '@/site/components/ui'
import { publications } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/editura/audio', 'Biblioteca audio', 'Albume audio apărute la Editura „Tradiții Clujene”: ceterași, colinde și interpreți din județul Cluj.')

export default async function Shelf() {
  const items = (await publications()).audio
  return (
    <>
      <PageHead lead="Ceterași, colinde și interpreți din județul Cluj. Albumele se deschid pe site-⁠ul oficial." title="Biblioteca audio" />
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
