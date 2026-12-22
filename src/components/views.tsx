import React from 'react'

import {
  CHECKED,
  euro,
  getCommunes,
  getInterventions,
  getNews,
  getProjects,
  OFFICIAL,
  type Intervention,
  type Session,
} from '@/lib/content'
import { formatDate, formatRange } from '@/lib/dates'
import { EMAIL, PHONE } from '@/lib/site'

import { CallBadge } from './CallStatus'
import { TerritoryMap } from './TerritoryMap'
import { A, DocList, Missing, Prose, Section, Table, tie } from './ui'

export const SDL = `${OFFICIAL}/leader-2023-2027/SDL_IS_2.pdf`
const CALENDAR_2027 = `${OFFICIAL}/leader-2023-2027/Calendar_Lansari_Terasa_2027_V1.pdf`
const REPORT_2026 = `${OFFICIAL}/leader-2023-2027/RAPORT-ANUAL-2026.pdf`

const link = (i: Intervention) => <a href={`/finantari/${i.slug}`}>{i.title}</a>

export const Calendar = async ({ compact = false }: { compact?: boolean }) => {
  const list = await getInterventions()
  const shown = compact ? list.filter((i) => i.calendar.session) : list
  return (
    <>
      <Table
        caption="Calendarul estimativ al apelurilor pentru 2027"
        head={['Intervenția', 'Cine poate depune', 'Lansare', 'Alocare pe sesiune']}
        numeric={[3]}
        rows={shown.map((i) => [
          <React.Fragment key="t">
            {link(i)}
            <small>{i.code}</small>
          </React.Fragment>,
          i.who,
          i.calendar.quarter,
          i.calendar.session ? euro(i.calendar.session) : 'fără alocare în 2027',
        ])}
      />
      <p className="source">
        Sursa sumelor: <A href={CALENDAR_2027}>Calendarul estimativ 2027, versiunea 1</A>, {formatDate('2026-12-14')}. Datele se pot modifica.
      </p>
    </>
  )
}

const facts = (s: Session): [string, string][] =>
  [
    ['Depunere', s.start && s.end ? `${formatRange(s.start, s.end)}, ora ${s.closes}` : ''],
    ['Alocarea sesiunii', euro(s.allocation)],
    ['Maximum pe proiect', s.perProject ? euro(s.perProject) : ''],
    ['Punctaj minim', s.minPoints ? `${s.minPoints} de puncte` : ''],
  ].filter((f): f is [string, string] => Boolean(f[1]))

export const SessionFacts = ({ s }: { s: Session }) => (
  <dl className="facts">
    {facts(s).map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{tie(v)}</dd>
      </div>
    ))}
  </dl>
)

