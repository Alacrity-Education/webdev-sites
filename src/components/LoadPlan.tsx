/** A trailer seen from above, loaded as in each of the three services. Green pallets are the customer's. */
type Mode = 'grupaj' | 'complet' | 'express'
const text: Record<Mode, string> = {
  grupaj: 'Schiță: semiremorcă văzută de sus, cu câțiva paleți ai dvs. printre paleții altor clienți',
  complet: 'Schiță: semiremorcă văzută de sus, încărcată numai cu paleții dvs.',
  express: 'Schiță: mașină mică văzută de sus, cu paleții dvs.',
}
const U = 12 // pixels in a pallet's short side
const mine: Record<Mode, (c: number, r: number) => boolean | null> = {
  grupaj: (c, r) => (c >= 6 && c <= 7 && r < 2 ? true : c > 0 || r > 0 ? false : null),
  complet: (c) => (c === 0 ? null : true),
  express: (c, r) => (c === 0 && r === 0 ? null : true),
}

export function LoadPlan({ mode }: { mode: Mode }) {
  const van = mode === 'express'
  const cols = van ? 4 : 11
  const rows = van ? 2 : 3
  const w = cols * U * 1.5 + 8
  const h = 3 * U + 8
  const x0 = 236 - w - 34
  const cells = []
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++) {
      const m = mine[mode](c, r)
      if (m === null) continue
      const rh = (3 * U) / rows
      cells.push(<rect key={`${c}-${r}`} className={m ? 'mine' : 'other'} x={x0 + 5 + c * U * 1.5} y={8 + 5 + r * rh} width={U * 1.5 - 2} height={rh - 2} rx="1" />)
    }
  const cab = x0 + w + (van ? 1 : 5)
  return (
    <svg className="plan" viewBox="0 0 236 60" role="img" aria-label={text[mode]}>
      <path className="road" d={`M0 58.5H236`} />
      <rect className="deck" x={x0} y="8" width={w} height={h} rx="2" />
      {cells}
      {!van && <path className="link" d={`M${x0 + w} 30h6`} />}
      <path className="cab" d={`M${cab} 8h16q8 0 9 8v28q-1 8-9 8h-16z`} />
      <path className="glass" d={`M${cab + 14} 13q5 17 0 34h4q5-17 0-34z`} />
    </svg>
  )
}
