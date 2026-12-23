import { EMAIL_GROUPS, PHONES } from '@content/company'
import { photo } from '@content/photos'
import { SERVICES, WELCOME } from '@content/services'
import { Actions, Mail, PageHead, Picture, Tel } from '@/components/Bits'
import { PATHS, type Lang } from '@/lib/i18n'

const C = {
  hu: {
    title: 'Szolgáltatások',
    lead: 'Bel- és külföldi személyszállítás az Ön igényei szerint.',
    offer: 'Ajánlatkérés',
    offerText: 'Hívjon vagy írjon, és mondja el:',
    tell: ['honnan hová utaznak', 'melyik napon és mikor indulnak', 'hányan lesznek'],
    phones: 'Telefon',
    groups: 'Csoportszervezés',
    groupsText: 'Szállás, program és csoportok szervezése:',
    fleet: 'Nézze meg a járműveket',
    hour: 'óra',
  },
  ro: {
    title: 'Servicii',
    lead: 'Transport național și internațional de persoane conform nevoilor dvs.',
    offer: 'Cerere de ofertă',
    offerText: 'Sunați sau scrieți-ne și spuneți-ne:',
    tell: ['de unde și unde călătoriți', 'în ce zi și la ce oră plecați', 'câte persoane sunteți'],
    phones: 'Telefon',
    groups: 'Organizare grupuri',
    groupsText: 'Cazare, programe și organizare de grupuri:',
    fleet: 'Vedeți vehiculele',
    hour: 'h',
  },
} as const

export function Services({ lang }: { lang: Lang }) {
  const c = C[lang]
  return (
    <>
      <PageHead title={c.title}><p className="lead">{c.lead}</p></PageHead>
      <section className="wrap duo services">
        <div>
          <ul className="lines big">
            {SERVICES[lang].map((s) => (
              <li key={s.title}><h2>{s.title}</h2>{s.text && <p>{s.text}</p>}</li>
            ))}
          </ul>
          <p>{WELCOME[lang]}</p>
          <p className="more"><a href={PATHS.fleet[lang]}>{c.fleet}</a></p>
        </div>
        <div className="stack">
          <Picture photo={photo(4)} lang={lang} eager />
          <Picture photo={photo(9)} lang={lang} />
        </div>
      </section>
      <section className="section band">
        <div className="wrap duo">
          <div>
            <h2>{c.offer}</h2>
            <p>{c.offerText}</p>
            <ul className="dots">{c.tell.map((x) => <li key={x}>{x}</li>)}</ul>
            <Actions lang={lang} />
          </div>
          <div>
            <h2>{c.phones}</h2>
            <ul className="phones">
              {PHONES.map((p) => <li key={p.n}><Tel phone={p} /> <span className="nowrap">{p.hours} {c.hour}</span></li>)}
            </ul>
            <h3>{c.groups}</h3>
            <p>{c.groupsText} <Mail to={EMAIL_GROUPS} /></p>
          </div>
        </div>
      </section>
    </>
  )
}
