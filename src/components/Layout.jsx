import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Home', path: '/index.html' },
  { label: 'About Us', path: '/about.html' },
  {
    label: 'Wellness Academy',
    path: '/wellness.html',
    children: [
      ['Water & Hydration', '/water-hydration.html'],
      ['Understanding pH', '/understanding-ph.html'],
      ['Healthy Lifestyle', '/healthy-lifestyle.html'],
      ['Educational Articles', '/educational-articles.html'],
    ],
  },
  {
    label: 'Events & Education',
    path: '/events.html',
    children: [
      ['Educational Events', '/events.html'],
      ['Distributor Training', '/distributor-training.html'],
      ['Presentation Resources', '/presentation-resources.html'],
    ],
  },
  {
    label: 'Legal & Compliance',
    path: '/legal-compliance.html',
    children: [
      ['Independent Distributor Disclaimer', '/independent-distributor-disclaimer.html'],
      ['Medical Disclaimer', '/medical-disclaimer.html'],
      ['Privacy Policy', '/privacy-policy.html'],
      ['Terms & Conditions', '/terms.html'],
      ['Trademark & Copyright Notice', '/trademark-copyright.html'],
    ],
  },
  { label: 'Contact Us', path: '/contact.html' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    setOpen(false)
    setOpenDropdown(null)
    window.scrollTo(0, 0)
    return () => window.removeEventListener('scroll', update)
  }, [location.pathname])

  useEffect(() => {
    const titles = {
      '/index.html': 'Meghpushpam | Awareness. Education. Wellness.',
      '/about.html': 'About Us | Meghpushpam',
      '/wellness.html': 'Wellness Academy | Meghpushpam',
      '/water-hydration.html': 'Water & Hydration | Meghpushpam',
      '/understanding-ph.html': 'Understanding pH | Meghpushpam',
      '/healthy-lifestyle.html': 'Healthy Lifestyle | Meghpushpam',
      '/educational-articles.html': 'Educational Articles | Meghpushpam',
      '/events.html': 'Educational Events | Meghpushpam',
      '/distributor-training.html': 'Distributor Training | Meghpushpam',
      '/presentation-resources.html': 'Presentation Resources | Meghpushpam',
      '/legal-compliance.html': 'Legal & Compliance | Meghpushpam',
      '/contact.html': 'Contact Us | Meghpushpam',
    }
    document.title = titles[location.pathname] || 'Meghpushpam | Awareness. Education. Wellness.'
    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = 'Meghpushpam provides responsible hydration awareness, wellness education and educational community resources.'
  }, [location.pathname])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('visible'))
      return undefined
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <div>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-wrap">
          <Link className="brand" to="/index.html" aria-label="Meghpushpam home">
            <img src="/images/logo.png" alt="Meghpushpam" />
          </Link>
          <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(value => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav aria-label="Primary navigation">
            <ul className={`nav-list ${open ? 'open' : ''}`}>
              {navigation.map(item => (
                <li key={item.label} className={item.children ? `nav-item has-dropdown ${openDropdown === item.label ? 'open' : ''}` : ''}>
                  {item.children ? (
                    <>
                      <button type="button" className="nav-link" aria-expanded={openDropdown === item.label} onClick={() => setOpenDropdown(current => current === item.label ? null : item.label)}>
                        {item.label}<ChevronDown className="dropdown-arrow" size={14} aria-hidden="true" />
                      </button>
                      <div className="dropdown">
                        {item.children.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}
                      </div>
                    </>
                  ) : (
                    <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to={item.path}>{item.label}</NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main-content"><Outlet /></main>
      <Footer />
      <button className={`back-top ${scrolled ? 'show' : ''}`} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand"><img src="/images/logo.png" alt="Meghpushpam" /><p><strong>Awareness. Education. Wellness.</strong></p><p>An independently managed educational initiative for responsible hydration awareness and community learning.</p></div>
          <div><h3>Explore</h3><div className="footer-links"><Link to="/about.html">About Us</Link><Link to="/wellness.html">Wellness Academy</Link><Link to="/events.html">Events &amp; Education</Link><Link to="/contact.html">Contact Us</Link></div></div>
          <div><h3>Resources</h3><div className="footer-links"><Link to="/water-hydration.html">Water &amp; Hydration</Link><Link to="/understanding-ph.html">Understanding pH</Link><Link to="/healthy-lifestyle.html">Healthy Lifestyle</Link><Link to="/educational-articles.html">Educational Articles</Link></div></div>
          <div><h3>Legal &amp; Compliance</h3><div className="footer-links"><Link to="/independent-distributor-disclaimer.html">Independent Distributor</Link><Link to="/medical-disclaimer.html">Medical Disclaimer</Link><Link to="/privacy-policy.html">Privacy Policy</Link><Link to="/terms.html">Terms &amp; Conditions</Link><Link to="/trademark-copyright.html">Trademark &amp; Copyright</Link></div></div>
        </div>
        <p className="footer-disclaimer">Meghpushpam is an independently managed educational initiative operated by an Independent Enagic Distributor. This website is not an official corporate website of Enagic India Kangen Water Private Limited. The information provided is for educational awareness and is not intended to diagnose, treat, cure or prevent any disease. Company-related references are subject to applicable permissions and company policies.</p>
        <div className="footer-bottom"><span>© 2026 Meghpushpam. All rights reserved.</span><span>Proposed review version — not publicly authorized.</span></div>
      </div>
    </footer>
  )
}
