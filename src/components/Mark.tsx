/** The company's mark, redrawn: six tilted squares that form an M. Half a diagonal is one unit. */
const TILES: [number, number, boolean?][] = [[3, 1], [2, 2, true], [4, 2, true], [1, 3], [3, 3], [5, 3]]

export const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 6 4" width="66" height="44" aria-hidden="true">
    {TILES.map(([x, y, orange]) => (
      <path key={`${x}${y}`} d={`M${x} ${y - 0.97}L${x + 0.97} ${y}L${x} ${y + 0.97}L${x - 0.97} ${y}Z`} fill={orange ? '#fda600' : 'currentColor'} />
    ))}
  </svg>
)
