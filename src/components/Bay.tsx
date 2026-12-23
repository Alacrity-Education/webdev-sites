import React from 'react'

/** One drawing of the row on the front page: an opening in the wall with the product the firm makes for it.
 *  In every bay the product itself is cobalt, the window around it white. */
export type Kind = 'pvc' | 'aluminiu' | 'plase' | 'verticale' | 'orizontale' | 'glafuri' | 'rulouri' | 'garaj'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const R: React.FC<{ c: string; x: number; y: number; w: number; h: number }> = ({ c, x, y, w, h }) => <rect className={c} height={h} width={w} x={x} y={y} />

/** A white window with two leaves. */
const Window: React.FC = () => (
  <>
    <R c="b-frame" h={104} w={116} x={42} y={32} />
    <R c="b-glass" h={84} w={42} x={52} y={42} />
    <R c="b-glass" h={84} w={42} x={106} y={42} />
    <path className="b-handle" d="M100 80v14" />
  </>
)

const BAYS: Record<Kind, React.ReactNode> = {
  pvc: (
    <>
      <R c="b-frame" h={80} w={74} x={34} y={26} />
      <R c="b-glass" h={60} w={54} x={44} y={36} />
      <R c="b-frame" h={124} w={62} x={108} y={26} />
      <R c="b-glass" h={62} w={42} x={118} y={36} />
      <path className="b-amber" d="M118 36h14v26h-14zM146 62h14v36h-14z" />
      <path className="b-cobalt" d="M132 72h14v26h-14zM146 36h14v12h-14z" />
      <path className="b-lead" d="M132 36v62M146 36v62M118 62h42M118 80l14 18M146 48h14" />
      <R c="b-panel" h={36} w={42} x={118} y={106} />
      <path className="b-handle" d="M113 92v14" />
      <path className="b-handle" d="M71 101h12" />
    </>
  ),
  aluminiu: (
    <>
      <R c="b-cobalt" h={130} w={176} x={12} y={20} />
      {[18, 62, 106, 150].map((x) => (
        <R c="b-glass" h={30} key={x} w={x === 150 ? 32 : 38} x={x} y={26} />
      ))}
      {[18, 62, 106, 150].map((x) => (
        <R c="b-glass" h={82} key={x} w={x === 150 ? 32 : 38} x={x} y={62} />
      ))}
      <path className="b-pull" d="M96 96v22M110 96v22" />
    </>
  ),
  plase: (
    <>
      <Window />
      <R c="b-net" h={88} w={46} x={104} y={40} />
      <path className="b-mesh" d={range(8).map((i) => `M${109.1 + i * 5.1} 42v84`).join('') + range(16).map((i) => `M106 ${47 + i * 5}h42`).join('')} />
    </>
  ),
  verticale: (
    <>
      <Window />
      <R c="b-cobalt" h={6} w={108} x={46} y={38} />
      {range(9).map((i) => (
        <R c="b-cobalt" h={80} key={i} w={6.4} x={49 + i * 11.8} y={46} />
      ))}
    </>
  ),
  orizontale: (
    <>
      <Window />
      <path className="b-slats" d={[52, 106].flatMap((x) => range(11).map((i) => `M${x} ${45 + i * 6}h42`)).join('')} />
      <path className="b-cord" d="M92 42v76M146 42v76" />
    </>
  ),
  glafuri: (
    <>
      <Window />
      <path className="b-cobalt" d="M34 136h132l8 12H26z" />
    </>
  ),
  rulouri: (
    <>
      <Window />
      <R c="b-cobalt" h={22} w={124} x={38} y={22} />
      <R c="b-shutter" h={48} w={116} x={42} y={44} />
      <path className="b-lead b-white" d={range(5).map((i) => `M42 ${52 + i * 8}h116`).join('')} />
    </>
  ),
  garaj: (
    <>
      <R c="b-frame" h={120} w={148} x={26} y={30} />
      {range(4).map((i) => (
        <R c="b-cobalt" h={25} key={i} w={132} x={34} y={38 + i * 28} />
      ))}
      <path className="b-pull" d="M92 138h16" />
    </>
  ),
}

export const Bay: React.FC<{ kind: Kind }> = ({ kind }) => (
  <svg aria-hidden="true" className="bay" viewBox="0 0 200 156">
    {BAYS[kind]}
  </svg>
)
