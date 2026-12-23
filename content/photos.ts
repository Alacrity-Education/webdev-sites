/** Photographs linked from daromeurosat.ro. These are the largest sizes it has, so they are never enlarged. */
export type Photo = { url: string; width: number; height: number; alt: string }

const at = 'https://daromeurosat.ro/images/'
const photo = (file: string, alt: string, big = false): Photo => ({
  url: at + file,
  width: big ? 347 : 201,
  height: big ? 259 : 150,
  alt,
})

export const photos = {
  yard: photo('img11.JPG', 'Opt camioane albe cu semiremorcă, aliniate în curte', true),
  building: photo('img2.JPG', 'Clădire cu fațadă de sticlă și platformă betonată', true),
  row: photo('IMG_TransMarfa_Flota.JPG', 'Șir de autotractoare albe'),
  large: photo('IMG_TransMarfa_Mare.JPG', 'Camion alb cu semiremorcă, văzut din față'),
  small: photo('IMG_TransMarfa_Mici.JPG', 'Patru camioane mai mici, parcate lângă hală'),
  hall: photo('IMG_Serv_Logistica.JPG', 'Camioane și hală cu uși rulante'),
  workshop: photo('IMG_Serv_Service.JPG', 'Hală cu trei uși mari pentru camioane'),
}
