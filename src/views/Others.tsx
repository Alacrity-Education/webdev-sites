import info from '@content/info.json'

import { Card } from '@/components/Card'
import { Portrait } from '@/components/Img'
import { Ext, PageHead, Placeholder } from '@/components/Parts'
import { href, MAP, OFFICIAL, UPLOADS, type Lang } from '@/site/routes'
import { t } from '@/site/strings'

import { Announcements } from './News'

export function Projects({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const base = `${OFFICIAL}/proiecte-culturale/festivalul-international-iubiti-muzica-romaneasca`
  const pic = (path: string) => <img src={UPLOADS + path} width={768} height={505} loading="lazy" decoding="async" alt="" />
  return (
    <>
      <PageHead title={t(lang).nav.projects}
        lead={ro ? 'Festivalul internațional „Iubiți muzica românească!”, proiect cultural co-finanțat de Administrația Fondului Cultural Național.' : 'The international festival “Iubiți muzica românească!” (“Love Romanian Music!”), a cultural project co-funded by the Administration of the National Cultural Fund.'} />
      <section className="wrap section">
        <h2 className="sr">{ro ? 'Edițiile festivalului' : 'Festival editions'}</h2>
        <ul className="cards cards-2">
          <Card href={`${base}-2019/`} external={t(lang).external} title={ro ? 'Ediția a III-a, 2019' : 'Third edition, 2019'} image={pic('2019/07/festivalul-international-iubiti-muzica-romaneasca-2019-768x505.jpg')}>
            <p>{ro ? 'O invitație „spre cunoaștere, spre uimire, chiar spre contrarietate”. Muzica a primit replicile picturii, literaturii și dansului, cu „Rapsozii Zarandului”, actorul Cristian Iacob și muzicienii de jazz Nicolas Simion și Antonis Anissegos.' : 'An invitation to discovery and surprise, where music met painting, literature and dance, with “Rapsozii Zarandului”, the actor Cristian Iacob and the jazz musicians Nicolas Simion and Antonis Anissegos.'}</p>
            <p className="quiet">{ro ? 'Palatul Cultural, Sala Regele Ferdinand, Galeria Delta, Scena Marionete a Teatrului Clasic „Ioan Slavici” și Casa de cultură din Pecica.' : 'Palace of Culture, Regele Ferdinand Hall, Delta Gallery, the puppet stage of the “Ioan Slavici” Classical Theatre and the house of culture in Pecica.'}</p>
          </Card>
          <Card href={`${base}/`} external={t(lang).external} title={ro ? 'Ediția din 2017' : 'The 2017 edition'} image={pic('2017/08/festivalul-international-iubiti-muzica-romaneasca-768x505.png')}>
            <p>{ro ? 'Opt zile de muzică cultă românească. Lucrări ale compozitorilor români din toate timpurile, mai ales ale celor actuali, alături de poezie, teatru și film, sonorități electronice și piese în primă audiție mondială.' : 'Eight days of Romanian art music. Works by Romanian composers of all times, above all those of today, next to poetry, theatre and film, electronic sounds and world premieres.'}</p>
          </Card>
        </ul>
        <Placeholder>{ro ? 'De completat de Filarmonică: următoarele festivaluri și proiecte culturale.' : 'To be completed by the Philharmonic: upcoming festivals and cultural projects.'}</Placeholder>
        <p className="after"><Ext to={`${OFFICIAL}/categorie-evenimente/festivaluri/`} lang={lang}>{ro ? 'Arhiva festivalurilor' : 'Festival archive'}</Ext></p>
      </section>
    </>
  )
}

export function Education({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead title={t(lang).nav.education}
        image={<Portrait name="negrea-monica-site" sizes="(min-width: 900px) 36rem, 100vw" alt={ro ? 'Negrea Monica, violistă în orchestra simfonică, cu instrumentul în sala de concerte' : 'Monica Negrea, viola player in the symphony orchestra, with her instrument in the concert hall'} />}
        lead={ro ? 'Programe muzicale prin care copiii și elevii de toate vârstele pot explora lumea muzicală în toată frumusețea ei.' : 'Musical programmes through which children and students of all ages can explore the world of music in its full beauty.'}>
        <p>{ro ? 'Sunt pentru cei mici și pentru „cei mari” deopotrivă și nu cer o cunoaștere prealabilă a muzicii clasice.' : 'They are made for the little ones and the “grown-ups” alike, and need no previous knowledge of classical music.'}</p>
      </PageHead>
      <section className="wrap section">
        <h2>{ro ? 'Ce puteți alege' : 'What we offer'}</h2>
        <ul className="cards">
          <Card title={ro ? 'Programe pentru familie' : 'Family programmes'}><p>{ro ? 'Concerte de Crăciun, de Paște, de 1 Iunie și evenimente speciale pe parcursul anului. Repertoriul este ales pentru un public de vârste diverse, cu opere celebre ale compozitorilor clasici.' : 'Concerts at Christmas, Easter and on Children’s Day, and special events throughout the year. The music is chosen for all ages, with famous works by classical composers.'}</p></Card>
          <Card title={ro ? 'Concerte educative' : 'Educational concerts'}><p>{ro ? 'Pregătite periodic cu școlile și liceele din Arad. Elevii se familiarizează cu lucrările și noțiunile de la orele de muzică și intră în contact cu lumea artistică.' : 'Held periodically with the schools and high schools of Arad. Students meet the works and ideas from their music classes, and the artistic world itself.'}</p></Card>
          <Card title={ro ? 'Susținem tinerii artiști' : 'We support young artists'}><p>{ro ? 'Workshop-uri, spectacole și concursuri pe tot parcursul anului, în colaborare cu artiștii tineri, elevii și studenții instituțiilor de profil artistic, sau dedicate lor.' : 'Workshops, performances and competitions all year round, with or for young artists and students of arts schools.'}</p></Card>
        </ul>
        <Placeholder>{ro ? 'De completat de Filarmonică: datele următoarelor concerte educative și cum se înscrie o clasă.' : 'To be completed by the Philharmonic: dates of the next educational concerts and how a class can book.'}</Placeholder>
      </section>
      <section className="tint">
        <div className="wrap halves">
          <div>
            <h2>{ro ? 'De ce muzica' : 'Why music'}</h2>
            <p>{ro ? 'Credem în potențialul muzicii clasice de a-⁠și influența în mod pozitiv publicul de toate vârstele. Muzica e parte esențială a unei educații care încurajează curiozitatea, creativitatea, descoperirea.' : 'We believe in the positive influence of classical music on people of all ages. Music is an essential part of an education that encourages curiosity, creativity and discovery.'}</p>
          </div>
          <div>
            <h2>{ro ? 'Mai multe informații' : 'More information'}</h2>
            <p>{ro ? 'Întrebați-⁠ne despre programele educative actuale sau viitoare: ' : 'Ask us about current and future educational programmes: '}<a href="mailto:office@filarmonicaarad.ro">office@filarmonicaarad.ro</a>, <a href="tel:+40730643696">0730 643 696</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export function Info({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead title={t(lang).nav.info} lead={ro ? 'Anunțurile și documentele publicate de Filarmonica Arad, instituție publică de cultură în subordinea Consiliului Local al Municipiului Arad.' : 'Notices and documents published by the Arad Philharmonic, a public cultural institution under the Local Council of Arad. The documents are in Romanian.'} />
      <section className="wrap section">
        <h2>{ro ? 'Anunțuri recente' : 'Recent notices'}</h2>
        <Announcements lang={lang} limit={3} />
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Documente' : 'Documents'}</h2>
        <div className="docs">
          {info.map((g) => (
            <section key={g.id} id={g.id}>
              <h3>{g[lang]}</h3>
              <ul>{g.links.map((l) => <li key={l[2]}><Ext to={l[2]} lang={lang}>{l[ro ? 0 : 1]}</Ext></li>)}</ul>
            </section>
          ))}
        </div>
        <p className="after"><Ext to={`${OFFICIAL}/informatii-publice/`} lang={lang}>{ro ? 'Lista completă, cu documentele din anii anteriori' : 'The full list, with documents from earlier years'}</Ext></p>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>{ro ? 'Rezervare spații' : 'Venue hire'}</h2>
          <p>{ro ? 'Sala de concerte se rezervă pentru evenimente, iar foyerul, pentru ședințe foto.' : 'The concert hall can be booked for events, and the foyer for photo sessions.'}</p>
          <p className="actions"><a className="btn" href={href('hire', lang)}>{ro ? 'Cum rezervați' : 'How to book'}</a></p>
        </div>
      </section>
    </>
  )
}

export function Hire({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const U = `${UPLOADS}2025/10/`
  const mail = <a href="mailto:office@filarmonicaarad.ro">office@filarmonicaarad.ro</a>
  return (
    <>
      <PageHead title={t(lang).nav.hire} trail={<a href={href('info', lang)}>{t(lang).nav.info}</a>}
        lead={ro ? 'Sala de concerte și foyerul Palatului Cultural din Arad, sediul Filarmonicii.' : 'The concert hall and the foyer of the Palace of Culture in Arad, home of the Philharmonic.'} />
      <div className="wrap section halves">
        <section>
          <h2>{ro ? 'Sala de concerte' : 'Concert hall'}</h2>
          <ol className="steps">
            <li>{ro ? <>Completați cererea și depuneți-⁠o la registratura Filarmonicii sau trimiteți-⁠o la {mail}.</> : <>Fill in the request and hand it in at the Philharmonic’s registry or send it to {mail}.</>}</li>
            <li>{ro ? 'Atașați copia actului de înregistrare la Registrul Comerțului (SRL, PFA, II, IF) sau copia CIF (asociații) și acordul privind prelucrarea datelor.' : 'Attach a copy of the trade register certificate (companies and sole traders) or of the tax registration certificate (associations), and the data processing consent.'}</li>
            <li>{ro ? 'Pe baza cererii aprobate se întocmesc contractul și factura.' : 'Once the request is approved you receive a contract and an invoice.'}</li>
            <li>{ro ? 'Plătiți prin virament cu cel puțin 4 zile lucrătoare înainte de eveniment.' : 'Pay by bank transfer at least 4 working days before the event.'}</li>
          </ol>
          <p><Ext to={`${U}Cerere-rezervare-sala-concerte.pdf`} lang={lang}>{ro ? 'Cerere de rezervare a sălii (PDF)' : 'Hall booking request (PDF, in Romanian)'}</Ext></p>
          <Placeholder>{ro ? 'De completat de Filarmonică: tariful de închiriere și numărul de locuri al sălii.' : 'To be completed by the Philharmonic: the hire fee and the capacity of the hall.'}</Placeholder>
        </section>
        <section>
          <h2>{ro ? 'Ședințe foto în foyer' : 'Photo sessions in the foyer'}</h2>
          <p className="price">200 lei/{ro ? 'oră' : 'hour'}</p>
          <ol className="steps">
            <li>{ro ? <>Depuneți cererea la registratură sau trimiteți-⁠o la {mail}. Menționați numărul de ore.</> : <>Hand in the request at the registry or send it to {mail}. State the number of hours.</>}</li>
            <li>{ro ? 'Atașați copia actului de identitate (persoane fizice) sau a actului de înregistrare ori CIF (persoane juridice) și acordul privind prelucrarea datelor.' : 'Attach a copy of your identity card (individuals) or of the registration certificate (organisations), and the data processing consent.'}</li>
            <li>{ro ? 'Plătiți factura prin virament cu cel puțin 2 zile lucrătoare înainte.' : 'Pay the invoice by bank transfer at least 2 working days before.'}</li>
          </ol>
          <ul className="plain after">
            <li><Ext to={`${U}Cerere-foyer-pentru-s%CC%A6edint%CC%A6e-foto-persoane-fizice.pdf`} lang={lang}>{ro ? 'Cerere pentru persoane fizice (PDF)' : 'Request for individuals (PDF, in Romanian)'}</Ext></li>
            <li><Ext to={`${U}Cerere-foyer-pentru-s%CC%A6edint%CC%A6e-foto-persoane-juridice.pdf`} lang={lang}>{ro ? 'Cerere pentru persoane juridice (PDF)' : 'Request for organisations (PDF, in Romanian)'}</Ext></li>
          </ul>
        </section>
      </div>
      <p className="wrap section"><Ext to={`${UPLOADS}2025/11/Declaratie_prelucrarea_date_Directiva_26112020.pdf`} lang={lang}>{ro ? 'Acord privind prelucrarea datelor cu caracter personal (PDF), de atașat la orice cerere' : 'Personal data processing consent (PDF, in Romanian), to be attached to every request'}</Ext></p>
    </>
  )
}

export function Contact({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const desks: [string, string, string?, string?][] = [
    [ro ? 'Secretariat' : 'Office', ro ? 'Informații generale, cereri, rezervări de spații' : 'General information, requests, venue hire', 'office@filarmonicaarad.ro', '0730 643 696'],
    [ro ? 'Casierie' : 'Box office', ro ? 'Bilete și abonamente' : 'Tickets and subscriptions', undefined, '0730 643 695'],
    [ro ? 'Compartiment artistic' : 'Artistic department', '', 'artistic@filarmonicaarad.ro'],
    [ro ? 'Contabilitate' : 'Accounting', '', 'contabilitate@filarmonicaarad.ro'],
    [ro ? 'Administrativ' : 'Administration', '', 'administrativ@filarmonicaarad.ro'],
  ]
  return (
    <>
      <PageHead title="Contact"
        lead={ro ? 'Aveți întrebări, idei sau sugestii? Scrieți-⁠ne și vă vom răspunde în scurt timp.' : 'Do you have questions, ideas or suggestions? Write to us and we will answer shortly.'} />
      <div className="wrap section halves">
        <section>
          <h2>{ro ? 'Telefon și e-mail' : 'Phone and e-mail'}</h2>
          <dl className="facts">
            {desks.map(([name, what, mail, tel]) => (
              <div key={name}><dt>{name}</dt>{what && <dd>{what}</dd>}{tel && <dd><a href={`tel:+4${tel.replace(/ /g, '')}`}>{tel}</a></dd>}{mail && <dd><a href={`mailto:${mail}`}>{mail}</a></dd>}</div>
            ))}
          </dl>
        </section>
        <section>
          <h2>{ro ? 'Adresa' : 'Address'}</h2>
          <p>Filarmonica Arad, Palatul Cultural<br />Piața George Enescu nr. 1<br />317323 Arad, România</p>
          <p><Ext to={MAP} lang={lang}>{ro ? 'Palatul Cultural pe hartă' : 'The Palace of Culture on the map'}</Ext></p>
          <h2 id="petitii">{ro ? 'Sesizări, petiții, reclamații' : 'Petitions and complaints'}</h2>
          <p>{ro ? 'Petițiile se trimit online, prin formularul de pe site-ul oficial.' : 'Petitions are sent online, through the form on the official website.'}</p>
          <p className="actions"><a className="btn" href={`${OFFICIAL}/contact/`} rel="noopener">{ro ? 'Deschide formularul oficial' : 'Open the official form'}<span className="sr"> {t(lang).external}</span></a></p>
          <Placeholder>{ro ? 'De completat de Filarmonică: programul secretariatului, parcare și transport public.' : 'To be completed by the Philharmonic: office hours, parking and public transport.'}</Placeholder>
        </section>
      </div>
    </>
  )
}
