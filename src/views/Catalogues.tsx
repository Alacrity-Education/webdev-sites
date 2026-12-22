import { DOCS } from '@content/documents'
import { words } from '@content/site'
import { Ask, DocList } from '@/components/Bits'
import { product } from '@/site/content'
import { href, type Lang, type PageKey } from '@/site/routes'

export function Catalogues({ lang }: { lang: Lang }) {
  const w = words(lang)
  const groups = Object.keys(DOCS) as PageKey[]
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>{w.catTitle}</h1><p className="lead">{w.catLead}</p></div></div>
      <div className="wrap body">
        {groups.map((k) => (
          <section key={k} className="block">
            <h2><a href={href(k, lang)}>{product(k, lang).name}</a></h2>
            <DocList docs={DOCS[k]!} lang={lang} />
          </section>
        ))}
      </div>
      <Ask lang={lang} />
    </>
  )
}