const Calls = async () => {
  const list = await getInterventions()
  const all = list
    .flatMap((i) => i.sessions.map((s) => ({ i, s })))
    .sort((a, b) => (b.s.end ?? '2026-05-01').localeCompare(a.s.end ?? '2026-05-01'))
  return (
    <>
      <p className="checked">
        La {formatDate(CHECKED)} nu era deschis niciun apel. Următoarele sunt estimate pentru <a href="/calendar-apeluri">trimestrul I 2027</a>.
      </p>
      <ul className="cards">
        {all.map(({ i, s }) => (
          <li key={i.id + s.name} className="card">
            <p className="card__top">
              <CallBadge start={s.start} end={s.end} closes={s.closes} /> {s.name}
            </p>
            <h2>{link(i)}</h2>
            <SessionFacts s={s} />
            {s.result && <p>{tie(s.result)}</p>}
            {s.missing && <Missing text={s.missing} />}
            <p>
              <a href={`/finantari/${i.slug}#sesiuni`}>Ghidul, anunțurile și formularele</a>
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

const Guides = async () => {
  const list = (await getInterventions()).filter((i) => i.sessions.length)
  return (
    <>
      {list.map((i) => {
        const s = i.sessions[0]!
        const docs = s.docs.filter((g) => g.heading !== 'Anunțuri' && g.heading !== 'Anexe și fișe de evaluare').flatMap((g) => g.docs)
        return (
          <Section key={i.id} id={i.slug} heading={`${i.number}. ${i.title}`}>
            <p>
              {s.name}. <a href={`/finantari/${i.slug}#sesiuni`}>Toate documentele intervenției</a>
            </p>
            <DocList docs={docs} />
          </Section>
        )
      })}
      <Section id="dezvoltare-prin-cooperare" heading="6. Dezvoltare prin cooperare">
        <Missing text="ghidul; intervenția nu a avut încă un apel" />
      </Section>
    </>
  )
}

export const ProjectsTable = async () => {
  const [projects, list] = await Promise.all([getProjects(), getInterventions()])
  const name = (n: number) => list.find((i) => i.number === n)!
  return (
    <Table
      caption="Proiecte selectate în 2026"
      head={['Proiectul', 'Beneficiarul', 'Intervenția', 'Valoare publică']}
      numeric={[3]}
      rows={projects.map((p) => [
        <React.Fragment key="t">
          <b>{tie(p.title)}</b>
          <small>{p.place}</small>
        </React.Fragment>,
        p.beneficiary,
        link(name(p.intervention)),
        euro(p.value),
      ])}
    />
  )
}

const Projects = async () => {
  const total = (await getProjects()).reduce((s, p) => s + p.value, 0)
  return (
    <Section id="proiecte" heading="Cele nouă proiecte selectate">
      <ProjectsTable />
      <p className="source">
        Sumele sunt cele din rapoartele de selecție de mai jos și însumează {euro(total)}.{' '}
        <A href={REPORT_2026}>Raportul de activitate 2026</A> indică tot nouă proiecte, dar o valoare totală de 591.500 euro. Selecția de către
        GAL este urmată de verificarea proiectului la AFIR.
      </p>
      <Missing text="valoarea totală corectă, confirmată de GAL" />
    </Section>
  )
}

const Reports = async () => {
  const list = await getInterventions()
  const order = [1, 4, 2, 5, 3]
  return (
    <Section id="rapoarte" heading="Rapoarte pe intervenții">
      {order.map((n) => {
        const i = list.find((x) => x.number === n)!
        const s = i.sessions.find((x) => x.resultDocs)!
        const notes = s.docs.flatMap((g) => g.docs).filter((d) => /prelungire a evaluării/.test(d.label))
        return (
          <div key={n} className="sub">
            <h3>
              {i.title}, {s.name.replace('Apelul', 'apelul')}
            </h3>
            <DocList docs={[...s.resultDocs!, ...notes]} />
          </div>
        )
      })}
    </Section>
  )
}

const Interventions = async () => {
  const list = await getInterventions()
  return (
    <ul className="cards">
      {list.map((i) => (
        <li key={i.id} className="card">
          <p className="card__top">
            {i.number}. {i.code}
          </p>
          <h2>{link(i)}</h2>
          <p>{tie(i.short)}</p>
          <dl className="facts">
            <div>
              <dt>Cine poate depune</dt>
              <dd>{i.who}</dd>
            </div>
            <div>
              <dt>Sprijin maxim din strategie</dt>
              <dd>{euro(i.max)}</dd>
            </div>
            <div>
              <dt>Următorul apel (estimare)</dt>
              <dd>{i.calendar.session ? i.calendar.quarter : 'neprevăzut în 2027'}</dd>
            </div>
          </dl>
        </li>
      ))}
      <li className="card">
        <p className="card__top">FSE1</p>
        <h2>
          <a href="/finantare-fse">Șanse egale în zona Terasa Brăilei</a>
        </h2>
        <p>Servicii educaționale și sociale pentru copii vulnerabili și familiile lor, din FSE+.</p>
        <dl className="facts">
          <div>
            <dt>Cine poate depune</dt>
            <dd>Furnizori de servicii sociale, școli, ONG-uri</dd>
          </div>
          <div>
            <dt>Buget estimativ pe proiect</dt>
            <dd>365.000 euro</dd>
          </div>
          <div>
            <dt>Următorul apel</dt>
            <dd>De completat</dd>
          </div>
        </dl>
      </li>
    </ul>
  )
}

const MapView = async () => <TerritoryMap communes={await getCommunes()} />

const Communes = async () => (
  <Section id="localitati" heading="Localitățile">
    <ul className="communes">
      {(await getCommunes()).map((c) => (
        <li key={c.slug} id={c.slug}>
          <h3>{c.town ? `Orașul ${c.name}` : c.name}</h3>
          <p className="communes__data">
            {c.population.toLocaleString('de-DE')} locuitori, {c.area.toLocaleString('de-DE', { minimumFractionDigits: 2 })} km²
          </p>
          <p>{tie(c.text)}</p>
          {c.villages.length > 1 && (
            <p>
              <b>Localități:</b> {c.villages.join(', ')}.
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)

const PARTNERS: [string, string[]][] = [
  [
    '9 parteneri publici (23,68%)',
    ['Cazasu', 'Gemenele', 'Movila Miresii', 'Râmnicelu', 'Romanu', 'Traian', 'Tudor Vladimirescu', 'Vădeni', 'Orașul Ianca'],
  ],
  [
    '26 de parteneri privați (68,43%)',
    [
      'Jercaianu Costinel PFA, Movila Miresii',
      'Pirlea Florin II, Movila Miresii',
      'Evalconsult SRL, Cazasu',
      'Picserb Agro Farm SRL, Romanu',
      'Gabami Agro Serv SRL, Traian',
      'Building Cosmo Future SRL, Cazasu',
      'Fronyon SRL, Movila Miresii',
      'Med Mossa Kinetic SRL, Traian',
      'Buildumi Geocons SRL, Cazasu',
      'Evghe SRL, Romanu',
      'Elterra Garden SRL, Tudor Vladimirescu',
      'Falbard SRL, Cazasu',
      'Photo Daviaby SRL, Vădeni',
      'Bio Daniela Agriculture SRL, Tudor Vladimirescu',
      'Agri Kwe SRL, Romanu',
      'Auto Maestrii Volanului SRL, Ianca',
      'Aimiri Wash&Go SRL, Romanu',
      'Imeribuild SRL, Vădeni',
      'Todrilin SRL, Vădeni',
      'Bercaru Georgel II, Movila Miresii',
      'Ion E. Zamfir PFA, Movila Miresii',
      'Cocoana Catalin-Virginia II, Râmnicelu',
      'Brilagrum Agro SRL, Traian',
      'Merosanu Dumitru II, Traian',
      'OUAI 34 Unirea-Traian, Traian',
      'OUAI 35 Punto Prod Romanu, Romanu',
    ],
  ],
  [
    '3 parteneri din societatea civilă (7,89%)',
    [
      'Asociația „Toți pentru bine”, Cazasu',
      'Asociația Chinologică Zonală Brăila, Vădeni',
      'Asociația Dezvoltare prin Educație Movila Miresii',
    ],
  ],
]

const Partners = () => (
  <Section id="parteneri" heading="Cei 38 de parteneri">
    {PARTNERS.map(([h, names]) => (
      <div key={h} className="sub">
        <h3>{tie(h)}</h3>
        <ul className="names">
          {names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    ))}
    <p className="source">
      Sursa: <A href={REPORT_2026}>Raportul de activitate 2026</A>, 11 decembrie 2026, și <A href={SDL}>SDL 2023–2027</A>.
    </p>
  </Section>
)

const DECL = `${OFFICIAL}/declaratii-interese-2026/`
const TEAM = [
  ['Razmerita Ionut-Cosmin', 'Președinte și manager de proiect', 'DECLARATIE-INTERESE-CAMPIA-RAZMERITA_035533.pdf'],
  ['Vrabie Elena', 'Evaluator proiecte', 'DECLARATIE-INTERESE-CAMPIA-VRABIE_035513.pdf'],
  ['Cheles Narcisa Vasilica', 'Specialist relații publice', 'DECL-INTERESE-CHELES-TERASA_035804.pdf'],
  ['Zaval Cristian', 'Specialist relații publice', 'DECLARATIE-INTERESE-CAMPIA-ZAVAL_035505.pdf'],
  ['Anghel Monica', 'Secretar', 'DECLARATIE-INTERESE-CAMPIA-ANGHEL_035529.pdf'],
]

const Team = () => (
  <div className="team">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`${OFFICIAL}/images/razmerita-cosmin.jpg`} width={720} height={960} alt="Razmerita Ionut-Cosmin, președintele GAL" />
    <ul>
      {TEAM.map(([name, role, file]) => (
        <li key={name}>
          <h2>{name}</h2>
          <p>{role}</p>
          <p>
            <A href={DECL + file}>
              Declarație de interese<span className="hidden">, {name}</span>
            </A>
          </p>
        </li>
      ))}
    </ul>
  </div>
)

const POSTERS = [
  ['leader-2023-2027/ACTIVITATE-COPII-AN-II.jpeg', 1024, 1536, '„Sportul în școală”, 26 mai 2026, la școlile din Romanu și Gemenele'],
  ['images/TERASA.jpg', 940, 788, '„Bucuria copilăriei”, 15 decembrie 2025, ora 10:00, terenul de sport din Cazasu'],
  ['images/MECI-TERASA.jpg', 940, 788, 'Meci CS Râmnicelu – AS Gloria Movila Miresii, 5 octombrie 2025, ora 11:00, stadionul din Râmnicelu'],
] as const

const Posters = () => (
  <Section id="evenimente" heading="Evenimente pentru comunitate">
    <ul className="posters">
      {POSTERS.map(([src, w, h, text]) => (
        <li key={src}>
          <a href={`${OFFICIAL}/${src}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${OFFICIAL}/${src}`} width={w} height={h} alt={`Afiș: ${text}`} loading="lazy" />
          </a>
          <p>{tie(text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

const STEPS: [string, string][] = [
  ['Alegeți intervenția', 'Verificați în [Finanțări](/finantari) cine poate depune și ce cheltuieli sunt acceptate. Depuneți un singur proiect pe o intervenție, în aceeași sesiune.'],
  ['Așteptați anunțul de lansare', 'Trimestrele estimate sunt în [Calendar apeluri](/calendar-apeluri). Anunțul fixează zilele de depunere, suma maximă și punctajul minim.'],
  ['Citiți ghidul acelei sesiuni', 'Descărcați din pagina intervenției ghidul, cererea de finanțare și anexele. Verificați dacă există erate sau prelungiri.'],
  ['Pregătiți dosarul', 'Completați cererea și anexele. Documentele emise de solicitant poartă semnătură electronică bazată pe un certificat calificat.'],
  ['Depuneți online', 'Încărcați proiectul pe [gal.afir.ro](https://gal.afir.ro) până la termenul din anunț. Sesiunea se poate închide mai devreme, când proiectele ating 200% din alocare.'],
  ['Răspundeți la clarificări', 'Evaluarea durează cel mult 35 de zile calendaristice; GAL o poate prelungi printr-o notă. La o cerere de informații suplimentare aveți 5 zile calendaristice pentru răspuns.'],
  ['Urmăriți rezultatul', 'GAL publică un raport de selecție intermediar. Contestațiile se depun în 3 zile calendaristice, apoi raportul devine final. Proiectele selectate sunt transmise la AFIR.'],
]

const Steps = () => (
  <>
    <ol className="steps">
      {STEPS.map(([h, t]) => (
        <li key={h}>
          <h2>{h}</h2>
          <Prose body={[t]} />
        </li>
      ))}
    </ol>
    <p className="source">
      Sursa: anunțurile de apel și <a href="/ghiduri-de-finantare">ghidurile solicitantului</a> publicate în 2026. La fiecare apel, regulile din ghidul acelei
      sesiuni au prioritate.
    </p>
  </>
)

const News = async () => <DocList docs={await getNews()} />

const Contact = () => (
  <>
    <div className="contact">
      <section>
        <h2>Sediul administrativ</h2>
        <p>
          Str. Florilor nr. 14, sat Cazasu,
          <br />
          comuna Cazasu, județul Brăila
        </p>
        <p>
          <A href="https://www.google.com/maps/search/?api=1&query=Strada+Florilor+14%2C+Cazasu%2C+Br%C4%83ila">Caută adresa pe hartă</A>
        </p>
      </section>
      <section>
        <h2>Telefon și e-mail</h2>
        <p>
          <a className="contact__big" href={PHONE.href}>
            {PHONE.label}
          </a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </section>
      <section>
        <h2>Program cu publicul</h2>
        <p>Luni–vineri, 07:00–15:00</p>
        <p>Pentru întrebări despre apeluri, anunțurile din 2026 indică intervalul 07:00–11:00.</p>
      </section>
      <section>
        <h2>Sediul social</h2>
        <p>
          Str. Principală nr. 27, sat Traian,
          <br />
          comuna Traian, județul Brăila
        </p>
      </section>
    </div>
    <Missing text="adresa exactă a paginii de Facebook „GAL Terasa Brăilei”, menționată pe un afiș din 2026" />
  </>
)

export const VIEWS: Record<string, React.ComponentType> = {
  calendar: Calendar,
  calls: Calls,
  communes: Communes,
  contact: Contact,
  guides: Guides,
  interventions: Interventions,
  map: MapView,
  news: News,
  partners: Partners,
  posters: Posters,
  projects: Projects,
  reports: Reports,
  steps: Steps,
  team: Team,
}
