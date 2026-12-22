import { company, facebook, ids } from '@content/contact'
import { words } from '@content/site'
import { ContactRows, Mail, Rows, Tel, Todo } from '@/components/Bits'
import type { Lang } from '@/site/routes'

export function About({ lang }: { lang: Lang }) {
  const w = words(lang)
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>{w.aboutTitle}</h1>
          <p className="lead">{w.aboutBody[0]}</p>
          <p className="actions"><Tel className="btn" /><Mail className="btn btn-line" subject={w.askSubject}>{w.writeUs}</Mail></p>
        </div>
      </div>
      <div className="wrap body two">
        <section className="block">
          <h2>{w.contact}</h2>
          <ContactRows lang={lang} />
          <p><a href={facebook}>{w.facebook}</a></p>
        </section>
        <div>
          <section className="block">
            <h2>{w.visit}</h2>
            {w.aboutBody.slice(1).map((p) => <p key={p}>{p}</p>)}
          </section>
          <section className="block">
            <h2>{w.companyData}</h2>
            <Rows rows={[
              [w.companyName, company[lang]],
              [w.tax, ids.tax],
              [w.registry, ids.registry],
              ['IBAN', <><span className="line iban">{ids.iban}</span><span className="line">{ids.bank}</span></>],
            ]} />
          </section>
        </div>
      </div>
      <div className="wrap">
        <Todo lang={lang} id="todo" title={w.todoTitle}><ul className="list">{w.todoItems.map((x) => <li key={x}>{x}</li>)}</ul></Todo>
      </div>
    </>
  )
}
