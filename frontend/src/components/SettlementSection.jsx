import { useEffect, useState } from 'react'
import { getSettlements } from '../services/api'
import '../styles/SettlementSection.css'

function formatCurrency(amount) {
  return `₹${Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function SettlementSection({ groupId, refreshKey }) {
  const [settlement, setSettlement] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    getSettlements(groupId)
      .then(response => {
        if (!ignore) {
            setSettlement(response.data)
            setStatus('ready')
        }
      })
      .catch(error => {
        if (!ignore) {
            setError(error.message || 'Unable to calculate settlements')
            setStatus('error')
        }
      })

    return () => {
        ignore = true
    }
  }, [groupId, refreshKey])

  async function handleRetry() {
    try {
      setStatus('loading')
      setError('')

      const response = await getSettlements(groupId)

      setSettlement(response.data)
      setStatus('ready')
    } catch (error) {
      setError(error.message || 'Unable to calculate settlements')
      setStatus('error')
    }
  }

  if (status === 'loading') {
    return (
      <section className="settlement-section">
        <p className="eyebrow">SETTLE UP</p>
        <h3>Calculating everyone's share...</h3>
        <div className="settlement-loading" />
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="settlement-section">
        <p className="eyebrow">SETTLE UP</p>
        <h3>Couldn't calculate settlements</h3>
        <p className="settlement-error" role="alert">{error}</p>
        <button type="button" onClick={handleRetry}>
          Try again
        </button>
      </section>
    )
  }

  const {
    totalExpenses,
    sharePerPerson,
    balances,
    settlements,
    isSettled,
  } = settlement

  return (
    <section className="settlement-section">
      <div className="settlement-heading">
        <div>
          <p className="eyebrow">THE FINAL ACCOUNT</p>
          <h3>Settle up</h3>
          <p className="settlement-description">
            Here's how everyone can square up their expenses.
          </p>
        </div>

        <span className={`settlement-status ${isSettled ? 'is-settled' : 'is-pending'}`}>
          {isSettled ? 'All settled' : 'Pending payments'}
        </span>
      </div>

      <div className="settlement-summary">
        <div>
          <span>Total group spending</span>
          <strong>{formatCurrency(totalExpenses)}</strong>
        </div>

        <div>
          <span>Share per person</span>
          <strong>{formatCurrency(sharePerPerson)}</strong>
        </div>
      </div>

      {totalExpenses === 0 ? (
        <div className="settlement-empty">
          <h4>No expenses yet</h4>
          <p>Add some group expenses to see settlement suggestions here.</p>
        </div>
      ) : (
        <>
          <div className="settlement-balances">
            <h4>Individual balances</h4>

            {balances.map(person => (
              <div className="settlement-balance-row" key={person.member}>
                <div className="settlement-member">
                  <span className="settlement-avatar">
                    {person.member.charAt(0).toUpperCase()}
                  </span>
                  <strong>{person.member}</strong>
                </div>

                <div className="settlement-result">
                  {person.balance > 0 ? (
                    <>
                      <strong className="settlement-positive">
                        +{formatCurrency(person.balance)}
                      </strong>
                      <span>Gets back</span>
                    </>
                  ) : person.balance < 0 ? (
                    <>
                      <strong className="settlement-negative">
                        -{formatCurrency(person.balance)}
                      </strong>
                      <span>Owes</span>
                    </>
                  ) : (
                    <>
                      <strong className="settlement-neutral">
                        {formatCurrency(0)}
                      </strong>
                      <span>Even</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="settlement-payments">
            <h4>Suggested payments</h4>

            {settlements.length === 0 ? (
              <p className="settlement-complete">
                Everyone has paid their fair share. Nothing to settle! 🎉
              </p>
            ) : (
              settlements.map((payment, index) => (
                <div className="settlement-payment-row" key={`${payment.from}-${payment.to}-${index}`}>
                  <div>
                    <strong>{payment.from}</strong>
                    <span> pays </span>
                    <strong>{payment.to}</strong>
                  </div>

                  <strong className="settlement-payment-amount">
                    {formatCurrency(payment.amount)}
                  </strong>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </section>
  )
}

export default SettlementSection
