import type { Metadata } from 'next'

import { DISPATCH, EASYAWB } from '@content/company'
import { Branches, Ext, Gap, Head, Mail, Source, telHref, TrackButton } from '@/components/Bits'
import { HolidaySchedule } from '@/components/HolidaySchedule'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Transilvania Post la Cluj-Napoca, str. Calea Baciului nr. 1-3, și la Timișoara, str. Stan Vidrighin nr. 18: telefoane, orar, e-mail.',
}

export default function Page() {
  return (
    <>
      <Head title="Contact" lead={<>Pentru o ridicare sau o ofertă, sunați ori scrieți la <Mail to={DISPATCH} />.</>}>
        <p className="buttons">
          <a className="btn" href={telHref('0734 440 550')}>Cluj: <span className="nowrap">0734 440 550</span></a>{' '}
          <a className="btn" href={telHref('0734 440 551')}>Timișoara: <span className="nowrap">0734 440 551</span></a>
        </p>
      </Head>
      <section className="wrap section">
        <Branches level={2} />
        <Source page="pagini/contact.html">Orarul obișnuit.</Source>
        <Gap>Ora până la care se poate comanda o ridicare în aceeași zi; dacă se lucrează sâmbăta; adresa din Sibiu, oraș pentru care firma anunță angajări.</Gap>
      </section>
      <div className="tint"><HolidaySchedule /></div>
      <section className="wrap section two">
        <div className="prose">
          <h2>Ați trimis deja?</h2>
          <p>Verificați expediția cu numărul scrisorii de transport.</p>
          <p className="buttons"><TrackButton /></p>
        </div>
        <div className="prose">
          <h2>Aveți cont?</h2>
          <p>Scrisorile de transport se fac în aplicația firmei. Accesul este permis doar utilizatorilor autorizați.</p>
          <p className="buttons"><Ext className="btn" href={EASYAWB}>Deschide EasyAWB</Ext></p>
        </div>
      </section>
    </>
  )
}
