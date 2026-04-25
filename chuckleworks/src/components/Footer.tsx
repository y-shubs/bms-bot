import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

const links = {
  Services: [
    { label: 'HubSpot', href: '/services/hubspot' },
    { label: 'Zoho Suite', href: '/services' },
    { label: 'Monday.com', href: '/services' },
    { label: 'Custom Automations', href: '/services' },
    { label: 'Web Design', href: '/services' },
  ],
  Industries: [
    { label: 'Manufacturing', href: '/industries/manufacturing' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-bold font-display">
              Chuckle<span className="text-teal">Works</span>
            </Link>
            <p className="mt-4 text-sm text-white/60 max-w-xs leading-relaxed">
              Process-first consulting. We map how your business actually runs, then build the systems that mirror it.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="mailto:hello@chuckleworks.com" className="p-2 rounded-full bg-white/10 hover:bg-teal transition-colors">
                <Mail size={16} />
              </a>
              <a href="https://linkedin.com/company/chuckleworks" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-teal transition-colors" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://twitter.com/chuckleworks" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-teal transition-colors" aria-label="X / Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">{group}</p>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link to={item.href} className="text-sm text-white/60 hover:text-teal transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} ChuckleWorks. All rights reserved.</p>
          <p>hello@chuckleworks.com</p>
        </div>
      </div>
    </footer>
  )
}
