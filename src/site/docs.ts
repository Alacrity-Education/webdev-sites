import { LIB } from './facts'

export type Doc = readonly [label: string, href: string, note?: string]
export type DocGroup = { id: string; title: string; items: Doc[] }

export const DOCS: DocGroup[] = [
  {
    id: 'informatii-de-interes-public',
    title: 'Informații de interes public',
    items: [
      ['Registrul bunurilor primite cu titlu gratuit', `${LIB}/registru-bunuri-titlu-gratuit-lq0mk4aa.jpg`, 'în activitățile de protocol'],
      ['Acord privind prelucrarea datelor cu caracter personal', `${LIB}/acord-gdpr-kt168qk9.pdf`],
      ['Regulament pentru evitarea situațiilor de pantouflage', `${LIB}/regulament-pantouflage-kx7dktki.pdf`, 'trecerea personalului contractual din sectorul public în cel privat'],
      ['Regulament privind voucherele de vacanță, 2026', `${LIB}/regulament-privind-vouchere-2026-mpkwchjh.pdf`],
      ['Regulament privind voucherele de vacanță, 2024', `${LIB}/regulament-acordare-vouchere-2024-ltmvwlqj.pdf`],
      ['Regulament privind conflictele de interese și incompatibilitățile', `${LIB}/conflicte2021-kx4husbc.pdf`],
      ['Raport privind aplicarea Legii 544/2001 în 2025', `${LIB}/REIL-544---2026-mkpfwo2j.pdf`],
      ['Raport privind aplicarea Legii 544/2001 în 2024', `${LIB}/raport-implementare-legea-544-2024-ma0wfbh7.pdf`],
      ['Raport privind aplicarea Legii 544/2001 în 2023', `${LIB}/raport-evaluare-implementare-lege-544-ltmwjme7.pdf`],
      ['Raport privind aplicarea Legii 544/2001 în 2022', `${LIB}/RAPORT-EVALUARE-2022-maz8vhv5.pdf`],
      ['Raport privind aplicarea Legii 544/2001 în 2021', `${LIB}/raport-liber-acces-la-informatii-publice-2021-cjcd-kz5at1ae.pdf`],
    ],
  },
  {
    id: 'liste-functii',
    title: 'Listele funcțiilor și salariilor de bază',
    items: [
      ['30 septembrie 2026', `${LIB}/Lista-functiilor---30-sept-2026-munqncdp.pdf`],
      ['31 martie 2026', `${LIB}/Lista-functiilor---publicata-in-30-martie-2026-mncuonz1.pdf`],
      ['30 septembrie 2025', `${LIB}/lista-functii-cjcd-30-septembrie-2025-mg653rr1.pdf`],
      ['31 martie 2025', `${LIB}/Lista-functiilor---publicata-in-31-martie-2025-m8wumgwa.pdf`],
      ['30 septembrie 2024', `${LIB}/lista-functii-cjcd-30-sept-2024-m1ovlp7h.pdf`],
      ['31 martie 2024', `${LIB}/lista-functii-31-martie-2024-lucipu0a.pdf`],
      ['30 septembrie 2023', `${LIB}/lista-functii-sept-2023-ln4i94ae.pdf`],
      ['31 martie 2023', `${LIB}/lista-functii-31-martie-2023-lg1tzri0.pdf`],
      ['30 septembrie 2022', `${LIB}/lista-functii-cjcd-30-sept-2022-l8or47yx.pdf`],
      ['31 martie 2022', `${LIB}/lista-functii-30-martie2022-2022-l1em6by4.pdf`],
      ['30 septembrie 2021', `${LIB}/lista-functii-30092021-ku6jq28e.pdf`],
      ['31 martie 2021', `${LIB}/lista-functii-martie-2021-kp82eqow.pdf`],
    ],
  },
  {
    id: 'buletinul-informativ',
    title: 'Buletinul informativ',
    items: [
      ['Regulamentul de organizare și funcționare', `${LIB}/ROF-CJCD-2024-mazb9hzo.pdf`, '2024'],
      ['Organigrama', `${LIB}/ORGANIGRAMA-mazca59p.jpg`, '2024'],
      ['Regulamentul de ordine interioară', `${LIB}/ROI-CJCD-2021-mazbajv5.pdf`, '2021'],
      ['Dispoziția de aprobare a regulamentului de ordine interioară', `${LIB}/DISPOZITIE-APROBARE-ROI-mazbb4m8.jpg`],
      ['Statul de funcții, 2025', `${LIB}/STAT-DE-FUNCTII-2-mazbcvuq.pdf`],
      ['Hotărârea de aprobare a statului de funcții, 2024', `${LIB}/STAT-DE-FUNCTII-mazbess5.jpg`],
      ['Lista funcțiilor la 31 martie 2025, conform Legii-cadru 153/2017', `${LIB}/LISTA-FUNCTII---31-MARTIE-2025-mazbg5t4.pdf`],
      ['Programul minimal de acțiuni culturale, 2025', `${LIB}/HOTARARE-PROGRAM-MINIMAL-mazbfjod.pdf`],
      ['Lista documentelor de interes public', `${LIB}/Lista-cu-documentele-de-interes-public-me8d5jum.pdf`],
    ],
  },
  {
    id: 'concursuri',
    title: 'Concursuri de angajare',
    items: [
      ['Rezultatul final', `${LIB}/rezultat-final-concurs-l0w8m9cz.pdf`, 'concurs consilier, 15 martie 2022, încheiat'],
      ['Rezultatul contestației', `${LIB}/rezultat-contestatie-l0w8l89y.pdf`],
      ['Rezultatul probei scrise', `${LIB}/rezultat-proba-scrisa-l0teh0ci.pdf`],
      ['Rezultatul selecției dosarelor', `${LIB}/rezultat-selectie-dosare-2022-l0ksrucu.pdf`],
      ['Anunțul concursului', `${LIB}/anunt2022-kzwbp6ri.pdf`],
    ],
  },
  {
    id: 'buget',
    title: 'Buget din toate sursele de venituri',
    items: [
      ['Execuția bugetară 2025', `${LIB}/EXECUTIE-CJCD-2025-mn2wkpe4.pdf`],
      ['Bugetul centralizat 2025', `${LIB}/BUGET-CENTRALIZAT-CJCD-2025-mn2wk8m9.pdf`],
    ],
  },
  {
    id: 'bilanturi',
    title: 'Bilanțuri contabile',
    items: [
      ['Bilanț 2025', `${LIB}/BILANT-CJCD-2025-mn2wfotp.pdf`],
    ],
  },
  {
    id: 'achizitii',
    title: 'Achiziții publice',
    items: [
      ['Artiști, Zilele Județului, 6–7 iunie 2026', `${LIB}/Artisti-6-7-iunie-2026-mosg7p0c.pdf`, 'anunț'],
      ['Scenotehnică, Zilele Județului, 5–7 iunie 2026', `${LIB}/Scenotehnica---5-7-iunie-2026-mosgxgcx.pdf`, 'anunț'],
      ['DJ, Zilele Județului, 5 iunie 2026', `${LIB}/DJ-5-iunie-2026-mp0sj1di.pdf`, 'anunț'],
      ['Oferta câștigătoare, artiști', `${LIB}/pv-oferte-mpz4bw7g.pdf`, 'proces-verbal, 2026'],
      ['Oferta câștigătoare, scenotehnică', `${LIB}/pv-scena-mpz4ghk2.jpeg`, 'proces-verbal, 2026'],
      ['Oferta câștigătoare, DJ', `${LIB}/pv-dj-mpz4h1ck.jpeg`, 'proces-verbal, 2026'],
      ['Anunț de participare, 2 iunie 2024', `${LIB}/Anunt-02062024-lsmz9875.pdf`],
      ['Anunț de participare, 1 iunie 2024', `${LIB}/Anunt-01062024-lsmz87jd.pdf`],
      ['Anunț de participare, 31 mai 2024', `${LIB}/anunt_31_mai_2024-lub55azj.pdf`],
      ['Lucrări de reparații', `${LIB}/lucrari-de-reparatii-lmzx7st6.pdf`, 'invitație'],
      ['Furnizare autoturism, 2022', `${LIB}/invitatie-participare-furnizare-autoturism-2022-l4sabrod.pdf`, 'invitație'],
      ['Evenimente culturale Peștera-Padina, 2022', `${LIB}/servicii-pestera-padina-2022-l3ibb8rg.pdf`, 'invitație'],
      ['Echipament de încălzire centrală', `${LIB}/incalzire-centrala-l2yqxg0z.pdf`, 'invitație'],
      ['Organizare de evenimente culturale, iunie 2022', `${LIB}/invitatie-participare-servicii-organizare-evenimente-culturale-iunie-2022-l2oo8fvq.pdf`, 'invitație'],
      ['Lucrări de renovare', `${LIB}/invitatie-participare-lucrari-renovare-kxgci1v0.pdf`, 'invitație'],
      ['Organizare de festivaluri', `${LIB}/invitatie-participare-servicii-organizare-festivaluri-krkm9c6n.pdf`, 'invitație'],
      ['Atribuirea contractului de servicii', `${LIB}/Invitatie-de-participare---Atribuire--contract-de-servicii-komrchiy.pdf`, 'invitație'],
    ],
  },
  {
    id: 'formulare-tip',
    title: 'Formulare tip',
    items: [
      ['Cerere de informații de interes public', `${LIB}/Model---Cerere-informatii-de-interes-public-maqngtq1.pdf`],
      ['Reclamație administrativă, răspuns negativ', `${LIB}/Model---Reclamatie-administrativa--primire-raspuns-negativ-maqpi92j.pdf`],
      ['Reclamație administrativă, întârzierea răspunsului', `${LIB}/Model---Reclamatie-administrativa-maqpixu1.pdf`],
    ],
  },
]

