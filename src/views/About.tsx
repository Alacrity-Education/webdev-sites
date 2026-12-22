import conductors from '@content/conductors.json'
import history from '@content/history.json'
import people from '@content/people.json'

import { Card } from '@/components/Card'
import { Plain, Portrait } from '@/components/Img'
import { Ext, PageHead } from '@/components/Parts'
import { longDate, READ_ON } from '@/site/concerts'
import { href, OFFICIAL, UPLOADS, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

export function History({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead title={ro ? '200 de ani de muzică' : '200 years of music'} trail={t(lang).about}
        lead={ro ? 'De la înființarea primului Conservator până la activitatea actuală a Filarmonicii, iată momentele care au definit parcursul bogat al muzicii în Arad.' : 'From the first Conservatory to the Philharmonic of today: the moments that shaped music in Arad.'} />
      <ol className="wrap section timeline">
        {history.map((h) => (
          <li key={h.year} id={`an-${h.year}`}>
            <p className="year">{h.year}</p>
            <div><h2>{h[lang][0]}</h2><p>{h[lang][1]}</p></div>
            {'image' in h && <Plain path={h.image!} alt={h.alt![ro ? 0 : 1]} />}
          </li>
        ))}
      </ol>
    </>
  )
}

type Team = { ro: string; en: string; people: { name: string; ro: string; en: string; photo: string | null }[] }[]

const Teams = ({ teams, lang }: { teams: Team; lang: Lang }) => (
  <div className="wrap section">
    {teams.map((g) => (
      <section key={g.ro} className="team">
        <h2>{g[lang]}</h2>
        <ul className="faces">
          {g.people.map((p) => (
            <li key={p.name}>
              {p.photo ? <Portrait name={p.photo} alt="" sizes="(min-width: 1000px) 9.5rem, (min-width: 640px) 25vw, 50vw" />
                : <span className="no-photo" aria-hidden="true">{p.name.split(/[ -]/).slice(0, 2).map((w) => w[0]).join('')}</span>}
              <strong>{p.name}</strong>{p[lang] && <span>{p[lang]}</span>}
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)

export function People({ lang, page }: { lang: Lang; page: 'orchestra' | 'choir' | 'management' }) {
  const ro = lang === 'ro'
  const x = {
    orchestra: [people.orchestra, ro ? 'Orchestra simfonică' : 'Symphony orchestra', ro ? 'Artiștii din Orchestra Simfonică a Filarmonicii Arad, pe partide.' : 'The musicians of the symphony orchestra, by section.'],
    choir: [people.corul, ro ? 'Corul academic' : 'Academic choir', ro ? 'Artiștii lirici care formează Corul Filarmonicii Arad.' : 'The singers of the choir of the Arad Philharmonic.'],
    management: [people.conducere, ro ? 'Conducere' : 'Management', ro ? 'Cei care administrează și coordonează activitatea Filarmonicii Arad.' : 'The people who run the Arad Philharmonic.'],
  }[page] as [Team, string, string]
  return (
    <>
      <PageHead title={x[1]} lead={x[2]} trail={t(lang).about}>
        {page !== 'management' && <p><a href={`${href('conductors', lang)}#${page === 'orchestra' ? 'cristian-neagu' : 'robert-daniel-radoias'}`}>{page === 'orchestra' ? (ro ? 'Dirijor: Cristian Neagu' : 'Conductor: Cristian Neagu') : (ro ? 'Dirijor: Robert Daniel Rădoiaș' : 'Conductor: Robert Daniel Rădoiaș')}</a></p>}
        {page === 'management' && <p><a href={href('contact', lang)}>{ro ? 'Datele de contact ale instituției' : 'Contact details'}</a></p>}
      </PageHead>
      <Teams teams={x[0]} lang={lang} />
    </>
  )
}

export function Conductors({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead title={ro ? 'Dirijorii Filarmonicii' : 'Our conductors'} trail={t(lang).about}
        lead={ro ? 'Dirijorul orchestrei, dirijorul corului și dirijorul invitat principal.' : 'The orchestra’s conductor, the choir’s conductor and the principal guest conductor.'} />
      {conductors.map((c) => (
        <section key={c.id} id={c.id} className="wrap section bio">
          <Plain path={c.photo} alt={ro ? `Portretul dirijorului ${c.name}` : `Portrait of ${c.name}`} width={279} height={250} />
          <div>
            <h2>{c.name}</h2>
            <p className="lead">{c[lang].role}</p>
            {c[lang].text.map((p) => <p key={p}>{p}</p>)}
            <p><Ext to={`${OFFICIAL}/despre-noi/dirijori/${c.page}/`} lang={lang}>{ro ? 'Biografia completă' : 'Full biography (in Romanian)'}</Ext></p>
          </div>
        </section>
      ))}
    </>
  )
}

export function Careers({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const U = `${UPLOADS}2026/`
  const ext = t(lang).external
  return (
    <>
      <PageHead title={ro ? 'Cariere' : 'Careers'} trail={t(lang).about}
        lead={ro ? 'Orchestra simfonică și Corul academic reunesc unii dintre cei mai performanți muzicieni din vestul țării.' : 'The symphony orchestra and the academic choir bring together some of the finest musicians in western Romania.'} />
      <section className="wrap section">
        <h2>{ro ? 'Cele mai recente anunțuri' : 'Most recent notices'}</h2>
        <ul className="cards">
          <Card title={ro ? 'Pompier, treapta profesională I' : 'Firefighter, professional level I'} meta={longDate(lang, '2026-12-11')} href={`${U}11/Anunt-pompier-1-1.pdf`} external={ext}>
            <p>{ro ? 'Concurs de recrutare pentru un post pe perioadă nedeterminată. Rezultatele finale au fost afișate la 16 decembrie 2026.' : 'Recruitment competition for a permanent post. The final results were posted on 16 December 2026.'}</p>
          </Card>
          <Card title={ro ? 'Promovare în grade profesionale' : 'Promotion to higher professional grades'} meta={ro ? '26 noiembrie – 2 decembrie 2026' : '26 November – 2 December 2026'} href={`${U}11/Anunt-promovare-orchestra.pdf`} external={ext}>
            <p>{ro ? 'Examen pentru angajații din orchestră și din cor. Rezultatele finale au fost afișate la 2 decembrie 2026.' : 'Exam for members of the orchestra and the choir. The final results were posted on 2 December 2026.'}</p>
          </Card>
          <Card title={ro ? 'Audiție pentru orchestră și cor' : 'Audition for the orchestra and the choir'} meta={ro ? 'anunț din 26 august 2026' : 'notice of 26 August 2026'} href={`${U}08/ANUNT-AUDITIE-16.09.2026.pdf`} external={ext}>
            <p>{ro ? 'Angajare prin negociere directă, pe perioadă determinată, a personalului artistic.' : 'Fixed-term employment of artistic staff, by direct negotiation.'}</p>
          </Card>
        </ul>
        <p className="after quiet">{ro ? `La ${longDate(lang, READ_ON)} nu era publicat niciun concurs mai nou. ` : `No newer competition had been published by ${longDate(lang, READ_ON)}. `}<Ext to={`${OFFICIAL}/despre-noi/cariere/`} lang={lang}>{ro ? 'Toate anunțurile de angajare' : 'All recruitment notices'}</Ext></p>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Întrebări despre angajare' : 'Questions'}</h2>
        <p>{ro ? 'Scrieți la ' : 'Write to '}<a href="mailto:office@filarmonicaarad.ro">office@filarmonicaarad.ro</a>{ro ? ' sau sunați la secretariat, ' : ' or call the office, '}<a href="tel:+40730643696">0730 643 696</a>.</p>
      </section>
    </>
  )
}

export type AboutPage = Extract<PageKey, 'history' | 'orchestra' | 'choir' | 'management' | 'conductors' | 'careers'>
