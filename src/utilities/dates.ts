const MONTHS = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
]

/** "2026-08-05" → "5 august 2026" */
export const formatDate = (ymd: string) => {
  const [y, m, d] = ymd.split('-').map(Number)
  return `${d} ${MONTHS[m! - 1]} ${y}`
}
