import { homePage } from '@/components/routes'

const route = homePage('/')
export const generateMetadata = route.generateMetadata
export default route.Page
