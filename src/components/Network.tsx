/** The five lines drawn as a scheme, in the manner of a transit map. Not to scale. */
const stops = [
  { name: 'Satu Mare', x: 372, y: 62, tx: 372, ty: 34 },
  { name: 'Berveni', x: 232, y: 62, tx: 232, ty: 34 },
  { name: 'Foieni', x: 112, y: 132, tx: 112, ty: 104 },
  { name: 'Urziceni', x: 112, y: 232, tx: 142, ty: 270 },
  { name: 'Urziceni Pădure', x: 40, y: 304, tx: 14, ty: 340, start: true },
  { name: 'Tășnad', x: 262, y: 312, tx: 262, ty: 348 },
  { name: 'Săcășeni', x: 392, y: 312, tx: 392, ty: 348 },
]
export const Network = () => (
  <svg className="network" viewBox="0 0 460 364" role="img" aria-label="Schema curselor: din Carei spre Satu Mare, Tășnad, Berveni, Foieni, Urziceni și Urziceni Pădure; din Tășnad spre Săcășeni.">
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path className="minor" d="M232 62V202M232 202L112 132V232M232 202L112 232L40 304M262 312H392" />
      <path className="major" d="M372 62L232 202L262 312" />
    </g>
    {stops.map((s) => (
      <g key={s.name}>
        <circle cx={s.x} cy={s.y} r="9" />
        <text x={s.tx} y={s.ty} textAnchor={s.start ? 'start' : 'middle'}>{s.name}</text>
      </g>
    ))}
    <circle className="hub" cx="232" cy="202" r="15" />
    <text className="hub-name" x="258" y="211">Carei</text>
  </svg>
)
