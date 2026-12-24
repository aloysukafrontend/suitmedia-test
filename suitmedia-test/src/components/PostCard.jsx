export default function PostCard({ post }) {
  const image = post.small_image?.[0]?.url || post.medium_image?.[0]?.url

  const date = new Date(post.published_at).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  function handleError(e) {
    e.target.onerror = null
    e.target.src = '/no-image.jpg'
  }

  return (
    <div className="card">
      <div className="thumbnail">
        <img
          src={image || '/no-image.jpg'}
          alt={post.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleError}
        />
      </div>
      <div className="card-body">
        <span className="date">{date}</span>
        <h3>{post.title}</h3>
      </div>
    </div>
  )
}