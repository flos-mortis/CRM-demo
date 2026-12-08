import { Navigate, useLocation } from 'react-router-dom'
import { LoginForm } from './LoginForm'
import { useAuth } from './useAuth'

export function LoginPage() {
  const { user } = useAuth()
  const location = useLocation()

  const from =
    (location.state as { from?: { pathname: string } } | null)?.from?.pathname ??
    '/contacts'

  if (user) {
    return <Navigate to={from} replace />
  }

  return (
    <main>
      <h1>Вход</h1>
      <p>Демо-доступ: demo / demo123</p>
      <LoginForm />
    </main>
  )
}