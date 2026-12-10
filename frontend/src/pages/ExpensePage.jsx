import { useState, useEffect } from 'react'
import Header from '../components/Header'
import GroupSection from '../components/GroupSection'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import BalanceSection from '../components/BalanceSection'
import {
  calculateTotalSpent,
  calculateEqualShare,
  calculateBalances,
} from '../utils/expenseCalculations'
import {
  getPeople,
  addPerson,
  deletePerson,
  getExpenses,
  addExpense,
  deleteExpense,
} from '../services/api'
import '../styles/ExpensePage.css'

function ExpensePage() {
  const [members, setMembers] = useState([])
  const [expenses, setExpenses] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  async function loadData() {
    try {
      setStatus('loading')
      setError('')

      const [peopleResponse, expensesResponse] = await Promise.all([
        getPeople(),
        getExpenses(),
      ])

      setMembers(peopleResponse.data.map(person => person.name))
      setExpenses(expensesResponse.data)
      setStatus('ready')
    } catch (error) {
      setError(error.message || 'Unable to connect to the server.')
      setStatus('error')
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const totalSpent = calculateTotalSpent(expenses)
  const equalShare = calculateEqualShare(totalSpent, members.length)
  const balances = calculateBalances(members, expenses)

  async function handleAddMember(name) {
    try {
      setError('')
      const response = await addPerson(name)
      setMembers(previousMembers => [...previousMembers, response.data.name])
    } catch (error) {
      setError(error.message)
      throw error
    }
  }

  async function handleRemoveMember(name) {
    const hasExistingExpenses = expenses.some(
      expense => expense.paidBy === name
    )

    if (hasExistingExpenses) {
      const confirmed = window.confirm(
        `${name} has recorded expenses. Removing them will also delete those expenses. Continue?`
      )

      if (!confirmed) return
    }

    try {
      setError('')

      const peopleResponse = await getPeople()
      const matchingPerson = peopleResponse.data.find(
        person => person.name === name
      )

      if (!matchingPerson) {
        throw new Error('Person not found.')
      }

      await deletePerson(matchingPerson._id)

      setMembers(previousMembers =>
        previousMembers.filter(member => member !== name)
      )

      setExpenses(previousExpenses =>
        previousExpenses.filter(expense => expense.paidBy !== name)
      )
    } catch (error) {
      setError(error.message)
    }
  }

  async function handleAddExpense(expense) {
    try {
      setError('')
      const response = await addExpense(expense)
      setExpenses(previousExpenses => [response.data, ...previousExpenses])
    } catch (error) {
      setError(error.message)
      throw error
    }
  }

  async function handleDeleteExpense(id) {
    try {
      setError('')
      await deleteExpense(id)

      setExpenses(previousExpenses =>
        previousExpenses.filter(expense => expense._id !== id)
      )
    } catch (error) {
      setError(error.message)
    }
  }

  if (status === 'loading') {
    return (
      <main className="expense-page">
        <div className="page-container">
          <div className="connection-state">
            <p className="eyebrow">YOUR SHARED HOME</p>
            <h2>Preparing your household...</h2>
            <p>
              Connecting to the server and retrieving your latest expenses.
              This may take a little longer if the server has been inactive.
            </p>
            <span className="connection-spinner" aria-label="Loading" />
          </div>
        </div>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="expense-page">
        <div className="page-container">
          <div className="connection-state">
            <p className="eyebrow">CONNECTION INTERRUPTED</p>
            <h2>We couldn't reach your household.</h2>
            <p>{error}</p>
            <p>
              Your data hasn't been replaced with empty information.
              Check your connection and try again.
            </p>
            <button type="button" onClick={loadData}>
              Try again
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="expense-page">
      <div className="page-container">
        <Header />

        <section className="page-intro">
          <p className="eyebrow">YOUR SHARED HOME</p>
          <h1>
            Living together.
            <br />
            <span>Keeping things fair.</span>
          </h1>
          <p className="intro-description">
            Keep track of household expenses and make sure
            everyone pays their fair share.
          </p>
        </section>

        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}

        <section className="dashboard-content">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FLAT RENT GROUP</p>
              <h2>The household ledger</h2>
            </div>

            <span className="member-count">
              {members.length} {members.length === 1 ? 'member' : 'members'}
            </span>
          </div>

          <GroupSection
            members={members}
            onAddMember={handleAddMember}
            onRemoveMember={handleRemoveMember}
          />

          <ExpenseForm
            members={members}
            onAddExpense={handleAddExpense}
          />

          <ExpenseList
            expenses={expenses}
            onDeleteExpense={handleDeleteExpense}
          />

          <BalanceSection
            balances={balances}
            totalSpent={totalSpent}
            equalShare={equalShare}
          />
        </section>
      </div>
    </main>
  )
}

export default ExpensePage
