import React from 'react'

import { Go } from './Go'

/**
 * Orarul, adresele și telefoanele vin de pe complexulmuzealbn.ro, pe care instituția nu îl
 * mai actualizează. Eticheta stă o dată în fiecare bloc care le arată.
 */
export const SourceNote: React.FC<{ what?: string }> = ({ what = 'Program preluat' }) => (
  <p className="source">
    {what} de pe <span className="nowrap">site-ul</span> anterior; verificați pe <Go href="https://cmbn.ro/" label="cmbn.ro" />
  </p>
)
