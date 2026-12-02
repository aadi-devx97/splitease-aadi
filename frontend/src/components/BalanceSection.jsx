
import '../styles/BalanceSection.css'

function formatCurrency(amount) {
  return `₹${Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function BalanceSection({ balances, totalSpent, equalShare }) {
  return (
    <section className="balance-section">
      <div className="balance-heading">
        <div>
          <p className="eyebrow">THE FINAL ACCOUNT</p>
          <h3>Where everyone stands</h3>
        </div>

        <span className="balance-count">
          {balances.length} {balances.length === 1 ? 'person' : 'people'}
        </span>
      </div>

      {balances.length < 2 ? (
        <p className="balance-notice">
          Add at least two flatmates to see how expenses are divided.
        </p>
      ) : (
        <>
          <div className="balance-summary">
            <div>
              <span>Total household spending</span>
              <strong>{formatCurrency(totalSpent)}</strong>
            </div>

            <div>
              <span>Equal share per person</span>
              <strong>{formatCurrency(equalShare)}</strong>
            </div>
          </div>

          <div className="balance-list">
            {balances.map(member => (
              <div className="balance-row" key={member.name}>
                <div className="balance-member">
                  <span className="balance-avatar">
                    {member.name.charAt(0).toUpperCase()}
                  </span>

                  <div>
                    <strong>{member.name}</strong>
                    <span>Paid {formatCurrency(member.totalPaid)}</span>
                  </div>
                </div>

                <div className="balance-result">
                  {member.balance > 0 ? (
                    <>
                      <strong className="balance-positive">
                        +{formatCurrency(member.balance)}
                      </strong>
                      <span>Gets back</span>
                    </>
                  ) : member.balance < 0 ? (
                    <>
                      <strong className="balance-negative">
                        -{formatCurrency(member.balance)}
                      </strong>
                      <span>Owes</span>
                    </>
                  ) : (
                    <>
                      <strong className="balance-settled">
                        {formatCurrency(0)}
                      </strong>
                      <span>Settled</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default BalanceSection
