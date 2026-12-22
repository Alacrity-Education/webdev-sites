/** "Servicii" at https://www.denafel.ro/?page_id=8: every item of the firm's list, in groups. Undated page. */
export const groups: { title: string; items: string[] }[] = [
  {
    title: 'Tahografe și limitatoare de viteză',
    items: [
      'Montare tahografe',
      'Montare limitatoare de viteză',
      'Verificări periodice pentru tahografe și limitatoare de viteză',
      'Reparații tahografe',
      'Calibrare tahografe analogice și digitale',
    ],
  },
  {
    title: 'Consumabile pentru tahograf',
    items: ['Diagrame și accesorii pentru tahograf', 'Role termosensibile pentru tahografe digitale'],
  },
  {
    title: 'Încălzitoare',
    items: ['Încălzitoare de cabină', 'Reparații încălzitoare, piese de schimb și accesorii'],
  },
  {
    title: 'Stații radio',
    items: [
      'Stații radio CB',
      'Antene pentru stații de 300 și 500 W, diverse modele',
      'Amplificatoare pentru stații AFU PA de 25 și 150 W',
    ],
  },
  {
    title: 'Alte dotări',
    items: ['Bandă reflectorizantă albă și galbenă', 'Echipament ADR', 'Accesorii diverse'],
  },
]
/** The intervals at https://www.denafel.ro/?page_id=7, in the firm's order within each group. Undated page. */
export const intervals: { title: string; rows: { what: string; every: string; note?: boolean }[] }[] = [
  {
    title: 'Transport de persoane',
    rows: [
      { what: 'Cel mult 8 locuri pe scaune, în afara locului conducătorului', every: '2 ani' },
      { what: 'Mai mult de 8 locuri pe scaune, în afara locului conducătorului', every: '6 luni', note: true },
      { what: 'Taxi, vehicule de închiriat și școală de șoferi', every: '6 luni', note: true },
      { what: 'Autovehicule speciale ambulanță', every: '1 an' },
    ],
  },
  {
    title: 'Transport de mărfuri',
    rows: [
      { what: 'Masă totală maximă autorizată peste 3.500 kg', every: '1 an' },
      { what: 'Cel puțin 4 roți și cel mult 3.500 kg, cu excepția tractoarelor', every: '1 an' },
    ],
  },
  {
    title: 'Remorci și semiremorci',
    rows: [
      { what: 'Peste 3.500 kg', every: '1 an' },
      { what: 'Cel mult 3.500 kg', every: '2 ani' },
      { what: 'Remorci și semiremorci apicole', every: '3 ani' },
    ],
  },
  {
    title: 'Motociclete și tractoare',
    rows: [
      { what: 'Motociclete, mopede, autovehicule cu 3 roți și cvadricicluri', every: '2 ani' },
      { what: 'Tractoare peste 3.500 kg', every: '1 an' },
      { what: 'Tractoare de cel mult 3.500 kg', every: '2 ani' },
    ],
  },
]
