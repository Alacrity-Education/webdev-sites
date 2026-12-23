/** The 23 towns marked on the official coverage map, by county. The counties are those listed in the general terms.
 *  x, y: position on public/brand/judete.svg (OpenStreetMap). at: where the name goes. dx: moves the name sideways. lines: the name on two lines. big: named on phones too. */
export type Town = { name: string; x: number; y: number; at?: 'left' | 'above' | 'below'; big?: boolean; branch?: boolean; dx?: number; lines?: string[] }
export const counties: { name: string; towns: Town[] }[] = [
  { name: 'Alba', towns: [{ name: 'Alba Iulia', x: 534, y: 487 }, { name: 'Sebeș', x: 535, y: 513 }] },
  { name: 'Arad', towns: [{ name: 'Arad', x: 171, y: 462, big: true }] },
  { name: 'Bihor', towns: [{ name: 'Oradea', x: 269, y: 255, big: true }] },
  { name: 'Bistrița-Năsăud', towns: [{ name: 'Bistrița', x: 685, y: 237, big: true }] },
  { name: 'Brașov', towns: [{ name: 'Brașov', x: 865, y: 584, at: 'left', big: true }] },
  { name: 'Cluj', towns: [{ name: 'Cluj-Napoca', x: 538, y: 323, at: 'left', big: true, branch: true }, { name: 'Dej', x: 584, y: 235 }] },
  { name: 'Covasna', towns: [{ name: 'Sfântu Gheorghe', x: 893, y: 534, at: 'left' }] },
  { name: 'Harghita', towns: [{ name: 'Miercurea Ciuc', x: 896, y: 419, at: 'above', dx: -36 }, { name: 'Odorheiu Secuiesc', x: 814, y: 432, at: 'below', dx: 12, lines: ['Odorheiu', 'Secuiesc'] }] },
  { name: 'Hunedoara', towns: [{ name: 'Deva', x: 427, y: 531, big: true }, { name: 'Hunedoara', x: 428, y: 560 }] },
  { name: 'Maramureș', towns: [{ name: 'Baia Mare', x: 535, y: 112, big: true }] },
  { name: 'Mureș', towns: [{ name: 'Târgu Mureș', x: 695, y: 376, big: true }, { name: 'Reghin', x: 718, y: 321 }, { name: 'Sighișoara', x: 733, y: 452, at: 'above', dx: -16 }] },
  { name: 'Satu Mare', towns: [{ name: 'Satu Mare', x: 422, y: 80 }] },
  { name: 'Sălaj', towns: [{ name: 'Zalău', x: 452, y: 225 }] },
  { name: 'Sibiu', towns: [{ name: 'Sibiu', x: 629, y: 550, big: true }, { name: 'Mediaș', x: 661, y: 465, at: 'left' }] },
  { name: 'Timiș', towns: [{ name: 'Timișoara', x: 156, y: 560, at: 'below', big: true, branch: true }, { name: 'Lugoj', x: 266, y: 576 }] },
]
