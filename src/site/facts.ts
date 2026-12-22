import type { MenuItem, MenuLink } from './components/SiteMenu'

export const SITE_NAME = 'Centrul de Cultură și Artă „Tradiții Clujene”'
export const OFFICIAL = 'https://traditiiclujene.ro'
/** The day the official website was last read. */
export const CHECKED = '2026-12-22'

export const ADDRESS = 'Calea Dorobanților nr. 104, 400609 Cluj-⁠Napoca, județul Cluj'
export const MOBILE = { label: '0775 509 823', href: 'tel:+40775509823' }
export const LANDLINE = { label: '0264 597 781', href: 'tel:+40264597781' }
export const EMAIL = 'traditii@traditiiclujene.ro'
export const FACEBOOK = 'https://www.facebook.com/traditii'
export const INSTAGRAM = 'https://www.instagram.com/traditii_clujene/'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Calea+Doroban%C8%9Bilor+104%2C+Cluj-⁠Napoca'

const ext = (label: string, path: string): MenuLink => ({ label, href: `${OFFICIAL}${path}`, external: true })

export const MENU: MenuItem[] = [
  {
    label: 'Evenimente',
    children: [
      { label: 'Manifestări', href: '/evenimente' },
      { label: 'Expoziții', href: '/expozitii' },
      ext('Arhiva manifestărilor', '/nou/manifestari/'),
    ],
  },
  {
    label: 'Cercetare',
    children: [
      { label: 'Despre cercetare', href: '/cercetare' },
      { label: 'Pași prin timp', href: '/cercetare/pasi-prin-timp' },
      { label: 'Tradiții vii', href: '/cercetare/traditii-vii' },
      { label: 'Biserici de lemn clujene', href: '/cercetare/biserici-de-lemn' },
    ],
  },
  { label: 'Educație', href: '/educatie' },
  {
    label: 'Editura',
    children: [
      { label: 'Toate publicațiile', href: '/editura' },
      { label: 'Cărți și albume', href: '/editura/carti-si-albume' },
      { label: 'Periodice', href: '/editura/periodice' },
      { label: 'Audio', href: '/editura/audio' },
      { label: 'Video', href: '/editura/video' },
    ],
  },
  { label: 'Orchestra', href: '/orchestra' },
  {
    label: 'F-DE',
    children: [
      { label: 'Info F-DE', href: '/f-de' },
      { label: 'Albume F-DE', href: '/f-de#albume' },
      { label: 'Premiile F-DE', href: '/f-de#premii' },
    ],
  },
  {
    label: 'Despre noi',
    children: [
      { label: 'Despre noi', href: '/despre-noi' },
      { label: 'Contact', href: '/contact' },
      { label: 'Personal', href: '/despre-noi#personal' },
      { label: 'Anunțuri', href: '/anunturi' },
      { label: 'Declarații de avere și interese', href: '/informatii-publice#declaratii' },
      { label: 'Legislație și regulamente', href: '/informatii-publice#regulamente' },
      { label: 'Situații financiare', href: '/informatii-publice#situatii-financiare' },
      { label: 'Achiziții publice', href: '/informatii-publice#achizitii' },
      ext('Politica de confidențialitate', '/despre-noi/privacy-policy/'),
      ext('Arhiva 2010–2020', '/2010-2020/'),
    ],
  },
]
export const RADIO: MenuLink = { label: 'Radio', href: '/radio' }

export type Doc = { label: string; href: string; note?: string }
const doc = (label: string, path: string, note?: string): Doc => ({ label, href: `${OFFICIAL}${path}`, note })

