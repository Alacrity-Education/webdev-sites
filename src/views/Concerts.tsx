import { MonthGrid } from '@/components/MonthGrid'
import { Ext, PageHead } from '@/components/Parts'
import { Programme } from '@/components/Programme'
import { BUILT_AT, longDate, rows } from '@/site/concerts'
import { OFFICIAL, type Lang } from '@/site/routes'

/** The day the programme was read from the official site. Change it when content/concerts changes. */
export const PROGRAMME_AS_OF = '2026-12-22'

export function Concerts({ lang }: { lang: Lang }) {
  const all = rows(lang)
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Concerte' : 'Hangversenyek'}
        lead={ro ? 'Decembrie 2026 și ianuarie 2027, la Palatul Culturii. Programul lunii februarie nu era anunțat la 22 decembrie 2026.' : '2026 decembere és 2027 januárja a Kultúrpalotában. A februári műsort 2026. december 22-ig még nem hirdették meg.'} />
      <div className="wrap block programme-page">
        <aside className="cals" aria-label={ro ? 'Calendar' : 'Naptár'}>
          <MonthGrid month="2026-12" rows={all} lang={lang} />
          <MonthGrid month="2027-01" rows={all} lang={lang} />
        </aside>
        <div>
          <Programme rows={all} lang={lang} builtAt={BUILT_AT} mode="upcoming" filters headingLevel={2} />
          <p className="aside-note">
            {ro ? `Program preluat la ${longDate(lang, PROGRAMME_AS_OF)}. Pot apărea modificări; varianta la zi este pe ` : `A műsor állapota: ${longDate(lang, PROGRAMME_AS_OF)}. A változtatás jogát fenntartják; a friss műsor: `}
            <Ext className="keep" to={`${OFFICIAL}/main/getConcerts`} lang={lang}>{ro ? 'site-ul oficial' : 'hivatalos oldal'}</Ext>.
          </p>
        </div>
      </div>
      <section className="archive">
        <div className="wrap block block-last">
          <h2>{ro ? 'Au fost în această stagiune' : 'Ebben az évadban elhangzott'}</h2>
          <p className="measure">{ro ? 'Concertele stagiunii 2026–2027 din octombrie până astăzi, cu programele de sală.' : 'A 2026–2027-es évad hangversenyei októbertől máig, műsorfüzetekkel.'}</p>
          <Programme rows={all} lang={lang} builtAt={BUILT_AT} mode="past" />
        </div>
      </section>
    </>
  )
}
