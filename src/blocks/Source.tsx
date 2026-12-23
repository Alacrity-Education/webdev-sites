import React from 'react'
import { Md } from '@/components/Md'

/** One short line under the last section, such as the request to phone. */
export const Source: React.FC<{ text: string }> = ({ text }) => (
  <p className="wrap source">
    <Md>{text}</Md>
  </p>
)
