import React from 'react'
import { joined } from '@/components/Md'

/** The one safety sentence of every rodenticide and insecticide. No other safety text is ours. */
export const Label: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap label-wrap">
    <p className="label-note">{joined(text)}</p>
  </div>
)
