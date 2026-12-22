import { Ext, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Proiecte în parc', 'Proiecte de conservare, educație și turism derulate în Parcul Natural Porțile de Fier, din 2010 până în 2026.')

const P: { t: string; p: string; f: string; v?: string; d: string; u: string }[] = [
  { t: 'Liliecii din defilee: povești nocturne în arii naturale protejate', p: '16 aprilie – 15 septembrie 2026', f: 'Fundația pentru Parteneriat și MOL România, Programul Spații Verzi', v: '39.907,50 lei, finanțare solicitată', d: 'Coordonat de Centrul pentru Cercetarea și Conservarea Liliecilor, cu parcul și Parcul Național Defileul Jiului. A prevăzut excursii pentru elevi, ateliere pentru profesori și un colț interactiv despre lilieci în Centrul de Vizitare.', u: 'liliecii_din_defilee.html' },
  { t: 'De la mic la mare – împreună pentru natura Porților de Fier', p: 'aprilie – septembrie (anul nu este precizat pe pagină)', f: 'Fundația pentru Parteneriat și MOL România', v: '36.964,29 lei', d: 'Kituri de biodiversitate în curțile școlilor, măsuri împotriva mortalității animalelor pe șosele și infografice despre speciile protejate.', u: 'dlmlm.html' },
  { t: 'Măsuri active de protecție și conservare a biodiversității și peisajului', p: '14 mai 2019 – 13 mai 2023', f: 'Programul Operațional Infrastructură Mare 2014–2020', v: '19.436.019,90 lei', d: 'Realizat cu Universitatea din București: delimitarea zonelor de protecție integrală, măsuri pentru păsări, habitate prioritare, zone umede și mamifere mari.', u: 'POIM_2020.html' },
  { t: 'DiGiParks', p: '21 mai 2019 – 19 mai 2021', f: 'Interreg V-A România–Bulgaria', v: '419.379,44 euro', d: 'Produs turistic comun cu Parcul Natural Vrachanski Balkan din Bulgaria, cu digitizare 3D a siturilor naturale și culturale.', u: 'ROBG_2020.html' },
  { t: 'DaRe to Connect', p: '1 iunie 2018 – 31 mai 2021', f: 'Interreg, Programul Transnațional Dunărea', v: '2.086.654,10 euro, din care 148.271,60 euro pentru parc', d: 'Legarea siturilor Natura 2000 de-a lungul Coridorului Verde al Dunării.', u: 'proiect_Dare_to_connect_1.html' },
  { t: 'Măsuri de conservare a ecosistemelor de pădure și de zone umede (CONS ECO)', p: '30 iunie 2015 – 30 aprilie 2017', f: 'Mecanismul Financiar SEE 2009–2014, programul RO02', v: '1.926.163 euro', d: 'Beneficiar: administrația parcului.', u: 'proiecte_13.html' },
  { t: 'Improving the conservation status for the priority species and habitats in the Iron Gates wetlands', p: '1 septembrie 2011 – 15 decembrie 2015', f: 'LIFE+ Nature & Biodiversity', v: '1.272.540 euro', d: 'Specii și habitate prioritare din zonele umede. Coordonator: Agenția pentru Protecția Mediului Caraș-Severin.', u: 'proiecte_12.html' },
  { t: 'Integrated management of biological and landscape diversity (Carpați)', p: '1 ianuarie 2011 – 31 decembrie 2013', f: 'Programul South East Europe', v: '2.586.260 euro', d: 'Dezvoltare regională durabilă și conectivitate ecologică în Carpați. Coordonator: Parcul Național Piatra Craiului.', u: 'proiecte_11.html' },
  { t: 'Măsuri de îmbunătățire a managementului siturilor Natura 2000', p: '1 aprilie 2010 – 30 septembrie 2011', f: 'Uniunea Europeană, programul operațional sectorial, axa 4', v: '352.250 lei', d: 'Beneficiar: parcul.', u: 'proiecte_10.html' },
]

export default function Page() {
  return (
    <Pagina cale="/proiecte" titlu="Proiecte în parc" intro="Proiectele derulate pe teritoriul parcului, de la cel mai recent." sursa={[['Proiecte în parc', 'proiecte_APNPF.html']]}>
      <h2>Publicații</h2>
      <ul>
        <li><Ext href={of('PNPF_monografie_for_web.pdf')}>Monografia parcului, în română (PDF, 6,5 MB)</Ext></li>
        <li><Ext href={of('Monografie_EN.pdf')}>Monografia parcului, în engleză (PDF)</Ext></li>
        <li><Ext href={of('B.9.1_Ghid%20educational.PDF')}>Ghid educațional despre biodiversitate și peisaje (PDF, 97 MB)</Ext></li>
        <li><Ext href={of('Raport_final.pdf')}>Raport de bune practici în managementul ariilor protejate (PDF)</Ext></li>
        <li><Ext href={of('infografice2.html')}>Infografice despre speciile din parc</Ext></li>
        <li><Ext href={of('ROBG_rezultate.html')}>Rezultatele proiectului DiGiParks</Ext></li>
      </ul>
      <h2>Lista proiectelor</h2>
      <ul className="linkuri">
        {P.map((x) => (
          <li key={x.u}>
            <p className="data">{x.p}</p>
            <h3><Ext href={of(x.u)}>{x.t}</Ext></h3>
            <p>{x.d}</p>
            <p className="mic">Finanțare: {x.f}{x.v && `. Valoare: ${x.v}`}</p>
          </li>
        ))}
      </ul>
    </Pagina>
  )
}
