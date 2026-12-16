export async function getItems() {
  const res = await fetch('/api/items')
  if (!res.ok) throw new Error(`Could not load items (${res.status})`)
  return res.json()
}

export async function createItem(item) {
  const res = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
  if (!res.ok) throw new Error(`Could not add the item (${res.status})`)
  return res.json()
}
