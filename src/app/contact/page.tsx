import { Ext, PageHead, Photo, range, tel } from '@/components/Parts'
import { Today } from '@/components/Today'
import { getPhoto, getVisit } from '@/site/data'
import { ADDRESS, EMAIL, FACEBOOK, FAX, FULL_NAME, MAP, pageMeta, PHONES } from '@/site/meta'

export const generateMetadata = () => pageMeta('contact')

export default async function Page() {
  const [building, visit] = await Promise.all([getPhoto(3), getVisit()])
  return (
    <>
      <PageHead title="Contact" />
      <section className="section wrap split">
        <div>
          <h2>{FULL_NAME}</h2>
          <dl className="facts">
            <div><dt>Adresă</dt><dd>{ADDRESS}</dd></div>
            <div><dt>Telefon</dt><dd>{PHONES.map((p) => <a key={p} href={tel(p)}>{p}</a>)}</dd></div>
            <div><dt>Fax</dt><dd>{FAX}</dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
            <div><dt>Program</dt><dd>Marți–duminică, {range(['09:00', '17:00'])}</dd></div>
            <div><dt>Facebook</dt><dd><Ext href={FACEBOOK}>MuzeuMineralogie</Ext></dd></div>
          </dl>
          <Today hours={visit.hours} />
          <p className="actions">
            <Ext className="btn" href={MAP}>Deschideți harta</Ext>
            <a className="btn btn-line" href="/echipa">Echipa muzeului</a>
          </p>
        </div>
        <figure><Photo img={building} sizes="(min-width: 900px) 560px, 100vw" /><figcaption>Intrarea muzeului</figcaption></figure>
      </section>
    </>
  )
}
