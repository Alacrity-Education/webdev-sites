import type { Text } from '@/site/routes'

/** The oils, batteries and accessory categories listed on the official site. `path` follows /service-accesorii/. */
export const oils: { group: Text; list: string[] }[] = [
  { group: { ro: 'Motoare de autoturisme', hu: 'Motorolaj személyautókhoz' }, list: ['Exeo 5W30', 'Exeo „GM” 5W-30', 'Exeo LL 5W30', 'Exeo 5W40', 'Exeo 5W40 TDI', 'Celera 10W40', 'Celera 10W40 TD', 'Prior 15W40', 'Prior 20W50'] },
  { group: { ro: 'Motociclete', hu: 'Motorolaj motorkerékpárokhoz' }, list: ['2T Red Power', '2T Green Power', '4T 10W-40'] },
  { group: { ro: 'Camioane', hu: 'Motorolaj teherautókhoz' }, list: ['Carrus TD 10W-40', 'Carrus 10W40 LE', 'Carrus 15W40 TD'] },
  { group: { ro: 'Transmisie și servodirecție', hu: 'Sebességváltó és szervó' }, list: ['Trans 75W80', 'Trans 75W90', 'Trans HD 80W90 GL4', 'Trans H-EP 80W90 GL5', 'Matic+IID', 'Matic+IIIH', 'CHF Fluid'] },
  { group: { ro: 'Utilaje agricole', hu: 'Mezőgazdasági gépek' }, list: ['Chainsaw Oil', 'Agro-UTTO 10W-30', 'Agro-STOU 15W-30', 'Agro-STOU 10W-40', 'Agro-STOU 10W30'] },
  { group: { ro: 'Utilaje de construcții și hidraulice', hu: 'Építkezési gépek és hidraulika' }, list: ['TDTO 10', 'TDTO 30', 'Hydro HLP 32', 'Hydro HLP 46', 'Hydro HLP 68'] },
  { group: { ro: 'Antigel', hu: 'Fagyálló' }, list: ['Nordis G12'] },
]
export const batteries = [
  { name: 'Premier', ah: '50, 55, 60, 65, 70, 75, 80, 85, 90, 95' },
  { name: 'Cyclon', ah: '40, 44, 55, 62, 66, 72, 77, 88, 100, 110' },
  { name: 'Tornada Asia', ah: '40, 50, 60, 75, 100' },
]
/** Prices in lei, VAT included. */
export const terra = [
  { name: 'Terra', ah: 180, lei: { ro: '667,90', hu: '667,90' } },
  { name: 'Terra Plus', ah: 180, lei: { ro: '685,60', hu: '685,60' } },
  { name: 'Terra Plus', ah: 195, lei: { ro: '715', hu: '715' } },
  { name: 'Terra Plus', ah: 235, lei: { ro: '920', hu: '920' } },
  { name: 'Terra Pro', ah: 154, lei: { ro: '642', hu: '642' } },
  { name: 'Terra Pro', ah: 200, lei: { ro: '819,90', hu: '819,90' } },
  { name: 'Terra Pro', ah: 240, lei: { ro: '1.050,10', hu: '1\u00a0050,10' } },
]
/** Prices in euro, VAT included. */
export const atvTyres = [
  { name: 'SUN-F A043 25x8R12', eur: 85 },
  { name: 'SUN-F A043 25x10R12', eur: 103 },
  { name: 'SUN-F A043 26x9R14', eur: 96 },
  { name: 'SUN-F A043 26x11R14', eur: 111 },
  { name: 'SUN-F A040 26x9-12', eur: 94 },
  { name: 'SUN-F A040 26x11-12', eur: 109 },
]

