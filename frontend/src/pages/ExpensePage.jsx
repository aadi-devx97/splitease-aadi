
import { useState } from 'react'
import Header from '../components/Header'
import GroupSection from '../components/GroupSection'
import ExpenseForm from '../components/ExpenseForm'
import '../styles/ExpensePage.css'

function ExpensePage() {
  const [members, setMembers] = useState([])
  const [expenses, setExpenses] = useState([])

  function handleAddMember(name) {
    setMembers(previousMembers => [...previousMembers, name])
  }

  function handleRemoveMember(name) {
    setMembers(previousMembers =>
      previousMembers.filter(member => member !== name)
    )
  }

  function handleAddExpense(expense) {
    setExpenses(previousExpenses => [...previousExpenses, expense])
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
        </section>
      </div>
    </main>
  )
}

export default ExpensePage
