import type { Text } from '@/site/routes'

const RO = 'https://ansamblulmuresul.ro'
const M = 'https://www.marosme.ro'

/** Contact details, as published by the institution. Personal mobile numbers are left out. */
export const contact = {
  street: { ro: 'Bulevardul 1848 nr. 47', hu: 'Bulevardul 1848 47. szám (Kövesdomb)' } as Text,
  city: { ro: '540406 Târgu Mureș, județul Mureș', hu: '540406 Marosvásárhely, Maros megye' } as Text,
  office: { ro: 'Strada Arany János nr. 2, Târgu Mureș', hu: 'Arany János utca 2., Marosvásárhely' } as Text,
  phone: { label: '0265 306 650', tel: '+40265306650' },
  booking: { label: '0757 059 594', tel: '+40757059594' },
  /** The contact page in Romanian gives these hours without a date; the ones by telephone come from the Hungarian site. */
  desk: {
    ro: 'Casa de bilete: zilnic 13:00⁠–⁠14:00 și 17:00⁠–⁠18:00, după pagina oficială de contact în română. Sunați înainte să veniți.',
    hu: 'Jegypénztár: naponta 13–14 és 17–18 óra között, a hivatalos román kapcsolati oldal szerint. Indulás előtt érdemes telefonálni.',
  } as Text,
  email: 'ans@ansamblulmuresul.ro',
  facebook: 'https://www.facebook.com/marosmuveszegyuttes.marosmuveszegyuttes/',
  youtube: 'https://www.youtube.com/channel/UCStzTx-yBNfo7arqz-r3Z2Q',
  map: 'https://www.openstreetmap.org/search?query=Bulevardul%201848%2047%2C%20T%C3%A2rgu%20Mure%C8%99',
}

export const people: { name: Text; role: Text; email?: string }[] = [
  { name: { ro: 'Moldován-Horváth István (Ștefan)', hu: 'Moldován-Horváth István' }, role: { ro: 'director', hu: 'igazgató' }, email: 'office@ansamblulmuresul.ro' },
  { name: { ro: 'Teodor Togorean', hu: 'Teodor Togorean' }, role: { ro: 'director adjunct', hu: 'aligazgató' } },
  { name: { ro: 'Adelina Maria Moldovan', hu: 'Adelina Maria Moldovan' }, role: { ro: 'consilier', hu: 'tanácsadó' }, email: 'ans@ansamblulmuresul.ro' },
  { name: { ro: 'Győri Kinga', hu: 'Győri Kinga' }, role: { ro: 'consilier artistic, secția maghiară', hu: 'művészeti tanácsadó' }, email: 'consilier@ansamblulmuresul.ro' },
  { name: { ro: 'Ozsváth Orsolya', hu: 'Ozsváth Orsolya' }, role: { ro: 'organizare spectacole', hu: 'szervező' }, email: 'organizare@ansamblulmuresul.ro' },
  { name: { ro: 'Péterfi Adrienn', hu: 'Péterfi Adrienn' }, role: { ro: 'referent', hu: 'referens' }, email: 'office@ansamblulmuresul.ro' },
  { name: { ro: 'Adrian Silvășan', hu: 'Adrian Silvășan' }, role: { ro: 'contabil-șef', hu: 'főkönyvelő' } },
  { name: { ro: 'Florin Cerghedi', hu: 'Florin Cerghedi' }, role: { ro: 'coregraf, secția română', hu: 'koreográfus, román tagozat' } },
]

