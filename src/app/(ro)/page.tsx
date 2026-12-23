import { routes } from '../routes'

const { Page, generateMetadata: metadata } = routes('ro')
const home = { params: Promise.resolve({}) }

export const generateMetadata = () => metadata(home)
export default function Home() {
  return <Page {...home} />
}
