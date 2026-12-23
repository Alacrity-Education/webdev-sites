import type { Both } from '@/lib/i18n'

/** Source: https://www.favorittrans.ro/szolgaltatasok.php and /servicii.php */
export const SERVICES: Both<{ title: string; text?: string }[]> = {
  hu: [
    { title: 'Magánszemélyek, iskolák, egyesületek, cégek személyszállítása' },
    { title: 'Esküvői és rendezvényi személyszállítás' },
    { title: 'Reptéri és vasúti transzferek csoportoknak' },
    { title: 'Iskolai és felnőtt kirándulások' },
    {
      title: 'Szállás és program csoportoknak',
      text: 'Megrendelő által szervezett csoportoknak igény szerint szállást és programot is biztosítunk, külföldről érkezőknek is. Vállaljuk csoportok szervezését külföldről belföldre.',
    },
  ],
  ro: [
    { title: 'Transport pentru persoane particulare, școli, asociații și firme' },
    { title: 'Transport de persoane la nunți și manifestări' },
    { title: 'Transporturi la aeroport și la gara de tren' },
    { title: 'Excursii pentru elevi și adulți' },
    {
      title: 'Cazare și programe pentru grupuri',
      text: 'La cerere, asigurăm cazare și programe pentru grupurile organizate de client, inclusiv din străinătate. Organizăm și grupuri din străinătate în țară.',
    },
  ],
}
export const WELCOME: Both = {
  hu: 'Utazási irodák, iskolák, magánszemélyek jelentkezését várjuk.',
  ro: 'Așteptăm agenții de turism, școli și persoane particulare.',
}
