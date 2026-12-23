import type { Lang, Product } from '@/types'

/** Words of the interface, in both languages. Page texts are in content/pages/. */
export const T = {
  ro: {
    skip: 'Sari la conținut',
    home: 'Reacto, pagina de început',
    crumbs: 'Unde vă aflați',
    external: 'pe alt site',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    other: 'Magyar',
    call: 'Sunați',
    all: 'Toate',
    type: 'Tip',
    cls: 'Clasă de protecție',
    search: 'Căutați după cod sau nume',
    example: 'de exemplu 5802 sau sudură',
    clear: 'Ștergeți',
    none: 'Niciun produs nu se potrivește. Sunați-ne și căutăm împreună.',
    count: (n: number) => (n === 1 ? '1 produs' : `${n}${n % 100 === 0 || n % 100 > 19 ? ' de' : ''} produse`),
    sizes: 'Mărimi',
    norms: 'Norme din catalogul firmei',
    normsOld: 'Norme din catalogul firmei (2012)',
    kind: 'Tip',
    back: 'Lățime spătar',
    seat: 'Adâncime șezut',
    height: 'Înălțime totală',
    load: 'Sarcină maximă',
    warranty: 'Garanție',
    months: 'luni',
    ask: 'La cerere',
    noPhoto: 'Fotografie la cerere',
    offer: 'Cereți ofertă',
    subject: 'Cerere de ofertă',
    hello: 'Bună ziua,',
    want: 'Aș dori o ofertă pentru:',
    qty: ['Cantitate', 'Mărimi', 'Culoare', 'Firma și telefonul meu'],
    qtyChair: ['Cantitate', 'Culoare și tapițerie', 'Firma și telefonul meu'],
    confirm: 'Mărimile, culorile, stocul și prețul se confirmă la comandă. Pentru echipamentele cu normă, cereți și declarația de conformitate.',
    confirmHaine: 'Materialul, culoarea, mărimile și prețul se stabilesc la comandă.',
    confirmChair: 'Culorile, tapițeria, garanția și prețul se confirmă la comandă.',
    similar: 'Din aceeași grupă',
    officialNotice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    hoursLabel: 'Program',
    phoneFirst: 'Sunați înainte de vizită.',
    map: 'Căutați adresa pe hartă',
    firm: 'Firma',
  },
  hu: {
    skip: 'Ugrás a tartalomhoz',
    home: 'Reacto, kezdőlap',
    crumbs: 'Itt jár',
    external: 'másik webhelyen',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik webhelyen' },
    other: 'Română',
    call: 'Hívjon',
    all: 'Mind',
    type: 'Típus',
    cls: 'Védelmi osztály',
    search: 'Keresés kód vagy név szerint',
    example: 'például 5802 vagy hegesztő',
    clear: 'Törlés',
    none: 'Nincs ilyen termék. Hívjon minket, és segítünk megtalálni.',
    count: (n: number) => `${n} termék`,
    sizes: 'Méretek',
    norms: 'Szabványok a cég katalógusa szerint',
    normsOld: 'Szabványok a cég katalógusa szerint (2012)',
    kind: 'Típus',
    back: 'Háttámla szélessége',
    seat: 'Ülésmélység',
    height: 'Teljes magasság',
    load: 'Terhelhetőség',
    warranty: 'Garancia',
    months: 'hónap',
    ask: 'Kérésre',
    noPhoto: 'Fénykép kérésre',
    offer: 'Ajánlatot kérek',
    subject: 'Ajánlatkérés',
    hello: 'Jó napot kívánok!',
    want: 'Ajánlatot kérek a következő termékre:',
    qty: ['Mennyiség', 'Méretek', 'Szín', 'Cégem és telefonszámom'],
    qtyChair: ['Mennyiség', 'Szín és kárpit', 'Cégem és telefonszámom'],
    confirm: 'A méreteket, színeket, a készletet és az árat rendeléskor egyeztetjük. A szabványos védőeszközökhöz kérje a megfelelőségi nyilatkozatot is.',
    confirmHaine: 'Az anyagot, a színt, a méreteket és az árat rendeléskor egyeztetjük.',
    confirmChair: 'A színt, a kárpitot, a garanciát és az árat rendeléskor egyeztetjük.',
    similar: 'Ugyanebből a csoportból',
    officialNotice: 'Az Alacrity által készített arculati javaslat. Ez nem hivatalos webhely; a hivatalos webhely:',
    hoursLabel: 'Nyitvatartás',
    phoneFirst: 'Látogatás előtt telefonáljon.',
    map: 'A cím keresése térképen',
    firm: 'Cég',
  },
} as const

