export type Service = { id: string; title: string; short: string; items: string[] }

/** In the order of http://msamotors.ro/servicii/. Speed limiters come from the text of the home page. */
export const services: Service[] = [
  {
    id: 'tahografe',
    title: 'Tahografe',
    short: 'Verificări, montaj, reparații, piese și descărcări de carduri',
    items: [
      'Verificări pentru tahografe analogice, modulare și digitale',
      'Verificări și montaje pentru tahografe inteligente',
      'Montare tahografe digitale: Continental VDO, Siemens VDO, EFAS3, EFAS4',
      'Vânzare și service',
      'Reparații în garanție și post-garanție',
      'Descărcări de carduri de tahograf',
      'Vânzare de cititoare de carduri și tahografe',
      'Vânzare de piese de schimb pentru tahografe',
    ],
  },
  {
    id: 'limitatoare',
    title: 'Limitatoare de viteză',
    short: 'Montaj, verificare și service',
    items: ['Montaj', 'Verificare', 'Service'],
  },
  {
    id: 'incalzitoare',
    title: 'Încălzitoare de cabină',
    short: 'Tip Webasto și Eberspächer: vânzare, montaj și service',
    items: ['Încălzitoare staționare tip Webasto și Eberspächer', 'Vânzare', 'Montaj și service'],
  },
  {
    id: 'gps',
    title: 'Urmărire prin GPS',
    short: 'Echipamente, montaj și configurarea sistemului',
    items: [
      'Sistem de urmărire a mașinilor prin satelit',
      'Vânzare de echipamente',
      'Montaj, configurarea sistemului și service în garanție',
      'Metode de reducere a consumului de carburant cu ajutorul echipamentelor GPS',
    ],
  },
  {
    id: 'combustibil',
    title: 'Contorizarea combustibilului',
    short: 'Consumul arătat pe loc sau prin GPS',
    items: ['Sisteme care indică pe loc sau prin GPS consumul de combustibil', 'Vânzare, montaj și service în garanție'],
  },
  {
    id: 'statii-radio',
    title: 'Stații radio CB și accesorii',
    short: 'Vânzare și service',
    items: ['Vânzare și service', 'Microfoane, antene și alte accesorii'],
  },
  {
    id: 'aer-conditionat',
    title: 'Aer condiționat staționar',
    short: 'Vânzare și service',
    items: ['Vânzare și service'],
  },
]
