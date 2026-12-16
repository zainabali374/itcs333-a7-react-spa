import { useCallback, useEffect, useState } from 'react'
import { getItems } from './api'
import ItemList from './components/ItemList'
import ItemDetail from './components/ItemDetail'
import AddItemForm from './components/AddItemForm'

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState(null)

  // Does not set loading, so the list stays on screen during a refresh.
  const loadItems = useCallback(async () => {
    try {
      setItems(await getItems())
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadItems()
  }, [loadItems])

  const selected = items.find((item) => item.id === selectedId)

  function renderContent() {
    if (loading) return <p role="status">Loading…</p>
    if (error) return <p role="alert">{error}</p>
    if (selected) {
      return <ItemDetail item={selected} onBack={() => setSelectedId(null)} />
    }
    return (
      <>
        <ItemList items={items} onSelect={setSelectedId} />
        <AddItemForm onAdded={loadItems} />
      </>
    )
  }

  return (
    <div>
      <h1>Items</h1>
      {renderContent()}
    </div>
  )
}