type Names = Record<string, { ro: string; hu: string }>

/** The categories of the equipment, in the order of the firm's own list, with their addresses. */
export const CATS: { id: string; ro: string; hu: string; roSlug: string; huSlug: string }[] = [
  { id: 'casti', ro: 'Căști și șepci', hu: 'Fejvédelem', roSlug: 'casti', huSlug: 'fejvedelem' },
  { id: 'antifoane', ro: 'Antifoane', hu: 'Hallásvédelem', roSlug: 'antifoane', huSlug: 'hallasvedelem' },
  { id: 'manusi', ro: 'Mănuși de protecție', hu: 'Kézvédelem', roSlug: 'manusi-de-protectie', huSlug: 'kezvedelem' },
  { id: 'masti', ro: 'Măști', hu: 'Légzésvédelem', roSlug: 'masti', huSlug: 'legzesvedelem' },
  { id: 'ochelari', ro: 'Viziere și ochelari', hu: 'Védőszemüvegek', roSlug: 'viziere-si-ochelari', huSlug: 'vedoszemuvegek' },
  { id: 'incaltaminte', ro: 'Încălțăminte de protecție', hu: 'Munkavédelmi lábbelik', roSlug: 'incaltaminte-de-protectie', huSlug: 'munkavedelmi-labbelik' },
  { id: 'imbracaminte', ro: 'Îmbrăcăminte de protecție', hu: 'Munka- és védőruházat', roSlug: 'imbracaminte-de-protectie', huSlug: 'munka-es-vedoruhazat' },
]

/** Kinds inside a category, for the filter and under the product name. */
export const KINDS: Names = {
  bocanci: { ro: 'Bocanci', hu: 'Bakancsok' },
  pantofi: { ro: 'Pantofi', hu: 'Félcipők' },
  sandale: { ro: 'Sandale', hu: 'Szandálok' },
  cizme: { ro: 'Cizme', hu: 'Csizmák' },
  saboti: { ro: 'Saboți', hu: 'Klumpák' },
  piele: { ro: 'Din piele', hu: 'Bőrkesztyűk' },
  sudura: { ro: 'Pentru sudură', hu: 'Hegesztőkesztyűk' },
  frig: { ro: 'Pentru frig', hu: 'Hűtőházi kesztyűk' },
  chimice: { ro: 'Latex, nitril, PVC', hu: 'Latex, nitril, PVC' },
  textile: { ro: 'Textile și tricotate', hu: 'Textil és kötött' },
  iarna: { ro: 'De iarnă', hu: 'Téli ruházat' },
  reflectorizanta: { ro: 'Reflectorizantă', hu: 'Jól láthatósági' },
  alimentara: { ro: 'Albă și alimentară', hu: 'Fehér és élelmiszeripari' },
  general: { ro: 'De uz general', hu: 'Általános' },
  unica: { ro: 'De unică folosință', hu: 'Egyszer használatos' },
  casca: { ro: 'Căști', hu: 'Sisakok' },
  sapca: { ro: 'Șepci și accesorii', hu: 'Sapkák és kiegészítők' },
  vizitator: { ro: 'Scaune de vizitator', hu: 'Tárgyaló- és látogatószékek' },
  birou: { ro: 'Scaune ergonomice', hu: 'Forgószékek' },
  conducere: { ro: 'Scaune manageriale', hu: 'Igazgatói székek' },
}

export const GROUPS: Record<Product['group'], { ro: string; hu: string; roBase: string; huBase: string }> = {
  haine: { ro: 'Haine de protecție', hu: 'Munkaruha', roBase: '/haine-de-protectie', huBase: '/hu/munkaruha' },
  echipamente: { ro: 'Echipamente de protecție', hu: 'Munkavédelem', roBase: '/echipamente-de-protectie', huBase: '/hu/munkavedelem' },
  scaune: { ro: 'Scaune', hu: 'Székek', roBase: '/scaune', huBase: '/hu/szekek' },
}

export const catHref = (lang: Lang, id: string) => {
  const c = CATS.find((x) => x.id === id)
  if (!c) throw new Error(`no equipment category "${id}"`)
  return `${GROUPS.echipamente[`${lang}Base`]}/${c[`${lang}Slug`]}`
}
export const productHref = (lang: Lang, p: Product) => `${GROUPS[p.group][`${lang}Base`]}/${p[lang].slug}`
/** "5802 Malden SA": the code first, as in the firm's own list. */
export const fullName = (lang: Lang, p: Product) => (p.code ? `${p.code} ${p[lang].name}` : p[lang].name)
/** For searching: small letters, no accents. */
export const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
