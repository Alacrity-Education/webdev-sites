import { official } from './company'

/** Photographs of the company's own website, linked from there. */
export type Photo = { url: string; width: number; height: number; alt: string; focus?: string }
const p = (path: string, width: number, height: number, alt: string, focus?: string): Photo => ({ url: official(path), width, height, alt, focus })

export const photos = {
  row: p('img/bannere/57169IMG_2181.jpeg', 990, 395, 'Șir de camioane albe în curtea Paul Trans, sub cer senin', '60% 50%'),
  krone: p('img/bannere/3333120150402_163634.jpg', 990, 395, 'Semiremorcă albă cu prelată și sigla Paul - Trans, văzută din spate', '70% 50%'),
  volvo: p('img/bannere/6393220150405_120747.jpeg', 990, 395, 'Camion alb cu inscripția Paul - Trans; în spatele lui se vede o cisternă', '65% 50%'),
  pallets: p('img/bannere/8268320151229_155302.jpeg', 990, 395, 'Paleți înfoliați cu eticheta Paul Trans, pe o transpaletă', '35% 50%'),
  office: p('img/17059DSC_0019.JPG', 900, 598, 'Sediul Paul Trans: clădirea de birouri și hala de service, cu parcare în față'),
  loading: p('img/11001881_790435194367813_5953458370012205035_n.jpg', 960, 716, 'Motostivuitor care încarcă un palet într-o semiremorcă Paul - Trans deschisă lateral'),
  mechanic: p('img/50323IMG_9294.JPG', 600, 450, 'Mecanic care lucrează la roata unui camion, în hala de service'),
  wash: p('img/album/807431781695_608944899181431_1886411761_n.jpg', 800, 936, 'Spălarea unei semiremorci Paul - Trans', '50% 40%'),
  bigbags: p('img/album/88287DSC04083.JPG', 800, 450, 'Semiremorcă Paul - Trans lângă o instalație industrială, cu saci mari cu material alături'),
  racks: p('img/album/95477DSC04067.JPG', 800, 450, 'Depozit cu rafturi înalte pline cu cutii pe paleți'),
  beams: p('img/album/9511110348803_639928882751779_6612439521421091703_o.jpg', 800, 531, 'Grinzi de beton ancorate cu chingi într-o semiremorcă deschisă lateral'),
  straps: p('img/album/7287210286782_639929009418433_8979481858672115061_o.jpg', 800, 531, 'Grinzi de beton fixate cu chingi, detaliu'),
  inside: p('img/87993IMG_0171.JPG', 600, 800, 'Interiorul unei semiremorci cu prelată, cu paleți în capătul din față', '50% 40%'),
  insideTwo: p('img/1210IMG_0071.JPG', 600, 800, 'Interiorul unei semiremorci cu paleți înfoliați, fixați în capătul din față', '50% 50%'),
  reefer: p('img/8825DSC_0245.JPG', 402, 600, 'Interiorul gol al unei semiremorci frigorifice', '50% 45%'),
  wheels: p('img/28094IMG_3224.JPG', 600, 450, 'Roțile unei semiremorci, văzute de aproape'),
  crane: p('img/DSC_0076.JPG', 280, 186, 'Macara care ridică un boghiu de locomotivă, august 2017'),
  lowbed: p('img/DSC_0098.JPG', 280, 186, 'Cap tractor cu trailer jos, pregătit pentru încărcare, august 2017'),
}

export const gallery: Photo[] = [
  photos.krone, photos.volvo, photos.loading, photos.pallets, photos.beams, photos.wash,
  photos.bigbags, photos.wheels, photos.insideTwo, photos.straps, photos.racks, photos.inside,
]
