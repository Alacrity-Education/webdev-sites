import { homePage } from '@/components/routes'

const route = homePage('/en')
export const generateMetadata = route.generateMetadata
export default route.Page
