import { DOCS } from '@content/documents'
import { SCREWS } from '@content/screws'
import { words } from '@content/site'
import { Ask, DocList, Img } from '@/components/Bits'
import { Blocks } from '@/components/Blocks'
import { product } from '@/site/content'
import { DOORS, link, WINDOWS } from '@/site/menu'
import { href, READ, type Lang, type PageKey } from '@/site/routes'

/** The way back, and for window and door hardware the pages of the same group (tabs on the official website). */
function Head({ lang, page }: { lang: Lang; page: PageKey }) {
  const w = words(lang)
  const group = WINDOWS.includes(page) ? { label: w.windows, pages: WINDOWS } : DOORS.includes(page) ? { label: w.doors, pages: DOORS } : null
  return (
    <>
      <nav className="crumbs" aria-label={w.path}>
        <a href={href('products', lang)}>{w.products}</a>
        {group && <span>{group.label}</span>}
      </nav>
      {group && (
        <ul className="tabs">
          {group.pages.map((k) => {
            const l = link(k, lang)
            return <li key={k}><a href={l.href} aria-current={k === page ? 'page' : undefined}>{l.label}</a></li>
          })}
        </ul>
      )}
    </>
  )
}

const Screws = ({ lang }: { lang: Lang }) => {
  const w = words(lang)
  const num = (s: string) => (lang === 'en' ? s.replaceAll(',', '.') : s)
  return SCREWS.map((s) => (
    <section key={s.id} id={s.id} className="block spec-row screws">
      <div>
        <h2>{s.name[lang]}</h2>
        <p>{s.use[lang]}</p>
        <Img name={s.img} lang={lang} />
        <p className="note">{w.drive}: {s.drive}. {w.finish}: {s.finish[lang]}.</p>
      </div>
      <table>
        <thead><tr><th scope="col">{w.size}</th><th scope="col">{w.pack}</th></tr></thead>
        <tbody>{s.sizes.map(([size, n]) => <tr key={size}><td>{num(size)}</td><td>{n} {w.pcs}</td></tr>)}</tbody>
      </table>
    </section>
  ))
}

export function Product({ lang, page }: { lang: Lang; page: PageKey }) {
  const p = product(page, lang)
  const docs = DOCS[page]
  const w = words(lang)
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Head lang={lang} page={page} />
          <div className={p.img ? 'head-row' : undefined}>
            <div><h1>{p.title}</h1><p className="lead">{p.lead}</p></div>
            {p.img && <Img name={p.img} lang={lang} eager />}
          </div>
        </div>
      </div>
      <div className="wrap body">
        <Blocks blocks={p.blocks} lang={lang} />
        {page === 'screws' && <Screws lang={lang} />}
        {docs && (
          <section className="block" id="pdf">
            <h2>{w.docs}</h2>
            <DocList docs={docs} lang={lang} />
            <p className="note">{w.docsNote}</p>
          </section>
        )}
      </div>
      <Ask lang={lang} about={p.title} source={READ[lang]} />
    </>
  )
}
