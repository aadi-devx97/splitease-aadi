const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const REQUEST_TIMEOUT = 120000
const GET_RETRY_DELAY = 2000
const MAX_GET_ATTEMPTS = 2

export const getToken = () => localStorage.getItem('token')

export const setToken = (token) => {
  localStorage.setItem('token', token)
}

export const clearToken = () => {
  localStorage.removeItem('token')
}

const sendRequest = async (endpoint, options = {}) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

  try {
    const token = getToken()

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
      signal: controller.signal,
    })

    const data = await response.json().catch(() => ({}))

    if (response.status === 401) {
      clearToken()
      window.dispatchEvent(new Event('auth:logout'))
    }

    if (!response.ok) {
      const error = new Error(data.message || `Request failed (${response.status})`)
      error.status = response.status
      throw error
    }

    return data
  } finally {
    clearTimeout(timeout)
  }
}

const request = async (endpoint, options = {}) => {
  const method = (options.method || 'GET').toUpperCase()
  const canRetry = method === 'GET'
  const attempts = canRetry ? MAX_GET_ATTEMPTS : 1

  let lastError

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await sendRequest(endpoint, options)
    } catch (error) {
      lastError = error

      if (error.name === 'AbortError') {
        lastError = new Error('The server took too long to respond. Please try again.')
        lastError.name = 'AbortError'
      }

      const shouldRetry =
        canRetry &&
        attempt < attempts &&
        (
          error.name === 'TypeError' ||
          error.name === 'AbortError' ||
          error.status >= 500
        )

      if (!shouldRetry) {
        throw lastError
      }

      await new Promise(resolve => setTimeout(resolve, GET_RETRY_DELAY))
    }
  }

  throw lastError
}

export const registerUser = (userData) =>
  request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  })

export const loginUser = (credentials) =>
  request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })

export const getCurrentUser = () => request('/auth/me')

export const getGroups = () => request('/groups')

export const createGroup = (groupData) =>
  request('/groups', {
    method: 'POST',
    body: JSON.stringify(groupData),
  })

export const deleteGroup = (id) =>
  request(`/groups/${id}`, {
    method: 'DELETE',
  })

export const getExpenses = (groupId) =>
  request(`/groups/${groupId}/expenses`)

export const addExpense = (groupId, expense) =>
  request(`/groups/${groupId}/expenses`, {
    method: 'POST',
    body: JSON.stringify(expense),
  })

export const updateExpense = (groupId, expenseId, updates) =>
  request(`/groups/${groupId}/expenses/${expenseId}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  })

export const deleteExpense = (groupId, expenseId) =>
  request(`/groups/${groupId}/expenses/${expenseId}`, {
    method: 'DELETE',
  })

export const getSettlements = (groupId) =>
  request(`/groups/${groupId}/settlements`)
