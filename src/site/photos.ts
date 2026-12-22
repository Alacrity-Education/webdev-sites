/** The firm's own photos, from the front page of http://www.adpaneuro.ro/. Two are linked; the ITP one is a cropped copy. */
export const photos = {
  curte: {
    alt: 'Curtea service-ului: clădirea cu firma AD GARAGE și intrarea la recepție în dreapta, hala de tinichigerie în spate',
    src: 'https://www.adpaneuro.ro/banners/paneuro20191.jpg',
    width: 960,
    height: 463,
  },
  vopsitorie: {
    alt: 'Hala de tinichigerie și vopsitorie, cu firma AD Paneuro deasupra și un autoturism argintiu în față',
    src: 'https://www.adpaneuro.ro/banners/vopsitorie2019.jpg',
    width: 960,
    height: 466,
  },
  itp: {
    alt: 'Intrarea în stația ITP, cu firma „Stație ITP” deasupra ușii',
    src: '/foto/intrare-itp.webp',
    width: 685,
    height: 457,
  },
} as const
export type PhotoName = keyof typeof photos
