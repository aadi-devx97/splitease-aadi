import { useEffect, useState } from 'react'
import Header from '../components/Header'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import BalanceSection from '../components/BalanceSection'
import SettlementSection from '../components/SettlementSection'
import {
  calculateTotalSpent,
  calculateEqualShare,
  calculateBalances,
} from '../utils/expenseCalculations'
import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from '../services/api'
import '../styles/ExpensePage.css'

function ExpensePage({ group, onBack }) {
  const [expenses, setExpenses] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const members = group.members

  useEffect(() => {
    let ignore = false

    getExpenses(group._id)
      .then(response => {
        if (!ignore) {
          setExpenses(response.data)
          setStatus('ready')
        }
      })
      .catch(error => {
        if (!ignore) {
          setError(error.message || 'Unable to load expenses')
          setStatus('error')
        }
      })

    return () => {
      ignore = true
    }
  }, [group._id])

  async function handleRetry() {
    try {
      setStatus('loading')
      setError('')

      const response = await getExpenses(group._id)

      setExpenses(response.data)
      setStatus('ready')
    } catch (error) {
      setError(error.message || 'Unable to load expenses')
      setStatus('error')
    }
  }

  const totalSpent = calculateTotalSpent(expenses)
  const equalShare = calculateEqualShare(totalSpent, members.length)
  const balances = calculateBalances(members, expenses)

  async function handleAddExpense(expense) {
    const response = await addExpense(group._id, expense)

    setExpenses(previous => [response.data, ...previous])
    setRefreshKey(previous => previous + 1)
  }

  async function handleUpdateExpense(id, updatedData) {
    const response = await updateExpense(group._id, id, updatedData)

    setExpenses(previous =>
      previous.map(expense =>
        expense._id === id ? response.data : expense
      )
    )

    setRefreshKey(previous => previous + 1)
  }

  async function handleDeleteExpense(id) {
    await deleteExpense(group._id, id)

    setExpenses(previous =>
      previous.filter(expense => expense._id !== id)
    )

    setRefreshKey(previous => previous + 1)
  }

  if (status === 'loading') {
    return <div className="connection-state">Loading group expenses...</div>
  }

  if (status === 'error') {
    return (
      <div className="connection-state">
        <p>{error}</p>
        <button type="button" onClick={handleRetry}>Try again</button>
        <button type="button" onClick={onBack}>Back to groups</button>
      </div>
    )
  }

  return (
    <main className="expense-page">
      <div className="page-container">
        <Header groupName={group.name} />

        <button type="button" onClick={onBack}>
          ← Back to groups
        </button>

        <section className="page-intro">
          <p className="eyebrow">YOUR GROUP LEDGER</p>
          <h1>{group.name}</h1>
          <p className="intro-description">
            Track shared expenses and keep everyone's balance fair.
          </p>
        </section>

        {error && (
          <p role="alert" className="form-error">{error}</p>
        )}

        <section className="dashboard-content">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GROUP MEMBERS</p>
              <h2>The group ledger</h2>
            </div>

            <span className="member-count">
              {members.length} members
            </span>
          </div>

          <div className="group-members-list">
            {members.map(member => (
              <span key={member}>{member}</span>
            ))}
          </div>

          <ExpenseForm
            members={members}
            onAddExpense={handleAddExpense}
          />

          <ExpenseList
            expenses={expenses}
            members={members}
            onUpdateExpense={handleUpdateExpense}
            onDeleteExpense={handleDeleteExpense}
          />

          <BalanceSection
            balances={balances}
            totalSpent={totalSpent}
            equalShare={equalShare}
          />

          <SettlementSection
            groupId={group._id}
            refreshKey={refreshKey}
          />
        </section>
      </div>
    </main>
  )
}

export default ExpensePage
