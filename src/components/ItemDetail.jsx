export default function ItemDetail({ item, onBack }) {
  return (
    <section>
      <h2>{item.name}</h2>
      {Object.entries(item)
        .filter(([key]) => key !== 'name')
        .map(([key, value]) => (
          <p key={key}>{key}: {String(value)}</p>
        ))}
      <button type="button" onClick={onBack}>Back to list</button>
    </section>
  )
}
