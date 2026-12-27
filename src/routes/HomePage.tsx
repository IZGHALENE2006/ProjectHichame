import { lazy } from 'react'

// Used by the measured Experiences entry. Other direct visits retain Home's
// immediate import; React Router shares the existing Suspense UI on navigation.
const HomePage = lazy(() => import('../components/Home'))

export default HomePage
