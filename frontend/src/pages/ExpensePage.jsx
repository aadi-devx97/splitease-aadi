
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
import '../styles/ExpensePage.css'

function loadSavedData(key) {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : []
  } catch {
    return []
  }
}

function ExpensePage() {
  const [members, setMembers] = useState(() => loadSavedData('spliteasy-members'))
  const [expenses, setExpenses] = useState(() => loadSavedData('spliteasy-expenses'))

  useEffect(() => {
    localStorage.setItem('spliteasy-members', JSON.stringify(members))
  }, [members])

  useEffect(() => {
    localStorage.setItem('spliteasy-expenses', JSON.stringify(expenses))
  }, [expenses])

  const totalSpent = calculateTotalSpent(expenses)
  const equalShare = calculateEqualShare(totalSpent, members.length)
  const balances = calculateBalances(members, expenses)

  function handleAddMember(name) {
    setMembers(previousMembers => [...previousMembers, name])
  }

  function handleRemoveMember(name) {
    const hasExistingExpenses = expenses.some(
      expense => expense.paidBy === name
    )

    if (hasExistingExpenses) {
      alert(
        `${name} has recorded expenses. Delete their expenses before removing this member.`
      )
      return
    }

    setMembers(previousMembers =>
      previousMembers.filter(member => member !== name)
    )
  }

  function handleAddExpense(expense) {
    setExpenses(previousExpenses => [...previousExpenses, expense])
  }

  function handleDeleteExpense(id) {
    setExpenses(previousExpenses =>
      previousExpenses.filter(expense => expense.id !== id)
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
