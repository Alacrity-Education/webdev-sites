import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

/** One wide picture on its own. */
export const Banner: React.FC<{ image: Media }> = ({ image }) => (
  <div className="wrap banner">
    <Picture media={image} />
  </div>
)
