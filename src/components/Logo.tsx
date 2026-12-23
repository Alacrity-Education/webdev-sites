import React from 'react'
import { Ring } from './Ring'

export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <span className="logo">
    <Ring tone={white ? 'white' : 'flat'} />
    <span>{'Divers\u00a0Util Service'}</span>
  </span>
)
