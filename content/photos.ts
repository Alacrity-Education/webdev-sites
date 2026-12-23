/** Photos linked from labirintcom.ro; none is copied here. */
export type Photo = { url: string; width: number; height: number; alt: string; focus?: string }
const p = (file: string, width: number, height: number, alt: string, focus?: string): Photo => ({ url: `https://labirintcom.ro/${file}`, width, height, alt, focus })

export const photos = {
  truck: p('images/tranport_mercedes.jpg', 300, 236, 'Camion Mercedes-Benz Actros roșu, cu semiremorcă Labirint Com', '40% 50%'),
  trucksInHall: p('images/mecainca_labirint.jpg', 300, 224, 'Camioane roșii în hală, lângă cabina de vopsit Blowtherm', '60% 50%'),
  mechanic: p('images/mecainca_labirint_2.jpg', 300, 224, 'Mecanic lângă un elevator auto'),
  carOnLift: p('images/mecainca_labirint_3.jpg', 300, 240, 'Autoturism pe elevator, în hala de reparații'),
  wheel: p('images/mecainca_labirint_4.jpg', 300, 226, 'Mecanic la roata unui autoturism'),
  masked: p('images/vopsitorie_labirint_01.jpg', 250, 187, 'Autoturism acoperit cu hârtie, pregătit pentru vopsit'),
  van: p('images/vopsitorie_labirint_02.jpg', 250, 211, 'Dubă albastră în reparație de caroserie'),
  mixing: p('images/vopsitorie_labirint_03.jpg', 600, 393, 'Camera de mixare a vopselelor'),
  itpHall: p('images/itp_labirint_com.jpg', 400, 301, 'Hala de inspecție tehnică, cu canal și standuri'),
  itpCheck: p('images/itp_labirint_com_2.jpg', 300, 226, 'Verificarea unui autoturism roșu la inspecția tehnică'),
  itpOutside: p('images/itp_labirint_com_3.jpg', 300, 226, 'Clădirea stației ITP, văzută din curte'),
  fuel: p('foto/statie_mobila_distributie_craburant.jpg', 300, 189, 'Stație mobilă de carburanți, într-un container roșu, lângă drum'),
  dozer: p('images/constructii_drumuri_poduri.jpg', 600, 448, 'Buldozer pe un drum în lucru, prin pădure'),
  trench: p('images/constructii_drumuri_poduri3.jpg', 600, 448, 'Excavator care încarcă basculante pe un șantier de drum'),
  drywall: p('images/constructii_industriale.jpg', 300, 226, 'Montaj de plăci de gips-carton'),
  tiling: p('images/constructii_industriale2.jpg', 300, 234, 'Muncitor la finisaje interioare'),
  sorting: p('images/statie_sortare.jpg', 200, 297, 'Stație de sortare a agregatelor'),
  concrete: p('images/statie_betoane.jpg', 200, 297, 'Stație de betoane cu silozuri și o autobetonieră'),
  steel: p('images/materiale_de_constructii.jpg', 200, 297, 'Fier-beton și tablă în depozit'),
  roller: p('foto/utilaje/1.jpg', 494, 324, 'Cilindru compactor galben'),
  backhoe: p('foto/utilaje/2.jpg', 471, 333, 'Buldoexcavator galben'),
  loader: p('foto/utilaje/3.jpg', 493, 328, 'Încărcător frontal cu cupa plină'),
  excavator: p('foto/utilaje/4.jpg', 493, 328, 'Excavator pe roți'),
  redBackhoe: p('foto/utilaje/5.jpg', 477, 319, 'Buldoexcavator roșu pe șantier'),
  mini: p('foto/utilaje/6.jpg', 485, 325, 'Mini-încărcător care descarcă pietriș'),
}
