import { Cover, PageHead } from '@/site/components/ui'
import { publications } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/editura/video', 'Biblioteca video', 'Filme din arhiva Centrului „Tradiții Clujene”: obiceiuri, satul tradițional, concerte și expoziții.')

export default async function Shelf() {
  const items = (await publications()).video
  return (
    <>
      <PageHead lead="Filme din arhiva Centrului: obiceiuri, satul tradițional, concerte și expoziții." title="Biblioteca video" />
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
