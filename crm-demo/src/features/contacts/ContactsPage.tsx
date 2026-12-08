import { useAuth } from '../auth/useAuth'

export function ContactsPage() {
  const { user, logout } = useAuth()

  return (
    <main>
      <header>
        <span>Привет, {user?.username}</span>
        <button onClick={logout}>Выйти</button>
      </header>
      <h1>Контакты</h1>
    </main>
  )
}