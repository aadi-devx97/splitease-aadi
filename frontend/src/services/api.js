const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const request = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong')
    }

    return data
  } catch (error) {
    throw new Error(error.message || 'Unable to connect to the server')
  }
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
