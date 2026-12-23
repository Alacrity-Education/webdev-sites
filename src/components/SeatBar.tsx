/** One mark per seat, on a scale of 50, so vehicle sizes can be compared at a glance. */
export const SeatBar = ({ min, max = min }: { min: number; max?: number }) => (
  <svg className="seatbar" viewBox="0 0 498 18" aria-hidden="true">
    {Array.from({ length: 50 }, (_, i) => (
      <rect key={i} x={i * 10} width="8" height="18" rx="2" className={i < min ? 'on' : i < max ? 'maybe' : 'off'} />
    ))}
  </svg>
)