/** Mureș County Council decision 94 of 30 July 2026, annex, chapter II. Season 2026–2027, in lei. */
export const prices = {
  source: 'https://ro.cjmures.ro/wp-content/uploads/2026/07/anexa-7.xls',
  decision: 'https://ro.cjmures.ro/wp-content/uploads/2026/07/hot-94.pdf',
  rows: [
    { name: { ro: 'Spectacol în oraș', hu: 'Előadás városban' }, note: { ro: 'La sediu și în alte orașe', hu: 'A Székházban és más városokban' }, adult: '40', senior: '25', pupil: '10' },
    { name: { ro: 'Spectacol la sat', hu: 'Előadás falun' }, note: { ro: '', hu: '' }, adult: '32', senior: '20', pupil: '8' },
    { name: { ro: 'Spectacol extraordinar', hu: 'Rendkívüli előadás' }, note: { ro: 'Premiere, aniversări, invitați speciali', hu: 'Bemutató, évforduló, különleges vendégek' }, adult: '50', senior: '25', pupil: '12,50' },
  ] as { name: Text; note: Text; adult: string; senior: string; pupil: string }[],
}

type Doc = { label: Text; url: string }
export const announcements: Doc[] = [
  { label: { ro: 'Concurs de proiecte de management 2025: rezultatul final', hu: 'Menedzseri pályázat, 2025: végeredmény' }, url: `${RO}/rezultat%20final.pdf` },
  { label: { ro: 'Rezultatul etapei de analiză', hu: 'Az elbírálási szakasz eredménye' }, url: `${RO}/rezultat%20analiza.pdf` },
  { label: { ro: 'Lista nominală a candidaților', hu: 'A pályázók névsora' }, url: `${RO}/lista.pdf` },
  { label: { ro: 'Condiții de participare', hu: 'Részvételi feltételek' }, url: `${RO}/Conditii%20de%20participare.pdf` },
  { label: { ro: 'Regulamentul concursului', hu: 'A pályázat szabályzata' }, url: `${RO}/Regulament.pdf` },
  { label: { ro: 'Caiet de obiective', hu: 'Feladatfüzet' }, url: `${RO}/caiet%20de%20obiective.pdf` },
]
export const documents: Doc[] = [
  { label: { ro: 'Raport de activitate 2025', hu: 'Tevékenységi jelentés, 2025' }, url: 'https://www.cjmures.ro/Documente/Raport_activitate_Ansamblul_2025.pdf' },
  { label: { ro: 'Raport de activitate 2023', hu: 'Tevékenységi jelentés, 2023' }, url: 'https://ro.cjmures.ro/wp-content/uploads/2024/01/RAPORT-ACTIVITATE-CJM-Ansamblu-TGM-2023.pdf' },
  { label: { ro: 'Declarație privind asumarea agendei de integritate, SNA 2021–2025', hu: 'Nyilatkozat az integritási programról, SNA 2021–2025' }, url: `${RO}/Declaratie%20privind%20asumarea%20agendei%20de%20integritate%20SNA%202021-2025.pdf` },
  { label: { ro: 'Transparența veniturilor salariale, 30 septembrie 2024', hu: 'Bérjövedelmek átláthatósága, 2024. szeptember 30.' }, url: `${RO}/TRANSPARENTA%20VENITURILOR%20SALARIALE%2030%20SEPTEMBRIE%202024.pdf` },
  { label: { ro: 'Transparența veniturilor salariale', hu: 'Bérjövedelmek átláthatósága' }, url: `${RO}/Transparenta%20veniturilor%20salariale.pdf` },
  { label: { ro: 'Declarația de avere, director adjunct', hu: 'Vagyonnyilatkozat, aligazgató' }, url: `${RO}/tda.pdf` },
  { label: { ro: 'Declarația de avere, contabil-șef', hu: 'Vagyonnyilatkozat, főkönyvelő' }, url: `${RO}/sda.pdf` },
]

