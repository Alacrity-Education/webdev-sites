/** 7.5 → "7,50 lei" */
export const lei = (n: number) => `${n.toFixed(2).replace('.', ',')}\u00a0lei`
