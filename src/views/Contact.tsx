import { ACCOUNTS, FAX, MOBILE, OFFICE, PHONE, REG, REGISTERED, SWIFT, VAT } from '@content/company'
import { Gap, Mail, nb, PageHead, requestFields, requestHref, Rows, StreetMap, Tel } from '@/components/Bits'
import { type Lang, tr } from '@/site/pages'

export const Contact = ({ l }: { l: Lang }) => (
  <>
    <PageHead title="Contact Orion Logistics" lead={tr(l, 'Suntem la dispoziția dumneavoastră pentru orice servicii de logistică și transport, adaptate la particularitățile fiecărui lot de marfă în parte.', 'We are at your disposal for any transport and logistics services, adapted to the particularities of each shipment.')} />
    <div className="wrap two">
      <section aria-labelledby="date">
        <h2 id="date">{tr(l, 'Telefon și e-mail', 'Phone and e-mail')}</h2>
        <Rows rows={[
          [tr(l, 'Telefon', 'Phone'), <Tel key="t" n={PHONE} />],
          [tr(l, 'Mobil', 'Mobile'), <Tel key="m" n={MOBILE} />],
          ['E-mail', <Mail key="e" />],
          ['Fax', nb(FAX)],
        ]} />
        <Gap l={l}>{tr(l, 'Programul biroului. Sunați înainte de a veni.', 'Office hours. Please call before you visit.')}</Gap>
      </section>
      <section className="request" aria-labelledby="oferta">
        <h2 id="oferta">{tr(l, 'Cereți o ofertă', 'Request a quote')}</h2>
        <p>{tr(l, 'Scrieți-⁠ne pe scurt:', 'Tell us in short:')}</p>
        <ul>{requestFields[l].map((f) => <li key={f}>{f}</li>)}</ul>
        <a className="btn" href={requestHref(l)}>{tr(l, 'Scrieți un e-mail', 'Write an e-mail')}</a>
        <p>{tr(l, 'Vom reveni în cel mai scurt timp cu soluția optimă pentru transportul dumneavoastră.', 'We will return in the shortest time with the best solution for your cargo.')}</p>
      </section>
    </div>
    <section className="wrap section place" aria-labelledby="birou">
      <div>
        <h2 id="birou">{tr(l, 'Biroul nostru', 'Our office')}</h2>
        <address>{OFFICE[l].map((a) => <span key={a}>{a}</span>)}</address>
        <p>{tr(l, 'Aceasta este și adresa de corespondență.', 'This is also the correspondence address.')}</p>
      </div>
      <StreetMap l={l} />
    </section>
    <section className="band section" aria-labelledby="companie">
      <div className="wrap two">
        <div>
          <h2 id="companie">{tr(l, 'Detalii companie', 'Company details')}</h2>
          <Rows rows={[
            [tr(l, 'Nume firmă', 'Company name'), 'ORION LOGISTICS SRL'],
            [tr(l, 'Nr. Registrul Comerțului', 'Registration no.'), REG],
            [tr(l, 'Cod fiscal', 'VAT code'), VAT],
            [tr(l, 'Sediu social', 'Registered office'), REGISTERED[l]],
          ]} />
        </div>
        <div>
          <h2>{tr(l, 'Conturi bancare', 'Bank accounts')}</h2>
          <Rows rows={[
            [tr(l, 'Banca', 'Bank'), tr(l, 'Banca Transilvania, Sucursala Constanța', 'Banca Transilvania, Constanța branch')],
            ['Swift', SWIFT],
            ...ACCOUNTS.map(([c, n]) => [tr(l, `Cont ${c}`, `${c} account`), <span key={c} className="iban">{n}</span>] as const),
          ]} />
          <p>{tr(l, 'Confirmați contul prin telefon înainte de prima plată.', 'Please confirm the account by phone before your first payment.')}</p>
        </div>
      </div>
    </section>
  </>
)
