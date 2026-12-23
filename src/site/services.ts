import type { PhotoName } from './photos'

export type Service = {
  id: string
  title: string
  posts?: string
  intro?: string
  jobs?: string[]
  tools?: string[]
  photos: PhotoName[]
}
/** Lists from electrica.html, mecanica.html, directie.html, tinichigerie.html, vopsitorie.html and service-roti.html. */
export const services: Service[] = [
  {
    id: 'electrica',
    title: 'Electrică',
    posts: '1 post de lucru',
    jobs: [
      'Diagnoză computerizată',
      'Regenerare filtre de particule',
      'Rescriere soft (tuning)',
      'Igienizare instalații A.C.',
      'Încărcare instalație A.C. cu freon',
      'Montaj navigații și CD-playere auto',
      'Montaj instalații xenon',
      'Montaj lupe',
    ],
    tools: [
      'Diagnoză VAG 607',
      'Diagnoză LAUNCH 431',
      'Stație automată LAUNCH de încărcat instalații A.C.',
      'Stand LAUNCH de probat și curățat injectoare',
    ],
    photos: ['diagnoza'],
  },
  {
    id: 'mecanica',
    title: 'Mecanică',
    posts: '3 posturi de lucru',
    jobs: [
      'Montaj și recondiționare turbosuflante',
      'Rectificare discuri de frână pe autoturism',
      'Testare amortizoare și frâne',
      'Montaj scuturi metalice',
      'Montaj cârlige de tractare pentru remorci',
    ],
    tools: [
      '2 elevatoare electrohidraulice ROTARY',
      '1 elevator cu 4 coloane NUSSBAUM',
      'Cric hidraulic DRAPER pentru cutii de viteze',
    ],
    photos: ['mecanic-motor', 'mecanic-duba'],
  },
  {
    id: 'directie',
    title: 'Direcție',
    posts: '1 post de lucru',
    jobs: ['Reglaj computerizat al direcției, inclusiv pentru 4x4'],
    tools: ['Stand computerizat CEMB de reglat direcția, cu 4 capete Bluetooth'],
    photos: ['rampa-directie'],
  },
  {
    id: 'tinichigerie',
    title: 'Tinichigerie',
    posts: '2 posturi de lucru',
    tools: [
      'Stand COIRO de redresat caroserii, cu 6 rame și presă hidropneumatică',
      'Presă hidraulică pentru redresat lonjeroane',
      'Aparat de tăiat metal cu plasmă',
      'Aparate de sudură cu CO₂, electric și oxiacetilenă',
      'Aparat de sudură în puncte și ciocan dinamic',
      'Elevator cu două coloane',
    ],
    photos: ['fata-demontata'],
  },
  {
    id: 'vopsitorie',
    title: 'Vopsitorie',
    posts: '3 posturi de lucru',
    jobs: [
      'Vopsire totală cu vopsele speciale, pulberi diamantate și multicolore',
      'Recondiționare faruri: lăcuire la exterior, curățare la interior, înlocuire kit lupe și montaj kit xenon',
    ],
    tools: [
      'Cuptor de vopsit ATHENA, cu putere de exhaustare de 30.000 m³/h și injector pe gaz și combustibil lichid',
      'Zonă de pregătire cu exhaustare și perdele de izolant',
      'Lampă de uscare cu ultraviolete',
      'Braț cu aspirație pentru pregătire',
      'Compresor de aer cu șurub',
      'Laborator pentru prepararea vopselelor pe bază de apă MaxMeyer',
      'Pistoale de vopsit IWATA',
    ],
    photos: ['vopsitor-audi'],
  },
  {
    id: 'roti',
    title: 'Service roți',
    jobs: ['Echilibrat', 'Dejantat', 'Revopsire jante', 'Încărcare cu azot'],
    photos: [],
  },
]
export const itpTools = [
  'Stand de frâne NUSSBAUM',
  'Stand de suspensie și amortizoare NUSSBAUM',
  'Opacimetru',
  'Analizor de gaze',
  'Aparat de reglat faruri',
  'Stand cu talere pentru direcție',
]
