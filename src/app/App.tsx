import { BrowserRouter as Router } from 'react-router-dom'
import { useAuth } from '@/features/auth'
import { ErrorBoundary } from '@/shared/components/ErrorBoundary'
import { Toaster } from '@/shared/components/Toast'
import AppRoutes from './routes'

export default function App() {
  const { session, loading } = useAuth()

  if (loading) {
    return null
  }

  return (
    <Router>
      <ErrorBoundary>
        <AppRoutes session={session} />
        <Toaster />
      </ErrorBoundary>
    </Router>
  )
}
