/** The company's wordmark, redrawn as lines: TERMO in red, PLUS+ in blue. `mono` is for dark backgrounds. */
export const Logo = ({ mono }: { mono?: boolean }) => (
  <svg className="logo" viewBox="0 0 1410 178" fill="none" strokeWidth="19" aria-hidden="true">
    <g stroke={mono ? '#fff' : '#ff4d4d'} strokeMiterlimit="10">
      <path d="M0 16H92M46 16V168" />
      <path d="M208 16H122V159H208M122 82H208" />
      <path d="M244 168V16H292A35.5 35.5 0 0 1 292 87H244M264 87L330 168" />
      <path d="M373 169L389 20L457 156L523 20L539 169" strokeMiterlimit="2" />
      <circle cx="657" cy="88" r="77" />
    </g>
    <g stroke={mono ? '#fff' : '#0085b2'}>
      <path d="M815 168V16H864A35 35 0 0 1 864 86H815" />
      <path d="M951 7V159H1024" />
      <path d="M1057 7V113A45.5 45.5 0 0 0 1148 113V7" />
      <path d="M1259 36C1250 21 1238 15 1225 15C1205 15 1193 28 1193 44C1193 62 1207 72 1226 84C1247 97 1261 109 1261 128C1261 148 1244 161 1225 161C1206 161 1192 150 1184 133" />
      <path d="M1297 88H1408M1352.5 32V144" />
    </g>
  </svg>
)
