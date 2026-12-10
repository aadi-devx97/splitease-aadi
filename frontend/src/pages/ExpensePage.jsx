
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
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadData() {
    try {
      setLoading(true)
      setError('')

      const [peopleResponse, expensesResponse] = await Promise.all([
        getPeople(),
        getExpenses(),
      ])

      setMembers(peopleResponse.data.map(person => person.name))
      setExpenses(expensesResponse.data)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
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
    }
  }

  async function handleRemoveMember(name) {
    const hasExistingExpenses = expenses.some(
      expense => expense.paidBy === name
    )

    if (hasExistingExpenses) {
      alert(`${name} has recorded expenses. Their expenses will also be deleted.`)
    }

    try {
      setError('')
      const person = members.find(member => member === name)

      const peopleResponse = await getPeople()
      const matchingPerson = peopleResponse.data.find(
        item => item.name === person
      )

      if (!matchingPerson) {
        setError('Person not found.')
        return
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

  if (loading) {
    return (
      <main className="expense-page">
        <div className="page-container">
          <p>Loading your household data...</p>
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
