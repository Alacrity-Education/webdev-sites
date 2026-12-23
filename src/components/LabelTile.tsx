import React from 'react'

/** The arched label of the firm's bottles, drawn with the product's name, where there is no photo. */
export const LabelTile: React.FC<{ name: string; colour: string }> = ({ name, colour }) => (
  <span aria-hidden="true" className="label-tile" style={{ borderColor: colour }}>
    <span>{name}</span>
  </span>
)

/** The same arch, small, as the mark of a plant. */
export const Mark: React.FC<{ colour: string }> = ({ colour }) => (
  <span aria-hidden="true" className="mark" style={{ borderColor: colour }} />
)
