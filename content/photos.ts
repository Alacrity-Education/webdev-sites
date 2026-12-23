/** Photos linked from ferest.ro. `focus` is the part shown when CSS crops the picture. */
export type Photo = { url: string; width: number; height: number; alt: string; focus?: string }
const g = (path: string) => `https://ferest.ro/imagini_ws/${path}`

export const TRUCK: Photo = { url: g('header/ferest_header_02.jpg'), width: 1000, height: 180, alt: 'Camion roșu cu prelată „Ferest Logistics”, la rampa unui depozit', focus: '31% 50%' }
export const WAREHOUSE: Photo = { url: g('ferest_02.jpg'), width: 352, height: 137, alt: 'Paleți cu marfă înfoliată într-un depozit' }
export const TRADE_CENTER: Photo = { url: g('header/TCO.jpg'), width: 960, height: 708, alt: 'Clădirea Trade Center Oradea, cu fațadă albă din lamele și un leu metalic la intrare' }
export const LOUNGE: Photo = { url: g('header/tradecenter-oradea-02.jpg'), width: 900, height: 358, alt: 'Zonă de așteptare cu fotolii albastre în Trade Center Oradea' }
