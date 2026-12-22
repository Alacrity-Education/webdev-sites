import { Cover, PageHead } from '@/site/components/ui'
import { publications } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/editura/periodice', 'Revista Brâul', 'Toate cele 18 numere ale revistei de cultură tradițională Brâul, din 2016 până în 2024.')

export default async function Shelf() {
  const items = (await publications()).periodice
  return (
    <>
      <PageHead lead="Revista de cultură tradițională a Centrului: 18 numere, din 2016 până în 2024. Se citește gratuit, online." title="Revista Brâul" />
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
