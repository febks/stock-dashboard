import { useState } from 'react'
import { useAuthStore } from './store/authStore'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DashboardPage } from './pages/DashboardPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

const queryClient = new QueryClient()

export default function App() {
  const token = useAuthStore((s) => s.token)
  const [page, setPage] = useState<'login' | 'register'>('login')

  if (token) return (
    <QueryClientProvider client={queryClient}>
      <DashboardPage />
    </QueryClientProvider>
  )

  return (
    <QueryClientProvider client={queryClient}>
      {page === 'login'
        ? <LoginPage onGoToRegister={() => setPage('register')} />
        : <RegisterPage onGoToLogin={() => setPage('login')} />}
    </QueryClientProvider>
  )
}