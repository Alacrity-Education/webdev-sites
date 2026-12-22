import React from 'react'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, READ } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta(
  '/regulament',
  'Regulament pentru public',
  'Regulile pentru publicul Teatrului „Alexandru Davila” Pitești: acces, retur, vârstă, facilități și ce este interzis în sală.',
)

const List = ({ items }: { items: string[] }) => (
  <ul className="list">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

export default function Page() {
  return (
    <>
      <PageHead title="Regulament pentru public">
        <p>Regulile publicate de teatru, pe scurt.</p>
        <p>
          <Ext href={`${OFFICIAL}/regulament_public/`}>Textul integral, pe site-{'\u2060'}ul oficial</Ext>
        </p>
      </PageHead>
      <Section title="Accesul în sală">
        <List
          items={[
            'Intrarea se face cu bilet sau invitație. Biletul este obligatoriu pentru fiecare persoană, indiferent de vârstă.',
            'După începerea spectacolului accesul nu este permis, iar biletul își pierde valabilitatea. La spectacolele cu pauză se poate intra în pauză.',
            'Biletul își pierde valabilitatea după ce spectatorul părăsește locația.',
            'Unele producții au restricții de vârstă, menționate pe afiș sau pe site. Organizatorii pot refuza accesul celor vizați.',
            'Verifică biletul când îl cumperi: reclamațiile ulterioare nu sunt luate în considerare.',
            'Teatrul poate limita numărul de bilete cumpărate de o persoană. Revânzarea pentru profit este interzisă.',
          ]}
        />
      </Section>
      <Section id="retur" title="Returul biletelor" tint>
        <List
          items={[
            'Biletele se pot returna doar în cazuri excepționale: spectacol anulat, reprogramat, decalat sau înlocuit.',
            'Banii se returnează prin metoda de plată folosită: online sau numerar, la casa de bilete.',
            'Biletele cumpărate de pe mystage.ro se returnează pe mystage.ro.',
            'Schimbarea unor actori, a decorului sau a costumelor nu dă dreptul la retur.',
          ]}
        />
        <p className="todo">
          <strong>De clarificat:</strong> pentru forță majoră, regulamentul spune într-un loc că banii nu se returnează, iar în
          alt loc că biletele pot fi rambursate sau reînnoite. Citit la {READ}.
        </p>
      </Section>
      <Section title="Facilități pentru persoanele cu dizabilități">
        <p>
          Copiii cu handicap (în limita vârstei cerute de eveniment) și adulții cu handicap grav și accentuat intră gratuit. Au
          nevoie de un bilet onorific, emis la casierie pe baza documentelor, în limita locurilor disponibile.
        </p>
      </Section>
      <Section title="În timpul spectacolului" tint>
        <p>
          Garderoba este gratuită. Prin prezența la spectacol, publicul acceptă să fie filmat sau fotografiat de persoanele
          autorizate de teatru, pentru promovare.
        </p>
        <h3>Sunt interzise</h3>
        <List
          items={[
            'fotografierea, filmarea și înregistrarea audio, fără acordul prealabil al conducerii;',
            'telefoanele mobile, pe toată durata spectacolului;',
            'fumatul, alimentele, băuturile colorate, carbogazoase sau alcoolice;',
            'accesul cu animale și accesul persoanelor în stare de ebrietate;',
            'lanternele laser, obiectele contondente sau ascuțite, substanțele toxice sau psihotrope și armele;',
            'aruncarea obiectelor în scenă sau în sală, comportamentul agresiv și limbajul vulgar;',
            'comerțul și distribuirea de materiale publicitare fără acordul scris al conducerii.',
          ]}
        />
      </Section>
    </>
  )
}
