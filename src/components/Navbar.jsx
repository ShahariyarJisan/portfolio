import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact']

function Navbar() {
  const [open, setOpen] = useState(false) // is the phone menu open?

  return (
    <header className="sticky top-0 bg-bg border-b border-card">
      <nav className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <a href="#home" className="font-heading text-xl font-bold text-accent">SSJ</a>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>

        <ul className={`${open ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 w-full md:w-auto flex-col md:flex-row gap-6 p-4 md:p-0 bg-bg`}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} className="hover:text-accent">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar