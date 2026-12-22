import type { Article as A, Section } from '@/site/data'

import { Gallery } from './Gallery'
import { PageHead, Photo, Rich } from './Parts'

const P = ({ body }: { body?: string[] }) => body?.map((t) => <p key={t}><Rich>{t}</Rich></p>)

const Toc = ({ sections }: { sections: Section[] }) => (
  <ul>
    {sections.map((s) => (
      <li key={s.id}>
        {s.group && <strong>{s.group}</strong>}
        <a href={`#${s.id}`}>{s.title}</a>
      </li>
    ))}
  </ul>
)

function Part({ s }: { s: Section }) {
  // Fotografiile mici stau lângă text, cele late sub el.
  const small = s.image && s.image.width < 500
  return (
    <section id={s.id} data-side={small || undefined}>
      {small && <Photo img={s.image!} />}
      <div className="prose">
        <h2>{s.title}</h2>
        {s.person?.when && <p className="when">{s.person.when}</p>}
        <P body={s.body} />
        {s.steps && (
          <ol className="steps">
            {s.steps.map((x) => (
              <li key={x.when + x.text}>
                <strong className="step-when">{x.when}</strong>
                {x.title && <h3>{x.title}</h3>}
                <P body={x.text.split('\n\n')} />
              </li>
            ))}
          </ol>
        )}
        {s.ordered && <ol>{s.ordered.map((x) => <li key={x}><Rich>{x}</Rich></li>)}</ol>}
        {s.list && <ul>{s.list.map((x) => <li key={x}><Rich>{x}</Rich></li>)}</ul>}
        {s.quotes?.map((q) => (
          <figure className="quote" key={q.who + q.text}>
            <blockquote>{q.text}</blockquote>
            <figcaption><strong>{q.who}</strong>{q.about.startsWith("(") ? " " : ", "}{q.about}</figcaption>
          </figure>
        ))}
        {s.poem && (
          <div className="poem">
            {s.poem.map((v) => <p key={v[0]}>{v.map((l) => <span key={l}>{l}</span>)}</p>)}
          </div>
        )}
        <P body={s.after} />
        {s.note && <p className="note"><Rich>{s.note}</Rich></p>}
      </div>
      {s.image && !small && (
        <figure className="wide">
          <Photo img={s.image} sizes="(max-width: 1000px) 100vw, 860px" />
          {s.caption && <figcaption>{s.caption}</figcaption>}
        </figure>
      )}
      {s.portraits && <Gallery images={s.portraits} captions />}
    </section>
  )
}

export function Article({ a, prev, next }: { a: A; prev?: A; next?: A }) {
  const toc = a.sections.length > 2
  return (
    <>
      <PageHead kicker="Despre castel" title={a.title} lead={a.lead} banner={a.banner} />
      <div className="wrap article" data-toc={toc || undefined}>
        {toc && (
          <>
            <nav className="toc" aria-label="Pe această pagină"><Toc sections={a.sections} /></nav>
            <details className="toc-small"><summary>Pe această pagină</summary><Toc sections={a.sections} /></details>
          </>
        )}
        <article>{a.sections.map((s) => <Part key={s.id} s={s} />)}</article>
      </div>
      <nav className="wrap pager" aria-label="Alte pagini despre castel">
        {prev ? <a href={`/${prev.slug}`}><span>Înapoi</span>{prev.title}</a> : <i />}
        {next && <a href={`/${next.slug}`}><span>Mai departe</span>{next.title}</a>}
      </nav>
    </>
  )
}
