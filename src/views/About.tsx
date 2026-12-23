import { Photo } from '@/components/Photo'
import { texts } from '@/content'
import { photo } from '@/lib/data'

export const About = ({ lang }: { lang: 'ro' | 'hu' }) => {
  const t = texts[lang].about
  return (
    <>
      <div className="wrap page-head"><h1>{t.title}</h1></div>
      <div className="wrap section split">
        <div className="prose">
          {t.text.map((p) => <p key={p}>{p}</p>)}
          <p className="note">{t.certificate}</p>
        </div>
        <dl className="facts">
          {t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <section className="red section">
        <div className="wrap">
          <h2>{t.mission.title}</h2>
          <blockquote>„{t.mission.quote}”</blockquote>
        </div>
      </section>
      <section className="wrap section">
        <h2>{t.photos}</h2>
        <div className="photos">
          {[1, 2, 3, 4, 5].map((id) => <Photo key={id} media={photo(id)} lang={lang} />)}
        </div>
      </section>
    </>
  )
}
