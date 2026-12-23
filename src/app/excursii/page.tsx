import type { Metadata } from 'next'

import { FACEBOOK, PHONE_TOURS, official } from '@content/company'
import { tours } from '@content/tours'
import { AskByMail, CallButton, Gap, PageHead, Picture, Source, Stops } from '@/components/Bits'

export const metadata: Metadata = { title: 'Excursii', description: 'Cinci trasee de excursie Viltrans, cu opririle lor: mănăstiri vâlcene, Transalpina, Transfăgărășan, Prislop, Sibiu și Alba Iulia. Rezervări la 0747 078 620.' }

export default function Page() {
  return (
    <>
      <PageHead
        title="Excursii"
        lead="Descoperă muntele pe Transfăgărășan și Transalpina, cetățile medievale din Sibiu și Alba Iulia, mormântul părintelui Arsenie Boca și mănăstirile din zona Horezu."
      />
      <div className="wrap section">
        <p className="buttons">
          <CallButton n={PHONE_TOURS}>Informații și rezervări:</CallButton>
          <AskByMail subject="Întrebare despre o excursie" lines={['Excursia', 'Data dorită', 'Numărul de persoane', 'Telefon']}>Întreabă prin e-mail</AskByMail>
        </p>
        <Gap>datele excursiilor, prețurile, durata și locul plecării. Până atunci, le afli la telefon.</Gap>
        <div className="tours">
          {tours.map((t) => (
            <article key={t.slug} id={t.slug}>
              <Picture photo={t.photo} />
              <div>
                <h2>{t.name}</h2>
                <Stops stops={t.stops} label={`Opririle excursiei ${t.name}`} />
              </div>
            </article>
          ))}
        </div>
        <p>Vezi <a href="/galeriefoto">fotografii din excursiile noastre</a> sau urmărește-ne pe <a href={FACEBOOK}>Facebook</a>.</p>
        <Source page={official.tours} />
      </div>
    </>
  )
}
