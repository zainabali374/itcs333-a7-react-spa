import { useState } from 'react'
import { createItem } from '../api'

export default function AddItemForm({ onAdded }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) {
      setError('Name is required')
      return
    }
    setError('')
    setSaving(true)
    try {
     const created = await createItem({ name: name.trim() })
     setName('')
     onAdded(created)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-invalid={Boolean(error)}
      />
      <button type="submit" disabled={saving}>Add item</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
