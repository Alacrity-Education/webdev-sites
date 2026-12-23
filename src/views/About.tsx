import { companyPartners } from '@content/services'
import { photos } from '@content/photos'
import { Inner, Pic } from '@/components/Bits'
import { paths, tr, type Lang } from '@/site/lang'

export function About({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const years = [
    ['1994', t('Se înființează Manolo, la Arad.', 'Manolo is founded in Arad.')],
    [t('După doi ani', 'Two years later'), t('Se deschide punctul de lucru din Deva, mai aproape de unii dintre clienții principali.', 'A branch opens in Deva, closer to some of the main clients.')],
    ['2005', t('Se termină sediul din Zona Industrială Micălaca I Est.', 'The headquarters in the Micălaca I East industrial zone is completed.')],
  ]
  return (
    <Inner lang={lang} title={t('Despre noi', 'About us')}
      lead={t('Din 1994, Manolo oferă servicii competitive ca preț și calitate: transport, service și piese auto.', 'Since 1994 Manolo has offered transportation, truck service and parts, competitive in both price and quality.')}>
      <Pic photo={photos.sediu} lang={lang} eager className="wide" />
      <section className="split">
        <div>
          <h2>{t('Cum am crescut', 'How we grew')}</h2>
          <dl className="years">{years.map(([y, x]) => <div key={y}><dt>{y}</dt><dd>{x}</dd></div>)}</dl>
        </div>
        <div>
          <h2>{t('Principiile noastre', 'Our principles')}</h2>
          <ul className="ticks one">
            <li>{t('Clientul este mereu pe primul loc.', 'The client always comes first.')}</li>
            <li>{t('Garantăm satisfacția completă a fiecărui client.', 'We guarantee the complete satisfaction of each client.')}</li>
            <li>{t('Dezvoltăm continuu serviciile pe care le oferim.', 'We keep developing the services we offer.')}</li>
          </ul>
        </div>
      </section>
      <section className="split">
        <div>
          <h2>{t('Sediul din Arad', 'The site in Arad')}</h2>
          <p>{t('Sediul se întinde pe 7000 m², la intersecția șoselei Arad⁠–⁠Deva cu șoseaua de legătură Arad⁠–⁠Timișoara, lângă centura care duce spre șoseaua Arad⁠–⁠Oradea.', 'The site covers 7,000 m², where the Arad⁠–⁠Deva road meets the link road to Timișoara, next to the ring road that leads to the Arad⁠–⁠Oradea road.')}</p>
          <ul>
            <li>{t('Showroom cu suprafața desfășurată de 3000 m²: expoziție, vânzare și birouri', 'Showroom with 3,000 m² of floor area: exhibition, sales and offices')}</li>
            <li>{t('Platformă de 4000 m² pentru servicii, care se poate extinde până la 6000 m²', 'Service platform of 4,000 m², which can be extended to 6,000 m²')}</li>
            <li><a href={paths.service[lang]}>{t('Service', 'Truck service')}</a>{t(' echipat pentru majoritatea lucrărilor la semiremorci, punți, bascule și capete tractoare', ' equipped for most work on trailers, axles, tippers and tractor units')}</li>
            <li><a href={paths.shop[lang]}>{t('Magazin de piese auto', 'Auto parts store')}</a></li>
          </ul>
        </div>
        <Pic photo={photos.hol} lang={lang} />
      </section>
      <section>
        <h2>{t('Parteneri', 'Partners')}</h2>
        <p className="brands">{companyPartners.map((b) => <span key={b}>{b}</span>)}</p>
        <p>{t('Sunați ca să confirmați că lucrăm cu marca de care aveți nevoie.', 'Please call to confirm that we work with the make you need.')}</p>
      </section>
      <section>
        <h2>{t('De ce Manolo?', 'Why Manolo?')}</h2>
        <p>{t('Seriozitate, profesionalism, rapiditate, experiență, amabilitate, încredere, flexibilitate, stabilitate.', 'Seriousness, professionalism, swiftness, experience, kindness, trust, flexibility, stability.')}</p>
        <p className="buttons"><a className="btn" href={paths.contact[lang]}>Contact</a><a className="btn btn-line" href={paths.gallery[lang]}>{t('Galerie foto', 'Photo gallery')}</a></p>
      </section>
    </Inner>
  )
}
