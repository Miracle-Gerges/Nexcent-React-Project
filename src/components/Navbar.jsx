import { useState } from 'react'
import { Menu, X, Leaf } from 'lucide-react'

const links = ['Home', 'Features', 'Community', 'Blog']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="navbar-wrap">
      <nav className="navbar container">
        <a className="brand" href="#home" aria-label="Nexcent home">
          <span className="brand-mark"><Leaf size={22} strokeWidth={2.5} /></span>
          <span>Nexcent</span>
        </a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
          <a className="button button-small" href="#footer" onClick={() => setOpen(false)}>Register now <span>→</span></a>
        </div>
      </nav>
    </header>
  )
}
