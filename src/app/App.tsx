import { useAuth } from '@/features/auth'
import ErrorBoundary from '@/shared/components/ErrorBoundary'
import { Toaster } from '@/shared/components/Toast'
import AppRoutes from './routes'

export default function App() {
  const { session, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Carregando...</div>
  }

  return (
    <ErrorBoundary>
      <AppRoutes session={session} />
      <Toaster />
    </ErrorBoundary>
  )
}
