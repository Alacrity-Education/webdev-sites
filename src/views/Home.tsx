import { EMAIL, PHONE } from '@content/company'
import { photos } from '@content/photos'
import { Mail, Pic, Sign, Tel } from '@/components/Bits'
import { MapView } from '@/components/MapView'
import { paths, tr, type Lang } from '@/site/lang'

export function Home({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const cards = [
    { photo: photos.magazin, title: t('Magazin piese auto', 'Auto parts store'), href: paths.shop[lang],
      text: t('Piese pentru camioane și semiremorci, de la furnizori cunoscuți din țară și din străinătate. Magazine în Arad și Deva.', 'Truck and trailer parts from well-known suppliers in Romania and abroad. Stores in Arad and Deva.') },
    { photo: photos.camera, title: t('Importator piese auto', 'Auto parts importer'), href: paths.importer[lang],
      text: t('Piese din import pentru punți și suprastructuri de semiremorci, vândute direct sau montate în service.', 'Imported parts for trailer axles and superstructures, sold directly or through our truck service.') },
    { photo: photos.vic2, title: 'Carrocerías Vic', href: paths.vic[lang],
      text: t('Cisterne pentru furaje și piese pentru ele, importate direct de la producătorul din Spania.', 'Feed tankers and tanker parts, imported directly from the maker in Spain.') },
  ]
  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <h1>{t('Transport, service și piese pentru camioane', 'Transportation, service and parts for trucks')}</h1>
          <p className="lead">{t('La Arad, din 1994: transport internațional de marfă, service pentru camioane și semiremorci, magazin propriu de piese.', 'In Arad, Romania, since 1994: international road freight, truck and trailer service, and our own parts store.')}</p>
        </div>
        <Pic photo={photos.sediu} lang={lang} eager className="hero-pic" />
      </section>
      <section className="signs wrap" aria-label={t('Telefoane directe', 'Direct phone numbers')}>
        <Sign desk="transport" lang={lang} link need />
        <Sign desk="service" lang={lang} link need />
        <Sign desk="parts" lang={lang} link need />
      </section>

      <section className="wrap band split">
        <div>
          <h2>{t('Service pentru camioane și semiremorci', 'Truck and trailer service')}</h2>
          <p>{t('Lucrăm la toate tipurile de semiremorci și capete tractoare. Magazinul propriu de piese scurtează timpul în care camionul stă.', 'We work on all types of trailers and tractor units. Our own parts store shortens the time a truck is off the road.')}</p>
          <ul className="ticks">
            {t(
              ['Diagnoză pentru camioane și semiremorci', 'Sisteme de frânare Wabco, Knorr‑Bremse, Haldex', 'Probleme mecanice și electrice', 'Climatizare, încălzitoare Eberspächer și Webasto', 'Tinichigerie și vopsitorie', 'Tahografe, test de frânare, test de suspensie'],
              ['Diagnosis for trucks and trailers', 'Wabco, Knorr‑Bremse and Haldex braking systems', 'Mechanical and electrical faults', 'Air conditioning, Eberspächer and Webasto heaters', 'Body and paint work', 'Tachographs, brake test, suspension test'],
            ).map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p><a className="btn btn-line" href={paths.service[lang]}>{t('Toate lucrările', 'All service work')}</a></p>
        </div>
        <Pic photo={photos.tablou} lang={lang} />
      </section>

      <section className="wrap band">
        <h2>{t('Piese auto', 'Auto parts')}</h2>
        <ul className="cards">
          {cards.map((c) => (
            <li key={c.href}>
              <Pic photo={c.photo} lang={lang} />
              <h3><a href={c.href}>{c.title}</a></h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="blue">
        <div className="wrap split">
          <Pic photo={photos.trei} lang={lang} />
          <div>
            <h2>{t('Transport internațional de marfă', 'International road freight')}</h2>
            <p>{t('Transportăm marfa în siguranță și punem preț pe seriozitate și punctualitate. Personalul specializat ține legătura permanent cu partenerii din țară și din străinătate.', 'We carry goods safely and value reliability and punctuality. Our specialised staff keep in constant touch with partners in Romania and abroad.')}</p>
            <p><a className="btn btn-white" href={paths.transport[lang]}>{t('Despre transport', 'About transportation')}</a></p>
          </div>
        </div>
      </section>

      <section className="wrap band split">
        <div>
          <h2>{t('Unde ne găsiți', 'Where to find us')}</h2>
          <p>{t('Sediul este lângă sensul giratoriu dintre Calea Radnei și șoseaua de centură, la ieșirea din Arad spre Deva.', 'Our building stands next to the roundabout where Calea Radnei meets the ring road, on the way out of Arad towards Deva.')}</p>
          <dl className="facts">
            <div><dt>Arad</dt><dd>{t('Calea Radnei nr. 292', 'Calea Radnei 292')}<br /><Tel n={PHONE} lang={lang} /><br /><Mail to={EMAIL} /></dd></div>
            <div><dt>{t('Magazin Deva', 'Deva store')}</dt><dd>{t('Calea Zarandului nr. 15a', 'Calea Zarandului 15a')}<br /><Tel n="0254 230 081" lang={lang} /></dd></div>
          </dl>
          <p>{t('Sunați înainte de a veni, ca să aflați programul.', 'Please call before you come, to check the opening hours.')}</p>
          <p><a className="btn btn-line" href={paths.contact[lang]}>{t('Toate contactele', 'All contacts')}</a></p>
        </div>
        <MapView lang={lang} />
      </section>
    </>
  )
}
