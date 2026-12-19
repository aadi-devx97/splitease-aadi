import { useState } from 'react'
import { loginUser, registerUser, setToken } from '../services/api'
import '../styles/AuthPage.css'

function AuthPage({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = isRegistering
        ? await registerUser({ name, email, password })
        : await loginUser({ email, password })

      setToken(response.token)
      onLogin(response.user)
    } catch (error) {
      setError(error.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  function switchMode() {
    setIsRegistering(previous => !previous)
    setName('')
    setEmail('')
    setPassword('')
    setError('')
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>Split<span>Easy</span></h1>
          <p>Sharing expenses. Keeping friendships fair.</p>
        </div>

        <div className="auth-heading">
          <h2>{isRegistering ? 'Create your account' : 'Welcome back'}</h2>
          <p>
            {isRegistering
              ? 'Start managing your shared expenses.'
              : 'Log in to access your groups and expenses.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isRegistering && (
            <div className="form-field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={event => setName(event.target.value)}
                required
                minLength={2}
                maxLength={50}
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={event => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={event => setPassword(event.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && (
            <p className="auth-error" role="alert">{error}</p>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isRegistering
                ? 'Create account'
                : 'Log in'}
          </button>
        </form>

        <div className="auth-switch">
          {isRegistering
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button type="button" onClick={switchMode}>
            {isRegistering ? 'Log in' : 'Sign up'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default AuthPage