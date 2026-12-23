import React from 'react'

const Box: React.FC<{ x: number; y: number; w: number; h?: number; lines: string[]; me?: boolean }> = ({ x, y, w, h = 76, lines, me }) => (
  <g className={me ? 'me' : undefined}>
    <rect height={h} width={w} x={x} y={y} />
    {lines.map((t, i) => (
      <text key={t} textAnchor="middle" x={x + w / 2} y={y + h / 2 + 9 + (i - (lines.length - 1) / 2) * 29}>
        {t}
      </text>
    ))}
  </g>
)

/** The way to the depot, redrawn from the sketch the company publishes. */
export const Sketch: React.FC = () => (
  <svg
    aria-label="Schița drumului prin comuna Vama: depozitul Naturasan este în spatele magazinului Chimice, vizavi de Complexul comercial, lângă drumul spre gara Vama."
    className="sketch"
    role="img"
    viewBox="0 0 680 500"
  >
    <g className="roads">
      <path d="M0 210H390L520 120H680" />
      <path d="M600 120V0" />
      <path d="M180 210V500" />
      <path className="lane" d="M180 390H280" />
    </g>
    <g className="ways">
      <text x="6" y="256">← Câmpulung</text>
      <text textAnchor="end" x="674" y="168">Suceava →</text>
      <text textAnchor="end" x="578" y="36">Moldovița ↑</text>
      <text x="6" y="484">Gara Vama ↓</text>
    </g>
    <Box lines={['Complex', 'comercial']} w={170} x={140} y={106} />
    <Box lines={['Școala']} h={52} w={120} x={330} y={76} />
    <Box lines={['Magazin Chimice']} h={62} w={230} x={216} y={242} />
    <Box h={92} lines={['Naturasan', 'str. Victoriei 72']} me w={250} x={280} y={344} />
  </svg>
)
