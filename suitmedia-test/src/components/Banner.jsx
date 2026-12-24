import { useState, useEffect } from 'react'
import { banner } from '../content'

export default function Banner() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="banner">
      <div
        className="banner-image"
        style={{
          backgroundImage: `url(${banner.image})`,
          transform: `translateY(${offset * 0.4}px)`,
        }}
      />
      <div className="banner-text" style={{ transform: `translateY(${offset * 0.2}px)` }}>
        <h1>{banner.title}</h1>
        <p>{banner.subtitle}</p>
      </div>
    </section>
  )
}
