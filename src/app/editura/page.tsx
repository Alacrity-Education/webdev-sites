import { Cover, PageHead } from '@/site/components/ui'
import { publications } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/editura',
  'Editura „Tradiții Clujene”',
  'Cărți și albume de etnografie, revista Brâul, albume audio și filme din județul Cluj.',
)

export default async function Press() {
  const p = await publications()
  const shelves = [
    ['Cărți și albume', '/editura/carti-si-albume', 'cărți și albume', p.carti],
    ['Periodice', '/editura/periodice', 'numere ale revistei Brâul', p.periodice],
    ['Audio', '/editura/audio', 'albume audio', p.audio],
    ['Video', '/editura/video', 'filme', p.video],
  ] as const
  return (
    <>
      <PageHead lead="Cărți de specialitate, albume foto, periodice, albume muzicale și filme." title="Editura „Tradiții Clujene”" />
      {shelves.map(([title, href, what, items], i) => (
        <section className={i % 2 ? 'tint band' : 'band'} key={href}>
          <div className="wrap">
            <h2>{title}</h2>
            <ul className="covers four">
              {items.slice(0, 4).map((x) => (
                <Cover item={x} key={x.href} />
              ))}
            </ul>
            <p className="more">
              <a href={href}>
                Toate cele {items.length} {items.length >= 20 ? 'de ' : ''}
                {what}
              </a>
            </p>
          </div>
        </section>
      ))}
    </>
  )
}
