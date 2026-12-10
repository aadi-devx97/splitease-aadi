const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const REQUEST_TIMEOUT = 120000
const GET_RETRY_DELAY = 2000
const MAX_GET_ATTEMPTS = 2

const sendRequest = async (endpoint, options) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
      signal: controller.signal,
    })

    const data = await response.json().catch(() => ({}))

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

export const getPeople = () => request('/people')

export const addPerson = (name) =>
  request('/people', {
    method: 'POST',
    body: JSON.stringify({ name }),
  })

export const deletePerson = (id) =>
  request(`/people/${id}`, {
    method: 'DELETE',
  })

export const getExpenses = () => request('/expenses')

export const addExpense = (expense) =>
  request('/expenses', {
    method: 'POST',
    body: JSON.stringify(expense),
  })

export const updateExpense = (id, updates) =>
  request(`/expenses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  })

export const deleteExpense = (id) =>
  request(`/expenses/${id}`, {
    method: 'DELETE',
  })
