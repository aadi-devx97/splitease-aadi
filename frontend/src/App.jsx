import { useEffect, useState } from 'react'
import AuthPage from './pages/AuthPage'
import GroupsPage from './pages/GroupsPage'
import ExpensePage from './pages/ExpensePage'
import {
  getCurrentUser,
  getToken,
  clearToken,
} from './services/api'

function App() {
  const [user, setUser] = useState(null)
  const [selectedGroup, setSelectedGroup] = useState(null)
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    const handleLogout = () => {
      setUser(null)
      setSelectedGroup(null)
      setStatus('login')
    }

    window.addEventListener('auth:logout', handleLogout)

    const verifyUser = async () => {
      if (!getToken()) {
        setStatus('login')
        return
      }

      try {
        const response = await getCurrentUser()
        setUser(response.user)
        setStatus('authenticated')
      } catch {
        clearToken()
        setStatus('login')
      }
    }

    verifyUser()

    return () => {
      window.removeEventListener('auth:logout', handleLogout)
    }
  }, [])

  if (status === 'checking') {
    return <div>Checking your session...</div>
  }

  if (status === 'login') {
    return (
      <AuthPage
        onLogin={(loggedInUser) => {
          setUser(loggedInUser)
          setStatus('authenticated')
        }}
      />
    )
  }

  if (selectedGroup) {
    return (
      <ExpensePage
        group={selectedGroup}
        onBack={() => setSelectedGroup(null)}
      />
    )
  }

  return (
    <GroupsPage
      user={user}
      onOpenGroup={setSelectedGroup}
      onLogout={() => {
        clearToken()
        setUser(null)
        setSelectedGroup(null)
        setStatus('login')
      }}
    />
  )
}

export default App