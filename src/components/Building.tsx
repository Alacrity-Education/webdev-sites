import React from 'react'

/** Small elevations of what the company builds, all in one manner: white walls, green roof, a ground line. */
const wall = { fill: '#fff', stroke: 'var(--navy)', strokeWidth: 2.5 }
const roof = { fill: 'var(--green)' }
const dark = { fill: 'var(--navy)' }
const thin = { fill: 'none', stroke: 'var(--navy)', strokeWidth: 1.75 }

const DRAWINGS = {
  // Cold store: closed box, insulated sliding door, cooling units on the roof
  frig: (
    <>
      <path d="M58 32h34v14H58zM108 32h34v14h-34z" {...wall} />
      <circle cx="75" cy="39" r="4" {...dark} />
      <circle cx="125" cy="39" r="4" {...dark} />
      <path d="M20 46h200v82H20z" {...wall} />
      <path d="M16 44h208v12H16z" {...roof} />
      <path d="M92 74h50v54H92z" {...wall} />
      <path d="M84 72h110M134 96v12" {...thin} />
    </>
  ),
  // Controlled atmosphere: row of sealed cells, fruit crates in front
  fructe: (
    <>
      <path d="M20 58h200v70H20z" {...wall} />
      <path d="M12 60 120 24 228 60z" {...roof} />
      <path d="M36 78h30v50H36zM80 78h30v50H80zM124 78h30v50h-30z" {...wall} />
      <circle cx="51" cy="96" r="5" {...thin} />
      <circle cx="95" cy="96" r="5" {...thin} />
      <circle cx="139" cy="96" r="5" {...thin} />
      <path d="M170 104h36v24h-36zM170 80h36v24h-36z" {...wall} />
      <g {...roof}>
        <circle cx="179" cy="98" r="5" />
        <circle cx="188" cy="98" r="5" />
        <circle cx="197" cy="98" r="5" />
        <circle cx="179" cy="122" r="5" />
        <circle cx="188" cy="122" r="5" />
        <circle cx="197" cy="122" r="5" />
      </g>
    </>
  ),
  // Industrial hall: two pitched bays, large doors
  hala: (
    <>
      <path d="M16 62h208v66H16z" {...wall} />
      <path d="M8 64 68 34 120 60 172 34 232 64z" {...roof} />
      <path d="M40 82h56v46H40zM144 82h56v46h-56z" {...wall} />
      <path d="M40 97h56M40 112h56M144 97h56M144 112h56" {...thin} />
    </>
  ),
  // Food industry: hall with silos
  alimentar: (
    <>
      <path d="M16 66h136v62H16z" {...wall} />
      <path d="M8 68 84 40 160 68z" {...roof} />
      <path d="M36 88h40v40H36z" {...wall} />
      <path d="M36 101h40M36 114h40M96 88h40v16H96zM116 88v16" {...thin} />
      <path d="M168 36h24v68l-12 12-12-12zM198 36h24v68l-12 12-12-12z" {...wall} />
      <path d="M168 128v-24M192 128v-24M198 128v-24M222 128v-24" {...thin} />
      <path d="M166 38 180 24 194 38zM196 38 210 24 224 38z" {...roof} />
    </>
  ),
  // Commercial space: shop front
  comercial: (
    <>
      <path d="M20 44h200v84H20z" {...wall} />
      <path d="M14 40h212v24H14z" {...roof} />
      <path d="M34 76h52v52H34zM154 76h52v52h-52zM98 76h44v52H98z" {...wall} />
      <path d="M120 76v52M60 76v52M180 76v52" {...thin} />
    </>
  ),
  // Attic conversion: the roof is the part that matters
  mansarda: (
    <>
      <path d="M52 84h136v44H52z" {...wall} />
      <path d="M42 86 66 40 120 16 174 40 198 86z" {...roof} />
      <path d="M78 50h24v26H78zM138 50h24v26h-24zM108 50h24v26h-24z" {...wall} />
      <path d="M108 100h24v28h-24zM70 98h20v16H70zM150 98h20v16h-20z" {...thin} />
    </>
  ),
  // Offices
  birouri: (
    <>
      <path d="M48 28h144v100H48z" {...wall} />
      <path d="M42 22h156v10H42z" {...roof} />
      <path d="M60 44h120v14H60zM60 70h120v14H60zM60 96h44v14H60zM136 96h44v14h-44z" {...thin} />
      <path d="M84 44v14M108 44v14M132 44v14M156 44v14M84 70v14M108 70v14M132 70v14M156 70v14" {...thin} />
      <path d="M110 96h20v32h-20z" {...dark} />
    </>
  ),
  // Insulated panels: a stack ready for delivery
  panouri: (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M36 ${100 - i * 20}h168v16H36z`} fill="var(--tint)" />
          <path d={`M36 ${100 - i * 20}h168M36 ${116 - i * 20}h168`} {...thin} strokeWidth="3" />
        </g>
      ))}
      <path d="M56 116h20v12H56zM110 116h20v12h-20zM164 116h20v12h-20z" {...dark} />
    </>
  ),
}

export type BuildingName = keyof typeof DRAWINGS

export const Building: React.FC<{ name: BuildingName }> = ({ name }) => (
  <svg aria-hidden="true" className="building" viewBox="0 0 240 130">
    {DRAWINGS[name]}
    <path d="M0 128.5h240" stroke="var(--navy)" strokeWidth="3" />
  </svg>
)
