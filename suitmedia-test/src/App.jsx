import { useState, useEffect } from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import PostList from './components/PostList'

function getPage() {
  return window.location.hash.replace('#', '') || 'ideas'
}

export default function App() {
  const [page, setPage] = useState(getPage())

  useEffect(() => {
    const changePage = () => setPage(getPage())
    window.addEventListener('hashchange', changePage)
    return () => window.removeEventListener('hashchange', changePage)
  }, [])

  return (
    <>
      <Header activePage={page} />
      {page === 'ideas' ? (
        <>
          <Banner />
          <PostList />
        </>
      ) : (
        <div className="empty-page">Halaman {page} belum dibuat.</div>
      )}
    </>
  )
}
