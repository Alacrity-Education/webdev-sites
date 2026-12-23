import React from 'react'

const BARS = Array.from({ length: 11 }, (_, i) => 486 + i * 42)

/** First screen: an entrance with the devices the company installs. The gate slides open once, while the lamp flashes. */
export const Gate: React.FC = () => (
  <svg
    aria-label="Desen: o intrare cu poartă culisantă automată, lampă de semnalizare, cameră video și interfon cu cititor de carduri"
    className="gate"
    preserveAspectRatio="xMinYMid slice"
    role="img"
    viewBox="0 0 1000 680"
  >
    {/* House behind the gate */}
    <path d="M500 300h330v280H500z" fill="#0b7d97" />
    <path d="M470 306 665 178l195 128z" fill="#07647a" />
    <path d="M548 352h64v72h-64zM718 352h64v72h-64z" fill="#d9eef3" />
    <path d="M578 352h4v72h-4zM748 352h4v72h-4zM548 386h64v4h-64zM718 386h64v4h-64z" fill="#0b7d97" />
    <path d="M634 440h62v140h-62z" fill="#07647a" />
    <circle cx="684" cy="514" fill="#d9eef3" r="4" />
    <path d="M912 440h10v140h-10z" fill="#07647a" />
    <circle cx="917" cy="386" fill="#0b7d97" r="72" />
    {/* Ground and rail */}
    <path d="M0 580h1000v100H0z" fill="#0a3a46" />
    <path d="M440 580h560v7H440z" fill="#9fc3cc" />
    {/* Gate */}
    <g className="gate-leaf">
      <path d="M444 262h500v14H444zM444 540h500v24H444zM444 262h14v302h-14zM930 262h14v302h-14z" fill="#fff" />
      {BARS.map((x) => (
        <path d={`M${x} 276h9v264h-9z`} fill="#fff" key={x} />
      ))}
      <path d="M444 440h500v9H444z" fill="#fff" />
      <circle cx="500" cy="570" fill="#505050" r="11" />
      <circle cx="888" cy="570" fill="#505050" r="11" />
    </g>
    {/* Wall */}
    <path d="M0 318h232v262H0z" fill="#e3ecef" />
    <path d="M0 300h232v18H0z" fill="#b9cdd3" />
    <path d="M0 404h232v3H0zM0 492h232v3H0zM112 318h3v86h-3zM40 407h3v85h-3zM176 407h3v85h-3zM112 495h3v85h-3z" fill="#cbd9de" />
    {/* Camera */}
    <path d="M196 232h36v12h-36z" fill="#505050" />
    <g transform="rotate(-14 150 232)">
      <path d="M92 206h112a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H92z" fill="#fff" />
      <path d="M72 200h108v10H72z" fill="#b9cdd3" />
      <path d="M78 208h18v42H78z" fill="#2b3337" />
      <path d="M72 216h8v26h-8z" fill="#fb9a33" />
    </g>
    {/* Pillar */}
    <path d="M232 180h200v400H232z" fill="#fff" />
    <path d="M404 180h28v400h-28z" fill="#dde8eb" />
    <path d="M216 156h232v24H216z" fill="#b9cdd3" />
    {/* Lamp */}
    <circle className="gate-glow" cx="332" cy="114" fill="#fb9a33" r="66" />
    <path d="M304 142h56v14h-56z" fill="#505050" />
    <path d="M308 142v-26a24 24 0 0 1 48 0v26z" fill="#fb9a33" />
    <path d="M318 136v-20a14 14 0 0 1 8-12v32z" fill="#ffc98c" />
    {/* Intercom with card reader */}
    <rect fill="#444c50" height="226" rx="12" width="116" x="260" y="224" />
    <circle cx="318" cy="266" fill="#1c2225" r="25" />
    <circle cx="318" cy="266" fill="#058eac" r="12" />
    <circle cx="313" cy="261" fill="#d9eef3" r="4" />
    <path d="M276 308h54v16h-54zM276 334h54v16h-54z" fill="#fff" />
    <circle cx="350" cy="316" fill="#b9cdd3" r="9" />
    <circle cx="350" cy="342" fill="#b9cdd3" r="9" />
    <path d="M276 366h84v4h-84zM276 376h84v4h-84z" fill="#1c2225" />
    <rect fill="#058eac" height="44" rx="6" width="84" x="276" y="392" />
    <path d="M306 402a18 18 0 0 1 0 24M316 397a26 26 0 0 1 0 34M326 392a34 34 0 0 1 0 44" fill="none" stroke="#fff" strokeWidth="4" />
    {/* Photocell and key switch */}
    <rect fill="#444c50" height="46" rx="6" width="34" x="276" y="490" />
    <circle cx="293" cy="508" fill="#fb9a33" r="8" />
    <rect fill="#444c50" height="46" rx="6" width="34" x="326" y="490" />
    <circle cx="343" cy="513" fill="#b9cdd3" r="10" />
    <path d="M341 506h4v14h-4z" fill="#1c2225" />
  </svg>
)
