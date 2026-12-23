import React from 'react'
import { joined } from './Md'

/** Something the firm still has to supply. */
export const Missing: React.FC<{ children: string }> = ({ children }) => (
  <span className="placeholder">
    <strong>De completat:</strong> {joined(children)}
  </span>
)
