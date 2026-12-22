import { img } from './company'

/**
 * https://infraplan.ro/parteneri.html, in the order of the page. The page shows logos only.
 * `find` is a search in the list of works that gives at least one result.
 */
export type Client = { name: string; logo?: string; size?: [number, number]; work?: string; find?: string }
export const clients: Client[] = [
  { name: 'E.ON', logo: img('0,,10794~3779170,00.jpg'), size: [320, 320], work: 'Proiecte pentru rețele de distribuție', find: 'E.ON' },
  { name: 'GDF Suez', logo: img('GDF-SUEZ_logoRVB.jpg'), size: [2922, 916] },
  { name: 'Transgaz', logo: img('home-page2_01.jpg'), size: [209, 69], work: 'Protejarea conductelor de transport', find: 'Transgaz' },
  { name: 'Romgaz', logo: img('1262169541.jpg'), size: [1755, 1755], work: 'Lucrări pentru sucursala de înmagazinare Ploiești', find: 'Romgaz' },
  { name: 'Petrom', logo: img('4237.jpg'), size: [320, 240], work: 'Distribuții, colectoare și conducte', find: 'Petrom' },
  { name: 'Guvernul României' },
  { name: 'Acvatot', logo: img('acvatot.jpg'), size: [300, 150] },
  { name: 'Bricostore', logo: img('22487_front.jpg'), size: [110, 90], work: 'Centru comercial, șos. București-Ploiești', find: 'Bricostore' },
  { name: "Romedil '95 Construct", logo: img('romedillogo.gif'), size: [369, 81], work: 'Cartierul „Casa din Vis”, Tărtășești', find: 'Romedil' },
  { name: 'Romstal', logo: img('img_romstal1.jpg'), size: [150, 114], work: 'Seră în Pantelimon', find: 'Romstal' },
  { name: 'Dentaș', logo: img('1330609_DENLOGO-1.jpg'), size: [70, 70], work: 'Fabrica de cartonaje, Tărtășești', find: 'Dentaș' },
  { name: 'Heritage', logo: img('cmmvahkrzkcwzfe9.jpeg'), size: [200, 123], work: 'Restaurant, str. Polonă', find: 'Heritage' },
  { name: 'Hidrosib', logo: img('logo_hidrosib.gif'), size: [256, 51], work: 'Platformă industrială, Sibiu', find: 'Hidrosib' },
  { name: 'Caru’ cu bere', logo: img('eu12ade5ymf6tlrvmke9pq__.jpeg'), size: [200, 69], work: 'Restaurant, str. Stavropoleos', find: 'Caru’ cu bere' },
  { name: 'My Dream Residence', logo: img('sigla.gif'), size: [173, 153] },
  { name: 'Crugger Logistics', logo: img('Sigla-Crugger.jpg'), size: [216, 45] },
]
