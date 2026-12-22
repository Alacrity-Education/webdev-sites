import React from 'react'

/** Elevations of windows and doors, drawn for this proposal the way joinery drawings show them: the lines of a sash
 *  meet at the handle, a triangle pointing up tilts, an arrow slides. */
export type Kind = 'fereastra' | 'usa' | 'glisanta' | 'hst' | 'oscilo'

const Sash: React.FC<{ x: number; y: number; w: number; h: number; turn?: 'left' | 'right'; tilt?: boolean; handle?: boolean }> = ({ x, y, w, h, turn, tilt, handle }) => {
  const [a, b] = [x + 7, x + w - 7]
  const [c, d] = [y + 7, y + h - 7]
  return (
    <>
      <rect className="dw-sash" height={h} width={w} x={x} y={y} />
      <rect className="dw-glass" height={h - 14} width={w - 14} x={a} y={c} />
      {/* `turn` is the side of the handle */}
      {turn && <path className="dw-line" d={turn === 'right' ? `M${a} ${c}L${b} ${(c + d) / 2}L${a} ${d}` : `M${b} ${c}L${a} ${(c + d) / 2}L${b} ${d}`} />}
      {tilt && <path className="dw-line" d={`M${a} ${d}L${(a + b) / 2} ${c}L${b} ${d}`} />}
      {(turn || handle) && <path className="dw-handle" d={`M${turn === 'left' ? x + 3.5 : x + w - 3.5} ${y + h / 2 - 2}v12`} />}
    </>
  )
}
const Frame: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => <rect className="dw-frame" height={h} width={w} x={x} y={y} />
const Arrow: React.FC<{ d: string; tip: [number, number] }> = ({ d, tip: [x, y] }) => (
  <>
    <path className="dw-arrow" d={d} />
    <path className="dw-tip" d={`M${x} ${y}l-9 -5v10z`} />
  </>
)

export const Drawing: React.FC<{ kind: Kind }> = ({ kind }) => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 200 170">
    {kind !== 'fereastra' && <path className="dw-ground" d="M4 162h192" />}
    {kind === 'fereastra' && (
      <>
        <Frame h={112} w={140} x={30} y={30} />
        <Sash h={102} turn="right" w={64} x={35} y={35} />
        <Sash h={102} tilt turn="left" w={64} x={101} y={35} />
      </>
    )}
    {kind === 'usa' && (
      <>
        <Frame h={148} w={108} x={46} y={14} />
        <Sash h={138} turn="right" w={66} x={51} y={19} />
        <Sash h={138} w={30} x={119} y={19} />
      </>
    )}
    {kind === 'glisanta' && (
      <>
        <Frame h={122} w={164} x={18} y={40} />
        <Sash h={112} handle w={76} x={23} y={45} />
        <Sash h={112} w={76} x={101} y={45} />
        <Arrow d="M40 101H74" tip={[82, 101]} />
      </>
    )}
    {kind === 'hst' && (
      <>
        <Frame h={148} w={184} x={8} y={14} />
        <Sash h={138} handle w={86} x={13} y={19} />
        <Sash h={138} w={86} x={101} y={19} />
        <Arrow d="M32 102V88H74" tip={[82, 88]} />
      </>
    )}
    {kind === 'oscilo' && (
      <>
        <Frame h={122} w={164} x={18} y={40} />
        <Sash h={112} handle tilt w={76} x={23} y={45} />
        <Sash h={112} w={76} x={101} y={45} />
        <Arrow d="M40 124H74" tip={[82, 124]} />
      </>
    )}
  </svg>
)

/** What an offer needs first: the width and the height. */
export const Measure: React.FC<{ width: string; height: string }> = ({ width, height }) => (
  <svg aria-hidden="true" className="drawing measure" viewBox="0 0 320 270">
    <Frame h={190} w={216} x={12} y={12} />
    <Sash h={176} turn="right" w={99} x={19} y={19} />
    <Sash h={176} tilt turn="left" w={99} x={122} y={19} />
    <path className="dw-dim" d="M12 214v20M228 214v20M12 226H228M240 12h20M240 202h20M252 12V202" />
    <path className="dw-tick" d="M8 230l8-8M224 230l8-8M248 16l8-8M248 206l8-8" />
    <text textAnchor="middle" x="120" y="252">
      {width}
    </text>
    <text textAnchor="middle" transform="translate(274 107) rotate(-90)">
      {height}
    </text>
  </svg>
)
