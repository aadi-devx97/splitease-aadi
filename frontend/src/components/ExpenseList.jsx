import { useState } from 'react'
import '../styles/ExpenseList.css'

function ExpenseList({ expenses, members, onDeleteExpense, onUpdateExpense }) {
  const [deletingId, setDeletingId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  )

  function startEditing(expense) {
    setEditingId(expense._id)
    setDescription(expense.description)
    setAmount(String(expense.amount))
    setPaidBy(expense.paidBy)
    setError('')
  }

  function cancelEditing() {
    setEditingId(null)
    setDescription('')
    setAmount('')
    setPaidBy('')
    setError('')
  }

  async function handleUpdate(id) {
    const numericAmount = Number(amount)

    if (
      !description.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      !members.includes(paidBy)
    ) {
      setError('Enter a valid description, amount and group member.')
      return
    }

    try {
      setSaving(true)
      setError('')

      await onUpdateExpense(id, {
        description: description.trim(),
        amount: numericAmount,
        paidBy,
      })

      cancelEditing()
    } catch (error) {
      setError(error.message || 'Unable to update expense.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    try {
      setDeletingId(id)
      setError('')
      await onDeleteExpense(id)
    } catch (error) {
      setError(error.message || 'Unable to delete expense.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="expense-list-section">
      <div className="expense-list-heading">
        <div>
          <p className="eyebrow">TRANSACTION HISTORY</p>
          <h3>Recent expenses</h3>
        </div>

        <span className="expense-count">
          {expenses.length} {expenses.length === 1 ? 'transaction' : 'transactions'}
        </span>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {expenses.length === 0 ? (
        <div className="expense-empty">
          <p>No expenses recorded yet.</p>
          <span>Your household transactions will appear here.</span>
        </div>
      ) : (
        <>
          <div className="expense-table">
            <div className="expense-table-header">
              <span>DESCRIPTION</span>
              <span>PAID BY</span>
              <span>AMOUNT</span>
              <span>ACTIONS</span>
            </div>

            {expenses.map(expense => {
              const isDeleting = deletingId === expense._id
              const isEditing = editingId === expense._id

              return (
                <div className="expense-row" key={expense._id}>
                  {isEditing ? (
                    <>
                      <input
                        value={description}
                        onChange={event => setDescription(event.target.value)}
                        aria-label="Expense description"
                        maxLength={100}
                      />

                      <select
                        value={paidBy}
                        onChange={event => setPaidBy(event.target.value)}
                        aria-label="Paid by"
                      >
                        {members.map(member => (
                          <option key={member} value={member}>
                            {member}
                          </option>
                        ))}
                      </select>

                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={event => setAmount(event.target.value)}
                        aria-label="Expense amount"
                      />

                      <div className="expense-actions">
                        <button
                          type="button"
                          onClick={() => handleUpdate(expense._id)}
                          disabled={saving}
                        >
                          {saving ? 'Saving...' : 'Save'}
                        </button>

                        <button
                          type="button"
                          onClick={cancelEditing}
                          disabled={saving}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="expense-description">
                        <span className="expense-icon">₹</span>
                        <span>{expense.description}</span>
                      </div>

                      <span className="expense-payer">{expense.paidBy}</span>

                      <span className="expense-amount">
                        ₹{expense.amount.toLocaleString('en-IN', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>

                      <div className="expense-actions">
                        <button
                          type="button"
                          onClick={() => startEditing(expense)}
                          disabled={editingId !== null || deletingId !== null}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-expense"
                          onClick={() => handleDelete(expense._id)}
                          disabled={editingId !== null || deletingId !== null}
                          aria-label={`Delete ${expense.description}`}
                        >
                          {isDeleting ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>

          <div className="expense-list-total">
            <span>Total recorded expenses</span>
            <strong>
              ₹{totalSpent.toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>
        </>
      )}
    </section>
  )
}

export default ExpenseList