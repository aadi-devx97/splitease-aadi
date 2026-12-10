import { useState } from 'react'
import '../styles/ExpenseList.css'

function ExpenseList({ expenses, onDeleteExpense }) {
  const [deletingId, setDeletingId] = useState(null)

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  )

  async function handleDelete(id) {
    try {
      setDeletingId(id)
      await onDeleteExpense(id)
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
              <span></span>
            </div>

            {expenses.map(expense => {
              const isDeleting = deletingId === expense._id

              return (
                <div className="expense-row" key={expense._id}>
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

                  <button
                    type="button"
                    className="delete-expense"
                    onClick={() => handleDelete(expense._id)}
                    disabled={deletingId !== null}
                    aria-label={`Delete ${expense.description}`}
                  >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                  </button>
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
