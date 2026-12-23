/** Photographs from the firm's own gallery, linked from its website (800 x 600). */
const photo = (file: string, alt: string) => ({ src: `https://mccautoglass.ro/wpimages/${file}_resized.jpg`, alt })

export type PhotoItem = ReturnType<typeof photo>
export const photos = {
  coupe: photo('6d2c6e47', 'Doi montatori așază cu ventuze parbrizul unei mașini negre decapotabile'),
  coupeFront: photo('c5d25d46', 'Doi montatori fixează parbrizul unei mașini negre, văzută din față, într-o curte'),
  suvFront: photo('e77c0b77', 'Doi montatori țin cu ventuze parbrizul unui SUV gri, văzut din față'),
  suvSide: photo('df331af8', 'Montarea parbrizului la un SUV gri; în față, pistolul pentru adeziv pe un suport'),
  adhesive: photo('33f1cf44', 'Montatorul aplică adeziv cu pistolul pe rama parbrizului, la o mașină neagră'),
  adhesiveFront: photo('97f4aaa9', 'Aplicarea adezivului pe rama parbrizului la un SUV negru cu fața demontată'),
}
