import news from '@content/news.json'

import { Ext, PageHead } from '@/components/Parts'
import { concerts, longDate } from '@/site/concerts'
import { href, OFFICIAL, type Lang } from '@/site/routes'

type Item = {
  id: string; date: string; dateKind: string; concert?: string; link?: string; page?: string
  ro: { title: string; badge?: string; text: string[] }; hu: { title: string; badge?: string; text: string[] }
}
const KIND: Record<string, Record<Lang, string>> = {
  collected: { ro: 'Din programul consultat la', hu: 'A műsor megtekintve:' },
  event: { ro: 'Data concertului:', hu: 'A hangverseny napja:' },
  published: { ro: 'Publicat la', hu: 'Közzétéve:' },
  valid: { ro: 'În vigoare din', hu: 'Érvényes:' },
}

export function NewsList({ lang, limit, brief }: { lang: Lang; limit?: number; brief?: boolean }) {
  const ro = lang === 'ro'
  const H = brief ? 'h3' : 'h2'
  return (
    <ul className="news">
      {(news as Item[]).slice(0, limit).map((n) => {
        const x = n[lang]
        const c = n.concert && concerts.find((k) => k.id === n.concert)
        return (
          <li key={n.id} id={brief ? undefined : n.id}>
            <p className="news-date">{KIND[n.dateKind][lang]} <time dateTime={n.date}>{longDate(lang, n.date)}</time></p>
            <H>{x.title}</H>
            {x.badge && <p className="badge">{x.badge}</p>}
            {(brief ? x.text.slice(0, 1) : x.text).map((p) => <p key={p}>{p}</p>)}
            {c && <p><a className="more" href={href('concerts', lang, c.id)}>{ro ? 'Pagina concertului' : 'A hangverseny oldala'}</a></p>}
            {n.page && <p><a className="more" href={href('tickets', lang)}>{ro ? 'Prețurile biletelor' : 'Jegyárak'}</a></p>}
            {n.link && <p><Ext className="more" to={n.link} lang={lang}>{ro ? 'Documentul oficial (PDF)' : 'A hivatalos dokumentum (PDF)'}</Ext></p>}
          </li>
        )
      })}
    </ul>
  )
}

export const News = ({ lang }: { lang: Lang }) => (
  <>
    <PageHead lang={lang} title={lang === 'ro' ? 'Noutăți' : 'Hírek'}
      lead={lang === 'ro' ? 'Anunțuri din programul și documentele publice ale Filarmonicii. Fiecare poartă data la care a fost publicat sau de la care se aplică.' : 'Hírek a Filharmónia műsorából és nyilvános dokumentumaiból, mindegyik a saját dátumával.'} />
    <div className="wrap block block-last narrow">
      <NewsList lang={lang} />
      <p className="aside-note">{lang === 'ro' ? 'Anunțurile administrative (concursuri, promovări, concedii) se publică pe ' : 'Az adminisztratív hirdetések helye: '}
        <Ext to={`${OFFICIAL}/main/getPage/22`} lang={lang}>{lang === 'ro' ? 'pagina oficială de anunțuri' : 'a hivatalos hirdetési oldal'}</Ext>.</p>
    </div>
  </>
)
