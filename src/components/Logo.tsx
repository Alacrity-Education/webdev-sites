import React from 'react'
import { Ring } from './Ring'

export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <span className="logo">
    <Ring tone={white ? 'white' : 'flat'} />
    <span>Divers Util Service</span>
  </span>
)
