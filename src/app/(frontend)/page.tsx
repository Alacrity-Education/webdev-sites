import Page, { generateMetadata as meta } from './[...slug]/page'

const params = Promise.resolve({})
export default function Home() {
  return <Page params={params} />
}
export const generateMetadata = () => meta({ params })
