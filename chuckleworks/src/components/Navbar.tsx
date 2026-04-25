import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import Button from './Button'

const navLinks = [
  { label: 'Services', href: '/services' },
  {
    label: 'Industries',
    href: '#',
    children: [{ label: 'Manufacturing', href: '/industries/manufacturing' }],
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdown, setDropdown] = useState<string | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    setDropdown(null)
  }, [pathname])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold font-display text-ink">
            Chuckle<span className="text-teal">Works</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdown(link.label)}
                onMouseLeave={() => setDropdown(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-ink-mid hover:text-teal transition-colors rounded-lg hover:bg-teal-light">
                  {link.label}
                  <ChevronDown size={14} />
                </button>
                {dropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-sand-dark overflow-hidden">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block px-4 py-3 text-sm text-ink-mid hover:bg-teal-light hover:text-teal transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  pathname === link.href
                    ? 'text-teal bg-teal-light'
                    : 'text-ink-mid hover:text-teal hover:bg-teal-light'
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/contact" className="text-sm font-medium text-ink-mid hover:text-teal transition-colors">
            Contact
          </Link>
          <Button href="/contact#strategy-call" variant="primary" trackLabel="navbar_cta">
            Book a Free Strategy Call
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-ink-mid hover:bg-sand"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-sand-dark px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.children ? (
                <>
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    {link.label}
                  </div>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      to={child.href}
                      className="block px-6 py-2 text-sm text-ink-mid hover:text-teal"
                    >
                      {child.label}
                    </Link>
                  ))}
                </>
              ) : (
                <Link
                  to={link.href}
                  className="block px-3 py-2 text-sm font-medium text-ink-mid hover:text-teal rounded-lg hover:bg-teal-light"
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
          <div className="pt-3 border-t border-sand-dark">
            <Button href="/contact#strategy-call" variant="primary" className="w-full justify-center" trackLabel="mobile_navbar_cta">
              Book a Free Strategy Call
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
