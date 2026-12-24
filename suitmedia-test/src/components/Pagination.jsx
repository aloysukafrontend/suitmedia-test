export default function Pagination({ page, lastPage, onChange }) {
  let start = Math.max(1, page - 2)
  const end = Math.min(lastPage, start + 4)
  start = Math.max(1, end - 4)

  const numbers = []
  for (let i = start; i <= end; i++) {
    numbers.push(i)
  }

  return (
    <div className="pagination">
      <button onClick={() => onChange(1)} disabled={page === 1}>«</button>
      <button onClick={() => onChange(page - 1)} disabled={page === 1}>‹</button>
      {numbers.map((num) => (
        <button key={num} className={num === page ? 'current' : ''} onClick={() => onChange(num)}>
          {num}
        </button>
      ))}
      <button onClick={() => onChange(page + 1)} disabled={page >= lastPage}>›</button>
      <button onClick={() => onChange(lastPage)} disabled={page >= lastPage}>»</button>
    </div>
  )
}
