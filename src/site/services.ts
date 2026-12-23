/** The services in the menu of https://www.rollserv.ro/, with the works listed under "Despre noi". */
export type Service = { id: string; title: string; href: string; short: string }
export const services: Service[] = [
  {
    id: 'reparatii',
    title: 'Reparații și întreținere',
    href: '/servicii#reparatii',
    short: 'Mecanică și electrică auto, diagnoză, geometrie direcție, aer condiționat.',
  },
  {
    id: 'tinichigerie',
    title: 'Tinichigerie',
    href: '/servicii#tinichigerie',
    short: 'Reparații de tinichigerie pentru turisme și redresări de șasie.',
  },
  {
    id: 'vopsitorie',
    title: 'Vopsitorie',
    href: '/servicii#vopsitorie',
    short: 'Vopsitorie auto și recondiționarea pieselor prin hidrotransfer.',
  },
  {
    id: 'itp',
    title: 'ITP',
    href: '/itp',
    short: 'Linie de inspecție tehnică periodică acreditată RAR.',
  },
  {
    id: 'tractari',
    title: 'Tractări auto',
    href: '/servicii#tractari',
    short: 'Intervenim în cel mai scurt timp posibil.',
  },
]
