const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
/** „2026-09-03” devine „3 septembrie 2026”. */
export const dataRo = (d: string) => `${Number(d.slice(8))} ${LUNI[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`