type Item = { name: Text; path: Text }
const car = (n: number, id: number, ro: string, roPath: string, hu: string, huPath: string): Item => ({
  name: { ro, hu }, path: { ro: `ro/Accesorii/0/${n}/${roPath}-${id}`, hu: `hu/Alkatreszek/0/${n}/${huPath}-${id}` },
})
export const accessories: { id: string; name: Text; items: Item[] }[] = [
  { id: 'tuning', name: { ro: 'Tuning auto', hu: 'Autótuning' }, items: [
    car(5, 32, 'Tuning motor', 'Tuning-motor', 'Motortuning', 'Motortuning'),
    car(5, 33, 'Tuning audio', 'Tuning-audio', 'Audió tuning', 'Audi--tuning'),
    car(5, 34, 'Tuning electric', 'Tuning---electrice', 'Elektromos tuning', 'Elektromos-t-'),
    car(5, 35, 'Tuning exterior', 'Tuning-exterior', 'Külső tuning', 'K-ls--tuning'),
    car(5, 36, 'Tuning interior', 'Tuning-interior', 'Belső tuning', 'Bels--tuning'),
    car(5, 37, 'Tuning suspensie', 'Tuning-suspensie', 'Felfüggesztés', 'Felf-ggeszt-s-t-'),
    car(5, 38, 'Vopsele', 'Tuning-vopsele', 'Festékek', 'Tuning-fest-kek'),
  ] },
  { id: 'clasice', name: { ro: 'Accesorii clasice', hu: 'Klasszikus kiegészítők' }, items: [
    car(8, 39, 'Interioare', 'Acc--interioare', 'Belső tartozékok', 'Bels--tartoz-kok'),
    car(8, 40, 'Exterioare', 'Acc--exterioare', 'Külső tartozékok', 'K-ls--tartoz-kok'),
    car(8, 41, 'Electrice', 'Acc--electrice', 'Elektromos tartozékok', 'Elektromos-tart-'),
    car(8, 42, 'Confort', 'Confort', 'Kényelem', 'K-nyelem'),
    car(8, 43, 'Întreținere', 'Intretinere', 'Karbantartás', 'Karbantart-s'),
    car(8, 44, 'Service', 'Service', 'Szerviz', 'Szerv-z'),
    car(8, 45, 'Scule, unelte', 'Scule--unelte', 'Szerszámok', 'Szersz-mok'),
    car(8, 46, 'Bagaje', 'Bagaje', 'Csomagok', 'Csomagok'),
    car(8, 47, 'Circulație', 'Circulatie', 'Közlekedés', 'K-zleked-s'),
    car(8, 49, 'Brelocuri', 'Brelocuri', 'Kulcstartók', 'Kulcstart-k'),
  ] },
  { id: 'lady-line', name: { ro: 'Lady Line', hu: 'Lady Line' }, items: [
    car(9, 50, 'Capace de roți', 'Capace', 'Kerékdíszek', 'Ker-kd-szek'),
    car(9, 51, 'Covorașe', 'Covorase', 'Szőnyegek', 'Sz-nyegek'),
    car(9, 52, 'Decorațiuni', 'Decoratiuni', 'Dekorok', 'Dekorok'),
    car(9, 53, 'Huse de scaun', 'Huse-scaun', 'Üléshuzatok', '-l-shuzatok'),
    car(9, 54, 'Manșoane de volan', 'Mansoane-volan', 'Kormányhuzatok', 'Korm-nyhuzatok'),
    car(9, 55, 'Odorizante', 'Odorizanti', 'Illatosítók', 'Illatos-t-k'),
  ] },
  { id: 'iarna-vara', name: { ro: 'Iarnă-vară', hu: 'Téli-nyári' }, items: [
    car(10, 30, 'Accesorii de vară', 'Accesorii-vara', 'Nyári tartozékok', 'Ny-ri-tartoz-kok'),
    car(10, 31, 'Accesorii de iarnă', 'Accesorii-iarna', 'Téli tartozékok', 'T-li-tartoz-kok'),
  ] },
  { id: 'dacia', name: { ro: 'Accesorii Dacia', hu: 'Dacia kiegészítők' }, items: [
    car(11, 56, 'Dacia Duster', 'Dacia-Duster', 'Dacia Duster', 'Dacia-Duster'),
    car(11, 57, 'Dacia Logan', 'Dacia-Logan', 'Dacia Logan', 'Dacia-Logan'),
  ] },
]
const atv = (id: number, ro: string, roPath: string, hu: string, huPath: string): Item => ({
  name: { ro, hu }, path: { ro: `ro/ATV-Quad/0/10/${roPath}-${id}`, hu: `hu/ATV-Quad/0/10/${huPath}-${id}` },
})
export const gear: Item[] = [
  atv(28, 'Anvelope ATV', 'Anvelope-ATV', 'ATV gumik', 'ATV-gumik'),
  atv(61, 'Căști', 'Casti', 'Bukósisakok', 'Bukosisakok'),
  atv(9, 'Cutii și coșuri', 'Cutii-si-cosuri', 'Csomagtartók', 'Csomagtart-k'),
  atv(11, 'Accesorii de iarnă', 'Accesorii-iarna', 'Téli kiegészítők', 'T-li-kieg-sz-t-k'),
  atv(12, 'Accesorii pentru grădină', 'Acc--ptr--gradina', 'Kerti kiegészítők', 'Kerti-kieg-sz-t-k'),
  atv(22, 'Trolii', 'Trolii', 'Csörlők', 'Trolik'),
  atv(23, 'Tobe de evacuare', 'Tobe-evacuare', 'Kipufogók', 'Kipufog-k'),
  atv(24, 'Protecții, armuri', 'Protectii--armuri', 'Védők', 'V-d-k'),
  atv(25, 'Performanță', 'Performanta', 'Teljesítmény', 'Teljes-tm-ny'),
  atv(26, 'Jante', 'Jante', 'Felnik', 'Felnik'),
  atv(27, 'Filtre', 'Filtre', 'Szűrők', 'Sz-r-k'),
  atv(13, 'Alte accesorii', 'Alte-accesorii', 'Egyéb kiegészítők', 'Egy-b-kieg-'),
]
