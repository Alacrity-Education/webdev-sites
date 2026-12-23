/** The firm's own photos, linked from https://auto-dom.ro/galerie.html. */
const photo = (n: string, alt: string, width = 700, height = 525) => ({
  alt,
  src: `https://auto-dom.ro/gal/big/ad${n}.jpg`,
  width,
  height,
})
export const photos = {
  hala: photo('13', 'Hala service-ului Auto-Dom, cu firma AD GARAGE deasupra porților și doi bărbați ieșind în curte'),
  fata: photo('12', 'Porțile atelierului și clădirea cu firma AUTO-DOM, văzute din curte'),
  firma: photo('06', 'Fațada cu firma AUTO-DOM și panoul cu lucrările service-ului', 464, 700),
  lateral: photo('11', 'Hala văzută din lateral, cu mașini parcate în curte'),
  masini: photo('16', 'Mecanic în atelier, lângă un autoturism cu capota ridicată'),
  capota: photo('17', 'Autoturism cu capota ridicată și roata demontată; în spate, altă mașină pe elevator'),
  roata: photo('14', 'Doi bărbați lângă roata demontată a unui autoturism, în atelier'),
  cabina: photo('10', 'Cabina de vopsit, roșie, cu ușa întredeschisă; un lucrător trece prin hală'),
  interior: photo('09', 'Interiorul luminat al cabinei de vopsit, cu bare de protecție pe suporturi'),
  bare: photo('08', 'Bare de protecție pregătite în cabina de vopsit'),
  vopsitor: photo('04', 'Lucrător în salopetă AD GARAGE pregătind ușa unei mașini pentru vopsit', 456, 700),
  platforma: photo('05', 'Platforma auto Auto-Dom, roșie cu alb, cu rampele în față', 700, 464),
  terasa: photo('02', 'Curte cu gazon și flori între terase acoperite, din lemn', 700, 467),
  trandafiri: photo('03', 'Rond de trandafiri în curtea cu terase din lemn', 700, 467),
} as const
export type PhotoName = keyof typeof photos
