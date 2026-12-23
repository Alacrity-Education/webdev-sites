import { routes } from '../../routes'

const { Page, generateMetadata, generateStaticParams } = routes('ro')

export const dynamicParams = false
export { generateMetadata, generateStaticParams }
export default Page
