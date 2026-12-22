import React from 'react'

import { pageMetadata, SitePage } from '../SitePage'

export default function Home() {
  return <SitePage slug="home" />
}

export const generateMetadata = () => pageMetadata('home')
