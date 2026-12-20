import { useEffect, useState } from 'react'
import { getGroups, createGroup, deleteGroup, clearToken } from '../services/api'
import '../styles/GroupsPage.css'

function GroupsPage({ user, onOpenGroup, onLogout }) {
  const [groups, setGroups] = useState([])
  const [name, setName] = useState('')
  const [members, setMembers] = useState(['', ''])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    let ignore = false

    getGroups()
      .then(response => {
        if (!ignore) {
          setGroups(response.groups)
        }
      })
      .catch(error => {
        if (!ignore) {
          setError(error.message || 'Unable to load groups')
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [])

  function updateMember(index, value) {
    setMembers(previous =>
      previous.map((member, i) => i === index ? value : member)
    )
  }

  function addMemberField() {
    if (members.length < 6) {
      setMembers(previous => [...previous, ''])
    }
  }

  function removeMemberField(index) {
    if (members.length > 2) {
      setMembers(previous => previous.filter((_, i) => i !== index))
    }
  }

  async function handleCreateGroup(event) {
    event.preventDefault()

    const cleanedMembers = members
      .map(member => member.trim())
      .filter(Boolean)

    if (cleanedMembers.length < 2 || cleanedMembers.length > 6) {
      setError('A group must have between 2 and 6 members.')
      return
    }

    const uniqueMembers = new Set(
      cleanedMembers.map(member => member.toLowerCase())
    )

    if (uniqueMembers.size !== cleanedMembers.length) {
      setError('Member names must be unique.')
      return
    }

    try {
      setCreating(true)
      setError('')

      const response = await createGroup({
        name,
        members: cleanedMembers,
      })

      setGroups(previous => [response.group, ...previous])
      setName('')
      setMembers(['', ''])
    } catch (error) {
      setError(error.message || 'Unable to create group')
    } finally {
      setCreating(false)
    }
  }

  async function handleDeleteGroup(id) {
    const confirmed = window.confirm(
      'Delete this group and all its expenses?'
    )

    if (!confirmed) return

    try {
      await deleteGroup(id)
      setGroups(previous => previous.filter(group => group._id !== id))
    } catch (error) {
      setError(error.message || 'Unable to delete group')
    }
  }

  return (
    <main className="groups-page">
      <header className="groups-header">
        <div>
          <h1>Split<span>Easy</span></h1>
          <p>Welcome back, {user?.name}!</p>
        </div>

        <button
          type="button"
          onClick={() => {
            clearToken()
            onLogout()
          }}
        >
          Log out
        </button>
      </header>

      <section className="groups-content">
        <div className="groups-intro">
          <p className="eyebrow">YOUR EXPENSE WORKSPACE</p>
          <h2>Your groups</h2>
          <p>Create a group or open an existing one to manage expenses.</p>
        </div>

        {error && <p className="groups-error" role="alert">{error}</p>}

        <form className="create-group-form" onSubmit={handleCreateGroup}>
          <h3>Create a new group</h3>

          <label htmlFor="group-name">Group name</label>
          <input
            id="group-name"
            value={name}
            onChange={event => setName(event.target.value)}
            placeholder="e.g. Goa Trip"
            required
            minLength={1}
            maxLength={60}
          />

          <div className="members-heading">
            <label>Group members (2–6)</label>
            <button type="button" onClick={addMemberField} disabled={members.length >= 6}>
              + Add member
            </button>
          </div>

          {members.map((member, index) => (
            <div className="member-input-row" key={index}>
              <input
                value={member}
                onChange={event => updateMember(index, event.target.value)}
                placeholder={`Member ${index + 1}`}
                required
              />

              {members.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeMemberField(index)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="submit" disabled={creating}>
            {creating ? 'Creating...' : 'Create group'}
          </button>
        </form>

        <section className="group-list">
          <h3>Your groups</h3>

          {loading ? (
            <p>Loading groups...</p>
          ) : groups.length === 0 ? (
            <p>You haven't created any groups yet.</p>
          ) : (
            <div className="group-grid">
              {groups.map(group => (
                <article className="group-card" key={group._id}>
                  <h4>{group.name}</h4>
                  <p>{group.members.length} members</p>

                  <div className="group-actions">
                    <button
                      type="button"
                      onClick={() => onOpenGroup(group)}
                    >
                      Open group
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteGroup(group._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default GroupsPage