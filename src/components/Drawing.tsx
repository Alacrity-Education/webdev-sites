import React from 'react'

/** Three small drawings, one per product group: red frames and blue glass, as in the photo on the front page.
 *  They stand for the group and show no particular model. */
const SHAPES = {
  termopane: (
    <>
      <path className="d-glass" d="M18 22h38v76H18zM64 22h38v76H64z" />
      <path className="d-light" d="M18 62 50 22h6v8L18 78zM64 62l32-40h6v8L64 78z" />
      <path className="d-frame" d="M12 16h96v88H12zM60 16v88" />
      <path className="d-cord" d="M68 57v12" />
      <path className="d-sill" d="M6 108h108" />
    </>
  ),
  jaluzele: (
    <>
      <path className="d-glass" d="M18 24h84v80H18z" />
      <path className="d-slats" d="M18 30h84M18 38h84M18 46h84M18 54h84M18 62h84M18 70h84" />
      <path className="d-frame" d="M12 14h96v90H12zM12 22h96" />
      <path className="d-cord" d="M94 74v18" />
      <path className="d-sill" d="M6 108h108" />
    </>
  ),
  usi: (
    <>
      <path className="d-leaf" d="M34 14h52v94H34z" />
      <path className="d-frame" d="M30 108V10h60v98" />
      <path className="d-line" d="M43 23h34v32H43zM43 65h34v34H43z" />
      <path className="d-cord" d="M80 60h-8" />
      <path className="d-sill" d="M10 108h100" />
    </>
  ),
}
export type DrawingName = keyof typeof SHAPES

export const Drawing: React.FC<{ name: DrawingName }> = ({ name }) => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 120 120">
    {SHAPES[name]}
  </svg>
)
