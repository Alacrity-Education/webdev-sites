import news from '@content/news.json'

import { Card } from '@/components/Card'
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
  return (
    <ul className={brief ? 'cards' : 'cards cards-2'}>
      {(news as Item[]).slice(0, limit).map((n) => {
        const x = n[lang]
        const c = n.concert && concerts.find((k) => k.id === n.concert)
        return (
          <Card key={n.id} id={brief ? undefined : n.id} level={brief ? 3 : 2} title={x.title} badge={x.badge}
            meta={<>{KIND[n.dateKind][lang]} <time dateTime={n.date}>{longDate(lang, n.date)}</time></>}>
            {(brief ? x.text.slice(0, 1) : x.text).map((p) => <p key={p}>{p}</p>)}
            {c && <p><a href={href('concerts', lang, c.id)}>{ro ? 'Pagina concertului' : 'A hangverseny oldala'}</a></p>}
            {n.page && <p><a href={href('tickets', lang)}>{ro ? 'Prețurile biletelor' : 'Jegyárak'}</a></p>}
            {n.link && <p><Ext to={n.link} lang={lang}>{ro ? 'Documentul oficial (PDF)' : 'A hivatalos dokumentum (PDF)'}</Ext></p>}
          </Card>
        )
      })}
    </ul>
  )
}

export const News = ({ lang }: { lang: Lang }) => (
  <>
    <PageHead lang={lang} title={lang === 'ro' ? 'Noutăți' : 'Hírek'}
      lead={lang === 'ro' ? 'Anunțuri din programul și documentele publice ale Filarmonicii. Fiecare poartă data la care a fost publicat sau de la care se aplică.' : 'Hírek a Filharmónia műsorából és nyilvános dokumentumaiból, mindegyik a saját dátumával.'} />
    <div className="wrap section">
      <NewsList lang={lang} />
      <p className="after">{lang === 'ro' ? 'Anunțurile administrative (concursuri, promovări, concedii) se publică pe ' : 'Az adminisztratív hirdetések helye: '}
        <Ext to={`${OFFICIAL}/main/getPage/22`} lang={lang}>{lang === 'ro' ? 'pagina oficială de anunțuri' : 'a hivatalos hirdetési oldal'}</Ext>.</p>
    </div>
  </>
)