export const FUNDING: DocGroup[] = [
  {
    id: 'sesiunea-2026',
    title: 'Sesiunea 2026',
    items: [
      ['Rezultatul selecției', `${LIB}/rezultat-selectie-2026-msipc1dy.jpg`],
      ['Anunțul de participare', `${LIB}/anunt-participare-2026-mqz7p2ck.pdf`],
      ['Recrutarea evaluatorilor', `${LIB}/Anunt-public-de-recrutare-evaluatori-proiecte-culturale-2026-mqz7mw05.pdf`],
      ['Metodologia', `${LIB}/procedura-atribuire-2023-lhkb7zui.pdf`, 'aprobată în 2023; aceeași pentru sesiunile 2025 și 2026'],
      ['Documentația necesară, format .doc', `${LIB}/Documentatia-necesara-pentru-proiectele-depuse-in-vederea-obtinerii-de-finantari-nerambursabile-kosexp7u.doc`],
    ],
  },
  {
    id: 'rapoarte',
    title: 'Rapoarte anuale',
    items: [
      ['2025', `${LIB}/raport-2025-mw3k7ffb.jpg`],
      ['2024', `${LIB}/raport-2024-mw3k6pkm.jpg`],
      ['2023', `${LIB}/raport-2023-mw3k63mq.jpg`],
      ['2022', `${LIB}/raport-finantari-nerambursabile-2022-ld1c73bv.pdf`],
      ['2021', `${LIB}/raport_2021-kyu27o8q.jpg`],
    ],
  },
  {
    id: 'arhiva',
    title: 'Sesiunile anterioare',
    items: [
      ['2025: rezultatul selecției', `${LIB}/SelProjCult2025-maqq78hg.jpg`],
      ['2025: anunțul de participare', `${LIB}/Anunt-de-participare-sesiune-2025-m8zk1gex.pdf`],
      ['2025: recrutarea evaluatorilor', `${LIB}/Anunt-public-de-recrutare-evaluatori-proiecte-culturale-maci2my3.pdf`],
      ['2024: anunțul de atribuire', `${LIB}/anunt-atribuire-2024-lx36m7io.pdf`],
      ['2024: rezultatul selecției', `${LIB}/rez-sel-2024-mw3je31q.jpg`],
      ['2024: anunțul de participare', `${LIB}/anunt_participare_sesiunea_2024-lu6ojnw3.pdf`],
      ['2023: anunțul de atribuire', `${LIB}/Atribuire-2023-mwkkxnxe.jpg`],
      ['2023: rezultatul selecției', `${LIB}/rez-sel-2023-mw3jcsqp.jpg`],
      ['2023: anunțul de participare', `${LIB}/Anunt-de-participare----sesiunea-2023-lhka92yz.pdf`],
      ['2022: anunțul de atribuire', `${LIB}/Anunt-contracte-2022-mwkkdv8d.jpg`],
      ['2022: rezultatul selecției', `${LIB}/rezultat-selectie-oferte-culturale-2022-l1uhcfay.pdf`],
      ['2022: anunțul de participare', `${LIB}/anunt-finantare-nerambursabila-2022-l00nwtcs.pdf`],
      ['2022: metodologia', `${LIB}/metodologie-finantare-nerambursabila-2021-ko2j3mrk.pdf`],
      ['2021: rezultatul selecției', `${LIB}/rezultat-selectie-oferte-culturale-2021-kps8dkuv.pdf`],
      ['2021: anunțul de participare', `${LIB}/anunt-participare-finantare-nerambursabila-2021-ko2iz8te.pdf`],
    ],
  },
]
