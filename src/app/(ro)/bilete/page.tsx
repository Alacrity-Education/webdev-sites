import React from 'react'
import { pageMeta } from '@/site/meta'
import { EMAIL, MAP, OFFICIAL, PHONES, TICKETS } from '@/site/nav'
import { Ext, Fact, PageHead, Section, Todo } from '@/site/parts'

export const metadata = pageMeta(
  '/bilete',
  'Bilete și informații utile',
  'Bilete la Teatrul de Păpuși „Prichindel” Alba Iulia: prețuri, reduceri, casierie, cumpărare online și reguli la spectacol.',
)

export default function Tickets() {
  return (
    <>
      <PageHead title="Bilete și informații utile">
        <p>Online, pe Eventim, sau la casieria teatrului.</p>
        <p className="buttons">
          <Ext className="btn" href={TICKETS}>
            Cumpără pe Eventim
          </Ext>
        </p>
      </PageHead>
      <Section title="Prețuri">
        <dl className="prices">
          <Fact title="Copii și elevi">8 lei</Fact>
          <Fact title="Studenți și pensionari">15 lei</Fact>
          <Fact title="Adulți">35 de lei</Fact>
        </dl>
        <h3>Persoane cu dizabilități</h3>
        <ul className="list">
          <li>Copilul cu handicap și persoana care îl însoțește: gratuit.</li>
          <li>Adultul cu handicap grav și accentuat și persoana care îl însoțește: gratuit.</li>
          <li>Adultul cu handicap mediu și ușor: 15 lei.</li>
        </ul>
        <p>Aceste bilete se iau numai de la casieria teatrului, nu și online.</p>
        <p className="note">
          Prețuri publicate în ianuarie 2026 și folosite și la spectacolele din octombrie 2026. Sursa:{' '}
          <Ext href={`${OFFICIAL}informatii-utile-pentru-public/`}>informații utile pentru public</Ext>.
        </p>
      </Section>
      <Section title="De unde cumperi" tint>
        <dl className="facts">
          <Fact title="La casierie">
            De luni până vineri, între 9:00 și 14:00, la sediul teatrului,{' '}
            <Ext href={MAP}>str. Andrei Mureșanu nr.&nbsp;3</Ext>. Se plătește numai cu numerar.
          </Fact>
          <Fact title="Înainte de spectacol">
            Tot la casierie, cu 30 de minute înainte de începere, dacă au rămas locuri.
          </Fact>
          <Fact title="Online">
            Pe Eventim, în limita locurilor. Se adaugă o taxă de 2,5% din valoarea biletului și, dacă ceri livrare, 19
            lei pentru transport. La intrare arăți biletul tipărit sau pe telefon.
          </Fact>
        </dl>
        <Todo>
          dacă se pot rezerva locuri prin telefon sau e-mail și programul casieriei de sărbători. Teatrul publică doar
          cumpărarea biletelor. Pentru întrebări: <a href={PHONES[0]!.href}>{PHONES[0]!.label}</a>,{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </Todo>
      </Section>
      <Section title="Reguli la spectacol" id="reguli">
        <ul className="list">
          <li>Vino cu 15–20 de minute mai devreme. După începerea spectacolului nu se mai intră în sală.</li>
          <li>La spectacolele cu pauză se poate intra în pauză, dar locul de pe bilet se pierde.</li>
          <li>Fiecare spectator are biletul lui. Excepție fac evenimentele anunțate ca gratuite.</li>
          <li>Respectă vârsta recomandată a spectacolului.</li>
          <li>Telefoanele nu se folosesc în sală. Fotografiatul și filmatul cer acordul conducerii.</li>
          <li>Nu se mănâncă în sală. Sunt permise doar băuturi nealcoolice, în recipiente cu capac.</li>
          <li>Animalele de companie nu au acces.</li>
          <li>Spectatorii acceptă că pot fi fotografiați sau filmați de persoane autorizate de teatru.</li>
        </ul>
        <h3>Schimbări și rambursări</h3>
        <p>
          Biletele nu se schimbă și nu se returnează. Banii se dau înapoi numai în situații excepționale, precum anularea
          spectacolului, prin aceeași metodă prin care ai plătit; taxele suplimentare nu se returnează. Programul se poate
          modifica, iar schimbările sunt anunțate.
        </p>
        <Todo>accesul cu scaun rulant sau cărucior și parcarea.</Todo>
      </Section>
    </>
  )
}
