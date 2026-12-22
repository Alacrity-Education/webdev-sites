import { Ext, PageHead, Todo } from '@/site/components/ui'
import { CALENDAR } from '@/site/calendar'
import { CALENDAR_PDF } from '@/site/facts'
import { DAYS, dayNumber, monthName, weekday } from '@/site/lib/dates'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/calendar-evenimente',
  'Calendarul de evenimente 2026',
  'Principalele manifestări cultural-artistice din Sighetu Marmației în 2026, luna cu luna, din martie până în decembrie.',
)

export default function Calendar() {
  const months = [...new Set(CALENDAR.map((c) => c.start.slice(0, 7)))]
  return (
    <>
      <PageHead
        lead="Programul principalelor activități cultural-artistice, aprobat de Consiliul Local prin Hotărârea nr. 38 din 31 martie 2026."
        title="Calendarul de evenimente 2026"
      >
        <p>
          <Ext href={CALENDAR_PDF}>Calendarul oficial 2026, PDF (1,5 MB)</Ext>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap">
          <p className="notice">
            „Cântecul Neamului”, Festivalul de Poezie, „Viorel Costin”, aniversarea Ansamblului
            „Mara” și festivalul național de colinde apar cu datele din anunțurile lor, publicate
            după calendar. <Todo>calendarul pe 2027</Todo>
          </p>
          <div className="agenda">
            {months.map((m) => (
              <section key={m}>
                <h2>{monthName(`${m}-01`)}</h2>
                <ul>
                  {CALENDAR.filter((c) => c.start.startsWith(m)).map((c) => (
                    <li key={c.start + c.title}>
                      <span className="a-date">
                        {c.end ? `${dayNumber(c.start)}–${dayNumber(c.end)}` : dayNumber(c.start)}
                        {!c.end && <span className="a-day"> {DAYS[weekday(c.start)]}</span>}
                      </span>
                      <span className="a-title">
                        {c.href ? <a href={c.href}>{c.title}</a> : c.title}
                        {c.by && <span className="a-by">{c.by}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
