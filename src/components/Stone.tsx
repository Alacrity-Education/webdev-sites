/**
 * A piece drawn from its published size, in the three colours of the cube in the logo.
 * Kerbs are published as width × height × length, cobbles as length × width × height.
 * The length of one centimetre is --cm, set per list in globals.css, so a list is at one scale.
 */
export const Stone = ({ size, kerb }: { size: string; kerb?: boolean }) => {
  const [a, b, c] = size.split('×').map(Number) as [number, number, number]
  const [x, y, z] = kerb ? [a, c, b] : [a, b, c]
  const cos = Math.cos(Math.PI / 6)
  const at = (px: number, py: number, pz: number) => `${((px - py) * cos).toFixed(2)},${((px + py) / 2 - pz).toFixed(2)}`
  const pad = 0.2
  const width = (x + y) * cos + pad * 2
  const height = z + (x + y) / 2 + pad * 2
  return (
    <svg
      aria-hidden="true"
      className="stone"
      viewBox={`${-y * cos - pad} ${-z - pad} ${width} ${height}`}
      style={{ width: `calc(var(--cm) * ${width.toFixed(2)})` }}
    >
      <polygon className="top" points={[at(0, 0, z), at(x, 0, z), at(x, y, z), at(0, y, z)].join(' ')} />
      <polygon className="left" points={[at(0, y, z), at(x, y, z), at(x, y, 0), at(0, y, 0)].join(' ')} />
      <polygon className="right" points={[at(x, 0, z), at(x, y, z), at(x, y, 0), at(x, 0, 0)].join(' ')} />
    </svg>
  )
}
