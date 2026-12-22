import type { Block } from '@content/types'
import type { Lang } from '@/site/routes'

import { Img, Rows, Todo } from './Bits'

export function Blocks({ blocks, lang }: { blocks: Block[]; lang: Lang }) {
  return blocks.map((b, i) => {
    switch (b.kind) {
      case 'text':
        return (
          <section key={i} id={b.id} className="block">
            {b.title && <h2>{b.title}</h2>}
            {b.body?.map((p) => <p key={p}>{p}</p>)}
            {b.list && <ul className="list">{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            {b.img && <div className="pics">{b.img.map((n) => <Img key={n} name={n} lang={lang} />)}</div>}
          </section>
        )
      case 'features':
        return (
          <section key={i} id={b.id} className="block">
            <h2>{b.title}</h2>
            <ul className="features">
              {b.items.map((f) => <li key={f.text}><div className="feature-pic">{f.img && <Img name={f.img} lang={lang} />}</div><p>{f.text}</p></li>)}
            </ul>
          </section>
        )
      case 'cards':
        return (
          <section key={i} id={b.id} className="block">
            <h2>{b.title}</h2>
            {b.intro && <p>{b.intro}</p>}
            <ul className="cards">
              {b.items.map((c) => (
                <li key={c.name}>
                  <h3>{c.name}</h3>
                  {c.text && <p>{c.text}</p>}
                  {c.list && <ul className="list">{c.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                  {c.rows.length > 0 && <Rows rows={c.rows} />}
                  {c.img && <Img name={c.img} lang={lang} />}
                </li>
              ))}
            </ul>
            {b.note && <p className="note">{b.note}</p>}
          </section>
        )
      case 'items':
        return (
          <div key={i} className="block items">
            {b.items.map((c) => (
              <section key={c.id} id={c.id} className="item">
                <div>
                  <h2>{c.name}</h2>
                  {c.body.map((p) => <p key={p}>{p}</p>)}
                  {c.rows.length > 0 && <Rows rows={c.rows} />}
                </div>
                <div className="item-pic"><Img name={c.img} lang={lang} /></div>
              </section>
            ))}
          </div>
        )
      case 'specs':
        return (
          <section key={i} id={b.id} className="block">
            <h2>{b.title}</h2>
            <div className={b.img ? 'spec-row' : undefined}>
              <div><Rows rows={b.rows} />{b.note && <p className="note">{b.note}</p>}</div>
              {b.img && <div className="spec-pic">{b.img.map((n) => <Img key={n} name={n} lang={lang} />)}</div>}
            </div>
          </section>
        )
      case 'gallery':
        return <div key={i} className="block gallery">{b.img.map((n) => <Img key={n} name={n} lang={lang} />)}</div>
      case 'todo':
        return <Todo key={i} id={b.id} lang={lang} title={b.title}><p>{b.text}</p></Todo>
    }
  })
}
