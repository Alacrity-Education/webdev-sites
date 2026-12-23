/** Photos linked from the company's website; WordPress serves the 768 px copies too. */
const at = 'https://doralsteel.ro/wp-content/uploads/2018/07/'
export type Photo = { src: string; small: string; width: number; height: number; alt: string; caption: string }
const photo = (n: number, alt: string, caption: string): Photo => ({
  src: `${at}${n}.jpg`, small: `${at}${n}-768x384.jpg`, width: 1600, height: 800, alt, caption,
})
export const crate = photo(1, 'Camion alb cu grila albastră și panou „Convoi exceptionnel”, cu o ladă mare din lemn pe trailer', 'Ladă din lemn pe trailer, cu panoul „Convoi exceptionnel” pe camion')
export const crane = photo(5, 'Camion alb cu o macara mobilă galbenă încărcată pe trailer, seara', 'Macara mobilă pe trailer')
export const excavator = photo(2, 'Camion alb cu un excavator mare pe șenile încărcat pe trailer, la căderea serii', 'Excavator pe șenile, pe trailer')
