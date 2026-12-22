/** The library's red ribbed wall with its round window, reduced to a mark. */
export const Mark = ({ size = 44 }: { size?: number }) => (
  <svg viewBox="0 0 44 44" width={size} height={size} aria-hidden="true" className="mark">
    <path fill="#93202b" d="M0 0h44v44H0z" />
    <path stroke="#fff" strokeWidth="2" d="M0 7h44M0 14.5h44M0 22h44M0 29.500h44M0 37h44" />
    <circle cx="22" cy="22" r="13.500" fill="#93202b" />
    <circle cx="22" cy="22" r="10.500" fill="#fff" />
  </svg>
)
