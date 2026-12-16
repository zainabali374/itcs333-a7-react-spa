export default function ItemDetail({ item, onBack }) {
  return (
    <section>
      <h2>{item.name}</h2>
      <dl>
        {Object.entries(item)
          .filter(([key]) => key !== 'name')
          .map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{String(value)}</dd>
            </div>
          ))}
      </dl>
      <button type="button" onClick={onBack}>Back to list</button>
    </section>
  )
}
