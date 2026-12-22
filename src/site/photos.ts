/** Smaller copies of the company's own gallery photos (May 2012): https://www.automobileviena.ro/galerie-foto/ */
export const photos = {
  'cap-tractor': 'Cap tractor alb în hala atelierului, cu alte vehicule în spate',
  'cabina-rabatata': 'Camion MAN cu cabina portocalie rabatată, în atelier',
  'cabina-rabatata-2': 'Cap tractor cu cabina rabatată, văzut din spate',
  'reparatie-cabina': 'Cabină de camion în reparație, cu parbrizul demontat pe podea',
  'fata-deschisa': 'Camion alb cu grila ridicată și motorul la vedere',
  'hala-semiremorca': 'Hala atelierului cu un camion pe canal și o semiremorcă în dreapta',
  'hala-canal': 'Hala atelierului cu canal de lucru și două capete tractor',
  stivuitor: 'Stivuitor între două capete tractor, la intrarea în hală',
  autoutilitara: 'Autoutilitară albă în atelier',
  'atelier-fata': 'Clădirea atelierului văzută din față: hală gri cu trei uși mari și bandă roșie',
  'atelier-lateral': 'Clădirea atelierului văzută din lateral, cu sigla Auto mobile Viena deasupra ușilor',
  'atelier-langa-autostrada': 'Hala gri cu bandă roșie, văzută de pe marginea drumului cu parapet',
  'indicator-a3': 'Drum și viaduct, cu un indicator albastru spre A3, București și Târgu Mureș',
} as const
export type PhotoName = keyof typeof photos
