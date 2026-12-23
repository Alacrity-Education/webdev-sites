/** Photos shown on the firm's own website, linked from there. */
const up = 'https://www.automarc.ro/wp-content/uploads/'
const big = (path: string, alt: string) => ({ src: `${up}${path}-1024x768.jpg`, alt, width: 1024, height: 768 })

export const photos = {
  itp: {
    src: `${up}2024/12/WhatsApp-Image-2023-12-06-at-13.56.58-768x576-1.jpeg`,
    alt: 'Hala stației ITP, cu poarta deschisă, canal de vizitare și aparate de verificare',
    width: 768,
    height: 576,
  },
  front: big('2014/02/06.01.2014-189', 'Clădirea văzută din față, cu firmele „Piese auto” și „Service auto”'),
  left: big('2014/02/06.01.2014-164', 'Clădirea văzută din stânga, de peste stradă'),
  side: big('2014/02/06.01.2014-157', 'Clădirea și intrarea laterală, cu poarta curții'),
  shop: big('2011/12/Poze_Locatie-002', 'Clădirea magazinului, cu firma „Piese auto” la colț'),
  counter: big('2011/12/Magazin-002', 'Tejgheaua magazinului și rafturile cu piese'),
  wipers: big('2011/12/Magazin-001', 'Ștergătoare, curele și accesorii auto în magazin'),
  filters: big('2011/12/Magazin3', 'Raft cu filtre și cutii cu piese'),
  oil1: big('2011/12/Magazin4', 'Rafturi cu uleiuri de motor'),
  oil2: big('2011/12/Magazin7', 'Perete de rafturi cu uleiuri de motor'),
} as const
export type PhotoName = keyof typeof photos
