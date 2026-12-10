import { useState } from 'react'
import '../styles/GroupSection.css'

function GroupSection({ members, onAddMember, onRemoveMember }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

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

    await onAddMember(trimmedName)
    setName('')
    setError('')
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
          disabled={members.length >= 6}
        >
          + Add member
        </button>
      </div>

      {error && <p className="group-error">{error}</p>}

      <div className="member-list">
        {members.length === 0 ? (
          <p className="member-empty">
            No flatmates added yet. Start by adding the people you share expenses with.
          </p>
        ) : (
          members.map(member => (
            <div className="member-row" key={member}>
              <div className="member-avatar">
                {member.charAt(0).toUpperCase()}
              </div>

              <span className="member-name">{member}</span>

              <button
                type="button"
                className="remove-member"
                onClick={() => onRemoveMember(member)}
                aria-label={`Remove ${member}`}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default GroupSection