export const REGULATIONS: Doc[] = [
  doc('Regulament de organizare și funcționare', '/wp-content/uploads/2026/09/ROF-CCA-Traditii-Clujene-cu-modificari-final-2.pdf', 'PDF, 2026'),
  doc('Regulament intern', '/wp-content/uploads/2026/09/ROI-CCATC.pdf', 'PDF, 2026'),
  doc('Codul de etică al personalului contractual', '/wp-content/uploads/2026/03/CODUL-DE-ETICA-AL-PERSONALULUI-CONTRACTUAL.pdf', 'PDF, 2026'),
  doc('Regulamentul oficial pentru publicul spectator', '/regulamentul-oficial-pentru-publicul-spectator/', 'Reguli de bază la evenimentele Centrului'),
  doc('Regulament pentru analiza proiectului de management', '/regulament-pentru-organizarea-si-desfasurarea-analizei-proiectului-de-management-pentru-asigurarea-managementului-la-centrul-de-cultura-si-arta-traditii-clujene/', '5 septembrie 2025'),
  doc('Organigrama, statul de funcții și regulamentul din 2024', '/2024-organigrama-statutul-de-functii-si-regulamentul-de-organizare-si-functionare-a-c-j-c-pc-t-cluj/', 'Hotărârea Consiliului Județean Cluj nr. 111 din 27 mai 2024'),
  doc('Plan de integritate', '/plan-de-integritate/', '21 martie 2022'),
  doc('Declarație privind asumarea agendei de integritate organizațională', '/declaratie-privind-asumarea-agendei-de-integriatate-organizationala/', '21 martie 2022'),
]
export const FINANCE: Doc[] = [
  doc('Salariile angajaților la 30 septembrie 2024', '/salariile-angajatilor-c-j-c-p-c-t-cluj-la-data-de-30-09-2024/', '20 noiembrie 2024'),
  doc('Salariile angajaților la 31 martie 2024', '/salariile-angajatilor-c-j-c-p-c-t-cluj-la-data-de-31-03-2024/', '19 aprilie 2024'),
  doc('Bugetul pe anul 2023', '/bugetul-pe-anul-2023/', '10 februarie 2023'),
  doc('Bugetul pe anul 2022', '/buget-2022/', '23 februarie 2022'),
  doc('Situații financiare la 31 decembrie 2021', '/situatii-financiare-la-data-de-31-12-2021/', '23 februarie 2022'),
  doc('Bugetul pe anul 2021', '/bugetul-pe-anul-2021/', '28 aprilie 2021'),
]
export const PURCHASES: Doc[] = [
  doc('Plan de achiziții publice 2026', '/plan-de-achizitii-publice-2026/', '16 iunie 2026'),
  doc('Solicitare de ofertă pentru proiectul „Mărișenii”', '/solicitare-oferta-de-pret-pentru-proiecul-marisenii-proiect-de-coeziune-locala-si-promovare-internationala-a-patrimoniului-cultural-imaterial-din-romania/', '10 aprilie 2023'),
]
export const USEFUL: Doc[] = [
  { label: 'E-consultare', href: 'https://e-consultare.gov.ro/', note: 'Consultări publice la nivel național' },
  { label: 'Centrul de resurse pentru guvernare deschisă', href: 'https://sgg.gov.ro/1/resurse-utile/', note: 'Secretariatul General al Guvernului' },
]

