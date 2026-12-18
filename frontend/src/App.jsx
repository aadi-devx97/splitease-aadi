import { useEffect, useState } from 'react'
import ExpensePage from './pages/ExpensePage'
import {
  getCurrentUser,
  getToken,
  clearToken,
} from './services/api'

function App() {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    const handleLogout = () => {
      setUser(null)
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
    return <div>Authentication screen coming next...</div>
  }

  return <ExpensePage user={user} />
}

export default App