/** Contact data from libertrans.ro, read on 23 December 2026. */
export const OFFICIAL = 'https://www.libertrans.ro/'
export const page = (name: string) => `${OFFICIAL}index.php?pagina=${name}`
export const READ = '23 decembrie 2026'
/** "Telefon Dispecerat" on the Contact page. */
export const PHONE = '0761 947 847'
export const PHONE2 = '0762 268 796'
/** Printed at the top of the timetable pictures (files of 21 March 2024). */
export const LANDLINE = '0246 216 736'
export const EMAIL = 'office@libertrans.ro'
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const STATION = { street: 'Str. Gloriei nr. 5', map: map('Strada Gloriei 5, Giurgiu') }
export const TYRES = { street: 'Str. Gloriei nr. 7', map: map('Strada Gloriei 7, Giurgiu') }
/** The only picture of the buses on the official site (page "Despre Noi"). */
export const BUSES = { url: `${OFFICIAL}images/liber_trans_com1.gif`, width: 488, height: 350 }