const press = (id: number) => `${M}/sajto_detail.php?id=${id}&pg=1&`
export const pressItems: { date: string; title: string; ro: string; outlet: string; url: string }[] = [
  { date: '2025-10-16', title: 'Magyarországi színpadokon a felújított Sárga rózsa', ro: '„Sárga rózsa”, în versiune refăcută, pe scenele din Ungaria', outlet: 'Népújság', url: press(171) },
  { date: '2025-05-20', title: 'A néptáncé a főszerep Marosvásárhelyen', ro: 'Dansul popular, în rolul principal la Târgu Mureș', outlet: 'Maszol', url: press(170) },
  { date: '2025-01-30', title: 'Pusztai romantika a bajai színpadon', ro: 'Romantismul pustei pe scena din Baja', outlet: 'Baja Hangja', url: press(169) },
  { date: '2025-01-20', title: 'Két bemutató vár a Maros Művészegyüttes közönségére', ro: 'Două premiere îi așteaptă pe spectatori', outlet: 'Népújság', url: press(168) },
  { date: '2025-01-09', title: 'Baján lép fel a Maros Művészegyüttes', ro: 'Ansamblul joacă la Baja', outlet: 'Baja Hangja', url: press(167) },
  { date: '2024-11-20', title: 'Flashmobot szerveztek az Ifjú Zenebarátok Napján Marosvásárhelyen', ro: 'Flashmob de Ziua Tinerilor Melomani, la Târgu Mureș', outlet: 'Székelyhon', url: press(165) },
  { date: '2024-05-21', title: 'Újabb színvonalas fesztivál Marosvásárhelyen', ro: 'Un nou festival de calitate la Târgu Mureș', outlet: 'Népújság', url: press(164) },
  { date: '2024-04-29', title: 'Táncünnep Marosvásárhelyen', ro: 'Sărbătoarea dansului la Târgu Mureș', outlet: 'Népújság', url: press(163) },
]
export const pressAll = `${M}/sajto.php?pg=1&`

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`
/** From the official video page, newest first. */
export const videos: { date: string; title: string; ro: string; url: string }[] = [
  { date: '2026-09-18', title: '70 év egy színpadon, egy közösség szívében (Kultúrcsepp)', ro: '70 de ani pe aceeași scenă, reportaj', url: yt('vOAOQkilra4') },
  { date: '2025-05-25', title: 'Hivatásos Néptáncegyüttesek Találkozója (Mozaik)', ro: 'Întâlnirea ansamblurilor profesioniste, reportaj', url: yt('oDvlQXft8bs') },
  { date: '2025-05-25', title: 'XIX. Erdélyi Magyar Hivatásos Néptáncegyüttesek Találkozója', ro: 'A XIX-a Întâlnire a ansamblurilor profesioniste', url: yt('vOVOSwcUPRc') },
  { date: '2025-03-11', title: 'Márványföldből gyöngyvirágok, előzetes', ro: 'Fragmente din spectacol', url: yt('CCYymlq4Vq4') },
  { date: '2025-01-26', title: 'Két bemutatóra készül a Maros Művészegyüttes', ro: 'Două premiere în pregătire', url: yt('qRxQ5yl0aoc') },
  { date: '2025-01-22', title: 'Imádság háború után a magyar kultúra napja alkalmából', ro: '„Imádság háború után”, de Ziua Culturii Maghiare', url: 'https://www.facebook.com/mozaiketv/videos/1803668880449051/' },
  { date: '2025-01-13', title: 'Láthatatlan ünnepek, előzetes', ro: 'Fragmente din spectacol', url: yt('28gtIeh-8qI') },
  { date: '2024-02-09', title: 'Farsangi előkészületek a Maros Művészegyüttesnél', ro: 'Pregătiri de Fărșang', url: yt('OGyZfOR2K4Y') },
  { date: '2022-05-08', title: 'Boldog nyárfalevél előadás Zentán', ro: '„Boldog nyárfalevél”, la Senta', url: yt('qJt4ubPhCUg') },
  { date: '2021-10-21', title: 'Ügy Félóra: 65 éves a Maros Művészegyüttes', ro: 'Ansamblul la 65 de ani, emisiune', url: yt('e82zj739_rk') },
]
export const videosAll = `${M}/video.php`