/** 2026 job announcements, one group for each post, newest step first. */
export const JOBS: { post: string; steps: Doc[] }[] = [
  {
    post: 'Îngrijitor (M)',
    steps: [
      doc('Anunț final, în urma refuzului primului candidat', '/anunt-final-post-ingrijitor-m-in-urma-refuzului-primului-candidat/', '2 decembrie 2026'),
      doc('Anunț final', '/anunt-final-post-vacant-ingrijitor-m/', '27 noiembrie 2026'),
      doc('Rezultatele interviului', '/anunt-rezultate-proba-interviu-ingrijitor-m/', '25 noiembrie 2026'),
      doc('Selecția pentru proba practică', '/anunt-selectie-proba-practica-ingrijitor-m-la-cca-tc/', '23 noiembrie 2026'),
      doc('Selecția dosarelor', '/anunt-selectie-dosare-post-ingrijitor-m/', '17 noiembrie 2026'),
      doc('Anunțul concursului', '/anunt-concurs-ingrijitor/', '3 noiembrie 2026'),
    ],
  },
  {
    post: 'Solist instrumentist – taragotist',
    steps: [
      doc('Rezultat final', '/anunt-rezultat-final-concurs-pentru-postul-de-solist-instrumentist-taragotist/', '13 noiembrie 2026'),
      doc('Selecția dosarelor', '/anunt-selectie-dosare-concurs-solist-instrumentist-taragotist/', '9 noiembrie 2026'),
    ],
  },
  {
    post: 'Economist specialist (S IA)',
    steps: [
      doc('Rezultat final', '/anunt-final-rezultat-concurs-economist-specialist-s-ia/', '9 noiembrie 2026'),
      doc('Erată la selecția dosarelor', '/erata-selectie-dosare-concurs-economist-specialist-s-ia/', '5 noiembrie 2026'),
      doc('Selecția dosarelor, al doilea anunț', '/anunt-selectie-dosare-concurs-economist-specialist-s-ia-2/', '5 noiembrie 2026'),
      doc('Selecția dosarelor', '/anunt-selectie-dosare-concurs-economist-specialist-s-ia/', '3 noiembrie 2026'),
      doc('Anunțul concursului', '/anunt-concurs-pentru-postul-contractual-de-economist-specialist-s-ia/', '16 octombrie 2026'),
    ],
  },
  {
    post: 'Consultant artistic (S I), examen de promovare',
    steps: [
      doc('Anunț examen', '/anunt-examen-promovare-consultant-artistic-si/', '9 noiembrie 2026'),
      doc('Rezultatele probei scrise', '/anunt-rezultate-proba-scrisa-promovare-post-consultant-artistic-s-i/', '4 noiembrie 2026'),
      doc('Anunț promovare', '/anunt-promovare-post-consultant-artistic-s1/', '2 noiembrie 2026'),
      doc('Organizarea examenului', '/anunt-privind-organizarea-examenului-de-promovare-consultant-artistic/', '20 octombrie 2026'),
    ],
  },
  {
    post: 'Consilier juridic (S I)',
    steps: [
      doc('Rezultat final', '/anunt-rezultat-final-ia-concursul-pentru-ocuparea-postului-de-consilier-juridic-si/', '23 octombrie 2026'),
      doc('Rezultatele interviului', '/rezultatele-probei-de-interviu-pentru-ocuparea-postului-vacant-de-consilier-juridic-si-la-ccatc/', '19 octombrie 2026'),
      doc('Proba scrisă', '/anunt-proba-scrisa-pentru-ocuparea-postului-de-consilier-juridic-s-1-ccatc/', '12 octombrie 2026'),
      doc('Selecția dosarelor', '/anunt-selectie-dosare-consilier-juridic/', '7 octombrie 2026'),
      doc('Anunțul concursului', '/anunt-concurs-pentru-post-contractual-de-consilier-juridic/', '16 septembrie 2026'),
    ],
  },
  {
    post: 'Referent de specialitate – economist (S I)',
    steps: [
      doc('Anunț final', '/anunt-final-postul-de-referent-de-specialitate-s-i/', '12 octombrie 2026'),
      doc('Rezultatele interviului', '/anunt-rezultate-proba-interviu-referent-de-specialitate/', '7 octombrie 2026'),
      doc('Rezultatele probei scrise', '/rezultatele-probei-scrise-concurs-pentru-ocuparea-postului-de-referent-de-specialitate-economist/', '1 octombrie 2026'),
      doc('Selecția dosarelor', '/rezultatele-selectiei-dosarelor-pentru-postul-de-referent-de-specialitate-economist-la-centrul-traditii-clujene/', '28 septembrie 2026'),
      doc('Anunțul concursului', '/anunt-concurs-pentru-postul-contractual-de-referent-de-specialitate-economist/', '15 septembrie 2026'),
    ],
  },
]

export const EXHIBITIONS: Doc[] = [
  doc('Satul văzut prin ochii elevilor', '/satul-vazut-prin-ochii-elevilor/', 'Artă plastică, decembrie 2024'),
  doc('Armenopolis în prag de sărbătoare', '/armenopolis-%c8%8bn-prag-de-sarbatoare/', 'Expoziție și colinde, decembrie 2024'),
  doc('F-DE 21', '/vernisaj-fde-21/', 'Fotografie etnografică, octombrie 2024'),
  doc('Vechi instalații și ateliere țărănești', '/expo-vechi-instalatii-si-ateliere-taranesti/', 'Iulie 2024'),
  doc('Etno Story', '/etono-story/', 'Fotografii din concursul F-DE, mai 2024'),
  doc('Icoana în pragul Învierii', '/icoana-in-pragul-invierii/', 'Icoane pe sticlă, aprilie 2024'),
  doc('El eterno pueblo rumano', '/traditii-clujene-in-diaspora-el-eterno-pueblo-rumano/', 'Fotografie etnografică în Spania, martie 2024'),
  doc('Port popular și interculturalitate', '/port-popular-si-interculturalitate/', 'Fotografie etnografică, ianuarie 2024'),
  doc('Studii și icoane închinate Praznicului Nașterii Domnului', '/studii-si-icoane-inchinate-praznicului-nasterii-domnului/', 'Decembrie 2023'),
  doc('F-DE la 20 de ani', '/expo-fde-la-20-de-ani/', 'Muzeul de Artă Cluj-⁠Napoca, noiembrie 2023'),
  doc('Bucovina magică', '/bucovina-magica/', 'Iulie 2023'),
  doc('Răstigniri', '/7704-2/', 'Pictură de Marcel Ghe. Muntean, aprilie 2023'),
  doc('Satul clujean în 10 obiceiuri', '/satul-clujean-in-10-obiceiuri-galerie-foto/', 'Expoziție în aer liber, septembrie 2022'),
  doc('Poftiți la masă!', '/poftiti-la-masa%ef%bf%bc/', 'Fotografii cu bucate tradiționale, iulie 2022'),
]
