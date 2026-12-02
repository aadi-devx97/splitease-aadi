
import Header from '../components/Header'
import '../styles/ExpensePage.css'

function ExpensePage() {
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

            <span className="member-count">0 members</span>
          </div>

          <div className="empty-state">
            <p>Your household starts here.</p>
            <span>
              Add your flatmates to start tracking shared expenses.
            </span>
          </div>
        </section>
      </div>
    </main>
  )
}

export default ExpensePage
