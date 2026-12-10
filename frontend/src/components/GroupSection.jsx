import { useState } from 'react'
import '../styles/GroupSection.css'

function GroupSection({ members, onAddMember, onRemoveMember }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [removingName, setRemovingName] = useState(null)

  async function handleAddMember() {
    const trimmedName = name.trim()

    if (!trimmedName) {
      setError('Please enter a name.')
      return
    }

    if (members.some(member => member.toLowerCase() === trimmedName.toLowerCase())) {
      setError('This member is already in the group.')
      return
    }

    if (members.length >= 6) {
      setError('A group can have a maximum of 6 members.')
      return
    }

    try {
      setSubmitting(true)
      setError('')
      await onAddMember(trimmedName)
      setName('')
    } catch (error) {
      setError(error.message || 'Unable to add this member. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleRemoveMember(member) {
    try {
      setRemovingName(member)
      setError('')
      await onRemoveMember(member)
    } catch (error) {
      setError(error.message || 'Unable to remove this member. Please try again.')
    } finally {
      setRemovingName(null)
    }
  }

  return (
    <section className="group-section">
      <div className="group-section-heading">
        <div>
          <p className="eyebrow">THE PEOPLE</p>
          <h3>Your flatmates</h3>
        </div>

        <span className="member-count">
          {members.length}/6 members
        </span>
      </div>

      <div className="member-input-row">
        <input
          type="text"
          placeholder="Enter a flatmate's name"
          value={name}
          disabled={submitting || members.length >= 6 || removingName !== null}
          onChange={event => {
            setName(event.target.value)
            setError('')
          }}
          onKeyDown={event => {
            if (event.key === 'Enter') handleAddMember()
          }}
          maxLength={30}
        />

        <button
          type="button"
          onClick={handleAddMember}
          disabled={submitting || members.length >= 6 || removingName !== null}
        >
          {submitting ? 'Adding...' : '+ Add member'}
        </button>
      </div>

      {error && <p className="group-error" role="alert">{error}</p>}

      <div className="member-list">
        {members.length === 0 ? (
          <p className="member-empty">
            No flatmates added yet. Start by adding the people you share expenses with.
          </p>
        ) : (
          members.map(member => {
            const isRemoving = removingName === member

            return (
              <div className="member-row" key={member}>
                <div className="member-avatar">
                  {member.charAt(0).toUpperCase()}
                </div>

                <span className="member-name">{member}</span>

                <button
                  type="button"
                  className="remove-member"
                  onClick={() => handleRemoveMember(member)}
                  disabled={removingName !== null || submitting}
                  aria-label={`Remove ${member}`}
                >
                  {isRemoving ? 'Removing...' : 'Remove'}
                </button>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export default GroupSection
