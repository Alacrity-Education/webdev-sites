import React from 'react'

/** Our own drawings. `hot` marks the areas that turn red when their activity is pointed at. */

/** Main distribution board, 130 x 120: main switch above, breakers in two rows. */
export const Board: React.FC = () => (
  <g className="a-board">
    <rect className="d-line hot" height="120" rx="5" width="130" />
    <rect className="d-fill" height="22" rx="2" width="34" x="48" y="10" />
    <rect className="d-on" height="8" width="8" x="68" y="17" />
    {[40, 80].map((y) => (
      <g key={y}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect className="d-fill" height="30" rx="2" width="15" x={11 + i * 18.6} y={y} />
            <rect className="d-on" height="9" width="7" x={15 + i * 18.6} y={y + (i === 4 && y === 80 ? 16 : 5)} />
          </g>
        ))}
      </g>
    ))}
  </g>
)

/** Hanging lamp; 0,0 is where the wire meets it. */
export const Lamp: React.FC = () => (
  <g className="a-lamp">
    <path className="d-line hot" d="M-8 0H8L34 30H-34Z" />
    <path className="d-line hot" d="M-13 30a13 13 0 0 0 26 0Z" />
  </g>
)

/** Double socket, 56 x 30. */
export const Socket: React.FC = () => (
  <g className="a-lamp">
    <rect className="d-line hot" height="30" rx="4" width="58" />
    {[16, 42].map((x) => (
      <g key={x}>
        <circle className="d-fill" cx={x - 4} cy="15" r="2.5" />
        <circle className="d-fill" cx={x + 4} cy="15" r="2.5" />
      </g>
    ))}
  </g>
)

/** Light switch, 24 x 34. */
export const Switch: React.FC = () => (
  <g className="a-lamp">
    <rect className="d-line hot" height="34" rx="4" width="24" />
    <rect className="d-fill" height="11" width="8" x="8" y="7" />
  </g>
)

/** Alarm siren for an outside wall, 44 x 62, with its sound. */
export const Siren: React.FC = () => (
  <g className="a-alarm">
    <path className="d-line hot" d="M0 0H30L44 14V48L30 62H0Z" />
    <path className="d-thin" d="M12 22H30M12 31H30M12 40H30" />
    <path className="d-thin" d="M56 17a22 22 0 0 1 0 28M67 7a38 38 0 0 1 0 48" />
  </g>
)

/** Motion detector for the corner of a room, 22 x 34. */
export const Detector: React.FC = () => (
  <g className="a-alarm">
    <path className="d-line hot" d="M22 0V34H10L0 24V0Z" />
    <circle className="d-fill" cx="11" cy="13" r="4" />
  </g>
)

/** A house cut open: one red wire comes in under the ground and feeds the board, the lamps, the socket and the alarm. */
export const House: React.FC = () => (
  <svg
    aria-label="Rajz: egy ház metszete. A föld alatt érkező piros vezeték a főelosztóba fut, onnan a lámpákhoz, a kapcsolóhoz, a konnektorhoz és a riasztóhoz."
    role="img"
    viewBox="0 0 760 600"
  >
    <path className="d-room" d="M112 214H648V520H112Z" />
    <path className="d-room d-line" d="M76 220 380 56 684 220Z" />
    <path className="d-line d-none" d="M112 220V520M648 220V520M112 366H648" />
    <path className="d-line d-none" d="M-2400 520H3200" />
    <path className="d-soft" d="M446 262H546V330H446ZM496 262V330M476 520V412H546V520" />
    <g className="d-wire">
      <path d="M-2400 560H187Q197 560 197 550V508" />
      <path d="M164 390V250Q164 240 174 240H340Q350 240 350 250V262" />
      <path d="M200 390V356Q200 346 210 346H600Q610 346 610 336V276M610 296H650" />
      <path d="M236 390V388Q236 382 244 382H590Q600 382 600 392V440M404 382V398" />
    </g>
    <g transform="translate(152 276)">
      <Switch />
    </g>
    <g transform="translate(350 258)">
      <Lamp />
    </g>
    <g transform="translate(404 396)">
      <Lamp />
    </g>
    <g transform="translate(571 440)">
      <Socket />
    </g>
    <g transform="translate(599 244)">
      <Detector />
    </g>
    <g transform="translate(651 266)">
      <Siren />
    </g>
    <g transform="translate(132 388)">
      <Board />
    </g>
  </svg>
)

/** One activity on its own, with its wire. */
export const Detail: React.FC<{ art: 'lamp' | 'board' | 'alarm' }> = ({ art }) => (
  <svg aria-hidden="true" viewBox="0 0 320 210">
    {art === 'lamp' && (
      <>
        <path className="d-wire" d="M-900 34H224Q234 34 234 44V150M54 34V80M140 34V62" />
        <g transform="translate(42 80)">
          <Switch />
        </g>
        <g transform="translate(140 60) scale(1.25)">
          <Lamp />
        </g>
        <g transform="translate(205 140)">
          <Socket />
        </g>
      </>
    )}
    {art === 'board' && (
      <>
        <path className="d-wire" d="M-900 188H150Q160 188 160 178V150M120 60V-60M160 60V-60M200 60V-60" />
        <g transform="translate(95 34)">
          <Board />
        </g>
      </>
    )}
    {art === 'alarm' && (
      <>
        <path className="d-wire" d="M-900 34H170Q180 34 180 44V92Q180 102 190 102H204M92 34V90" />
        <g transform="translate(77 84) scale(1.4)">
          <Detector />
        </g>
        <g transform="translate(200 62) scale(1.3)">
          <Siren />
        </g>
      </>
    )}
  </svg>
)
