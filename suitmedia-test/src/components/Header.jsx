import { useState, useEffect, useRef } from 'react'

const menus = ['work', 'about', 'services', 'ideas', 'careers', 'contact']

export default function Header({ activePage }) {
  const [hidden, setHidden] = useState(false)
  const [transparent, setTransparent] = useState(false)
  const lastScroll = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY
      setHidden(current > lastScroll.current && current > 80)
      setTransparent(current > 80)

      lastScroll.current = current
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  let className = 'header'
  if (hidden) className += ' header-hidden'
  if (transparent) className += ' header-transparent'

  return (
    <header className={className}>
      <a href="#ideas" className="logo">suitmedia</a>
      <nav>
        {menus.map((menu) => (
          <a key={menu} href={'#' + menu} className={activePage === menu ? 'active' : ''}>
            {menu}
          </a>
        ))}
      </nav>
    </header>
  )
}
