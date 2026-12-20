import { useState } from 'react'
import '../styles/ExpenseForm.css'

function ExpenseForm({ members, onAddExpense }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) return

    const trimmedDescription = description.trim()
    const numericAmount = Number(amount)

    if (!trimmedDescription) {
      setError('Please enter an expense description.')
      return
    }

    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount greater than zero.')
      return
    }

    if (!paidBy || !members.includes(paidBy)) {
      setError('Please select who paid for this expense.')
      return
    }

    try {
      setSubmitting(true)
      setError('')

      await onAddExpense({
        description: trimmedDescription,
        amount: numericAmount,
        paidBy,
      })

      setDescription('')
      setAmount('')
      setPaidBy('')
    } catch (error) {
      setError(error.message || 'Unable to save the expense. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="expense-form-section">
      <div className="expense-form-heading">
        <p className="eyebrow">ADD A TRANSACTION</p>
        <h3>Record an expense</h3>
      </div>

      {members.length < 2 ? (
        <p className="form-notice">
          Add at least two flatmates before recording expenses.
        </p>
      ) : (
        <form className="expense-form" onSubmit={handleSubmit}>
          <div className="form-field description-field">
            <label htmlFor="expense-description">What was it for?</label>
            <input
              id="expense-description"
              type="text"
              placeholder="e.g. Monthly electricity bill"
              value={description}
              disabled={submitting}
              onChange={event => {
                setDescription(event.target.value)
                setError('')
              }}
              maxLength={100}
            />
          </div>

          <div className="form-field">
            <label htmlFor="expense-amount">Amount (₹)</label>
            <input
              id="expense-amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              disabled={submitting}
              onChange={event => {
                setAmount(event.target.value)
                setError('')
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="expense-payer">Paid by</label>
            <select
              id="expense-payer"
              value={paidBy}
              disabled={submitting}
              onChange={event => {
                setPaidBy(event.target.value)
                setError('')
              }}
            >
              <option value="">Select flatmate</option>
              {members.map(member => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="add-expense-button"
            disabled={submitting}
          >
            {submitting ? 'Saving expense...' : 'Add expense'} <span>↗</span>
          </button>

          {submitting && (
            <p className="form-notice" role="status">
              Please wait while we save your expense.
            </p>
          )}

          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
      )}
    </section>
  )
}

export default ExpenseForm
