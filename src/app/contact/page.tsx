import { Hours } from '@/components/Hours'
import { BoxOffice } from '@/components/Next'
import { Ext, PageHead, Photo } from '@/components/Parts'
import { EMAIL, FACEBOOK, FULL_NAME, MAP, PHONES, TIKTOK } from '@/site/links'
import { page } from '@/site/meta'
import { buildTime } from '@/site/time'

export const metadata = page('Contact', 'Adresa, telefoanele, e-mailul și programul casei de bilete ale Teatrului Luceafărul Iași, str. Grigore Ureche nr. 5.')

const BUILDING = {
  url: 'https://luceafarul-theatre.ro/wp-content/uploads/2026/10/teatrul_luceafarul_iasi_festivalul_international_publicul_tanar_2026_bilete_locuri.jpg',
  width: 690,
  height: 424,
  alt: 'Clădirea teatrului, cu flori pe trepte și bannere de festival pe fațadă',
}

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead={FULL_NAME} />
      <div className="wrap section split">
        <section>
          <dl className="contact">
            <div><dt>Adresa</dt><dd>Str. Grigore Ureche nr. 5, Iași<br /><Ext href={MAP}>Locul pe hartă</Ext></dd></div>
            <div><dt>Telefon / fax</dt><dd>{PHONES.map((p) => <a key={p} href={`tel:+4${p.replace(/ /g, '')}`}>{p}</a>)}</dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
            <div><dt>Rețele sociale</dt><dd><Ext href={FACEBOOK}>Facebook</Ext><Ext href={TIKTOK}>TikTok</Ext></dd></div>
          </dl>
        </section>
        <Photo photo={BUILDING} eager />
      </div>
      <div className="tint">
        <div className="wrap section split">
          <section>
            <h2>Casa de bilete</h2>
            <BoxOffice built={buildTime()} />
            <Hours />
            <p className="hours-note">De confirmat duminica: 9–18:30 este pe pagina oficială Bilete (9 octombrie 2026), iar pagina Contact (28 octombrie 2025) dă 10–13 și 16–19.</p>
            <p><a href="/bilete">Prețuri și bilete online</a></p>
          </section>
          <section>
            <h2>Instituția</h2>
            <dl className="contact">
              <div><dt>Manager</dt><dd>Oltița Cîntec, teatrolog</dd></div>
              <div><dt>Fondat</dt><dd>1950</dd></div>
              <div><dt>Finanțator</dt><dd>Consiliul Județean Iași</dd></div>
            </dl>
          </section>
        </div>
      </div>
    </>
  )
}
