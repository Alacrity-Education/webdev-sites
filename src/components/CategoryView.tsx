import { categories, categoryPath, company, pagePath, say } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Category, Product, Table } from '@/lib/types'
import { Ask } from './Desks'
import { Photo } from './Photo'
import { joined } from './Text'

/** One model per row, so that on a phone each model becomes a short list of its own. */
const Specs = ({ table, lang }: { table: Table; lang: Lang }) => (
  <details className="specs">
    <summary>{joined(say(table.caption, lang))}</summary>
    <table>
      <thead>
        <tr>
          <th scope="col">{T[lang].model}</th>
          {table.rows.map((r) => <th key={say(r.label, lang)} scope="col">{say(r.label, lang)}</th>)}
        </tr>
      </thead>
      <tbody>
        {table.columns.map((c, i) => (
          <tr key={say(c, lang)}>
            <th scope="row">{joined(say(c, lang))}</th>
            {table.rows.map((r) => <td key={say(r.label, lang)} data-label={say(r.label, lang)}>{joined(r.cells[i]!)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </details>
)

const Item = ({ product: p, lang }: { product: Product; lang: Lang }) => (
  <article id={p.id} className="product">
    <div className="pic">{p.image && <Photo media={p.image} lang={lang} quiet />}</div>
    <div className="about">
      <h3>{joined(say(p.name, lang))}</h3>
      {p.text && <p>{joined(say(p.text, lang))}</p>}
      {p.list && <ul className="plus">{p.list[lang].map((l) => <li key={l}>{joined(l)}</li>)}</ul>}
      {p.facts && (
        <dl>
          {p.facts.map((f) => (
            <div key={say(f.label, lang)}>
              <dt>{joined(say(f.label, lang))}</dt>
              <dd>{joined(say(f.value, lang))}</dd>
            </div>
          ))}
        </dl>
      )}
      {p.note && <p className="soft">{joined(say(p.note, lang))}</p>}
      {p.table && <Specs table={p.table} lang={lang} />}
    </div>
  </article>
)

export const CategoryView = ({ category, lang }: { category: Category; lang: Lang }) => {
  const t = T[lang]
  const name = say(category.name, lang)
  const shop = company.desks[0]!
  const empty = category.groups.filter((g) => !g.products)
  return (
    <div className="wrap category">
      <nav className="side" aria-label={t.categories}>
        <ul>
          {categories.map((c) => (
            <li key={c.id}><a href={categoryPath(lang, c)} aria-current={c === category ? 'page' : undefined}>{say(c.name, lang)}</a></li>
          ))}
        </ul>
      </nav>
      <div className="category-body">
        <p className="crumb"><a href={pagePath(lang, 'products')}>{lang === 'hu' ? 'Termékek' : 'Produse'}</a></p>
        <h1>{name}</h1>
        {category.groups.length > 1 && (
          <ul className="jump" aria-label={t.onPage}>
            {category.groups.map((g) => <li key={g.id}><a href={`#${g.id}`}>{say(g.name, lang)}</a></li>)}
          </ul>
        )}
        {category.groups.filter((g) => g.products).map((g) => (
          <section key={g.id} id={g.id} className="group">
            <h2>{say(g.name, lang)}</h2>
            {g.products!.map((p) => <Item key={p.id} product={p} lang={lang} />)}
          </section>
        ))}
        {empty.length > 0 && (
          <section className="group">
            <ul className="tiles">
              {empty.map((g) => (
                <li key={g.id} id={g.id}>
                  <div className="tile">
                    <span className="pic">{g.image && <Photo media={g.image} lang={lang} quiet />}</span>
                    <h2>{say(g.name, lang)}</h2>
                    {g.text && <p>{say(g.text, lang)}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="note">{t.askGroup} <a href={shop.phone.href}>{joined(shop.phone.label)}</a></p>
          </section>
        )}
        <Ask lang={lang} about={name} />
      </div>
    </div>
  )
}
