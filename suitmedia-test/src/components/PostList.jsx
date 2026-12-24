import { useState, useEffect } from 'react'
import PostCard from './PostCard'
import Pagination from './Pagination'

export default function PostList() {
  const [page, setPage] = useState(Number(localStorage.getItem('page')) || 1)
  const [size, setSize] = useState(Number(localStorage.getItem('size')) || 10)
  const [sort, setSort] = useState(localStorage.getItem('sort') || '-published_at')

  const [posts, setPosts] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem('page', page)
    localStorage.setItem('size', size)
    localStorage.setItem('sort', sort)
  }, [page, size, sort])

  useEffect(() => {
    const controller = new AbortController()

    async function getPosts() {
      setLoading(true)
      setError('')
      try {
        const url =
          `/api/ideas?page[number]=${page}&page[size]=${size}` +
          `&append[]=small_image&append[]=medium_image&sort=${sort}`

        const res = await fetch(url, {
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        })
        if (!res.ok) throw new Error('Request gagal')

        const json = await res.json()
        setPosts(json.data)
        setMeta(json.meta)
        setLoading(false)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError('Gagal mengambil data, coba refresh halaman.')
        setLoading(false)
      }
    }

    getPosts()
    return () => controller.abort()
  }, [page, size, sort])

  return (
    <main className="container">
      <div className="toolbar">
        <span>
          {meta && `Showing ${meta.from || 0} - ${meta.to || 0} of ${meta.total}`}
        </span>
        <div className="filters">
          <label>
            Show per page:
            <select
              value={size}
              onChange={(e) => {
                setSize(Number(e.target.value))
                setPage(1)
              }}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </label>
          <label>
            Sort by:
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value)
                setPage(1)
              }}
            >
              <option value="-published_at">Newest</option>
              <option value="published_at">Oldest</option>
            </select>
          </label>
        </div>
      </div>

      {loading && <p className="info">Loading...</p>}
      {error && <p className="info">{error}</p>}

      {!loading && !error && (
        <>
          <div className="grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination page={page} lastPage={meta.last_page} onChange={setPage} />
        </>
      )}
    </main>
  )
}
