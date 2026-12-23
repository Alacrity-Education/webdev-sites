/** "Un articol", "12 articole", "45 de articole". */
export const articles = (n: number) => (n === 1 ? 'Un articol' : `${n} ${n > 19 && (n % 100 === 0 || n % 100 > 19) ? 'de ' : ''}articole`)
