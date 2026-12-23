import React from 'react'

export const Logo: React.FC<{ alt?: string }> = ({ alt = 'Germoil' }) => (
  <img alt={alt} className="logo" height={616} src="/germoil-logo.svg" width={2444} />
)
