import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

const navItems = [
  ['Home', '/index.html'],
  ['About', '/about.html'],
  ['Products', '/products.html'],
  ['Wellness Academy', '/wellness.html'],
  ['Business Opportunity', '/opportunity.html'],
  ['Distributor', '/distributor.html'],
  ['Legal & Compliance', '/legal-compliance.html'],
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [disclaimerOpen, setDisclaimerOpen] = useState(
    () => sessionStorage.getItem('meghpushpam_disclaimer_agreed') !== 'true'
  )
  const [disclaimerAgreed, setDisclaimerAgreed] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    setOpen(false)
    setProductsOpen(false)
    window.scrollTo(0, 0)
    return () => window.removeEventListener('scroll', update)
  }, [location.pathname])

  useEffect(() => {
    const titles = {
      '/index.html': 'Meghpushpam | Wellness, Wealth & Worldwide Opportunity',
      '/about.html': 'About Meghpushpam | Our Story and Values',
      '/products.html': 'Meghpushpam Products | Wellness Solutions',
      '/wellness.html': 'Meghpushpam Wellness Academy',
      '/opportunity.html': 'Meghpushpam Business Opportunity',
      '/contact.html': 'Contact Meghpushpam | Send an Enquiry',
      '/distributor.html': 'Meghpushpam Distributor Information',
      '/company.html': 'Our Company | Meghpushpam',
      '/team.html': 'Our Team | Meghpushpam',
      '/news.html': 'News & Blog | Meghpushpam',
      '/faq.html': 'FAQ | Meghpushpam',
      '/legal-compliance.html': 'Legal & Compliance | Meghpushpam',
      '/privacy-policy.html': 'Privacy Policy | Meghpushpam',
      '/terms.html': 'Terms & Conditions | Meghpushpam',
    }
    document.title = titles[location.pathname] || 'Meghpushpam'
    const descriptions = {
      '/index.html':'Explore Meghpushpam wellness products, product education and independent distributor opportunities.',
      '/products.html':'Browse Meghpushpam products and review product information before making an enquiry.',
      '/distributor.html':'Find independent distributor information and contact Meghpushpam for support.',
      '/legal-compliance.html':'Review Meghpushpam legal notices and available manufacturer compliance documents.',
      '/news.html':'Read Meghpushpam news, wellness education and editorial resources.',
      '/contact.html':'Contact Meghpushpam with product, wellness or distributor opportunity enquiries.',
    }
    let description=document.querySelector('meta[name="description"]')
    if (!description) {
      description=document.createElement('meta')
      description.name='description'
      document.head.appendChild(description)
    }
    description.content=descriptions[location.pathname]||`${document.title}. Learn more about Meghpushpam and our available information.`
    let canonical=document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical=document.createElement('link')
      canonical.rel='canonical'
      document.head.appendChild(canonical)
    }
    canonical.href=`${window.location.origin}${location.pathname}`
  }, [location.pathname])

  useEffect(() => {
    const referralId = (new URLSearchParams(location.search).get('ref') || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    if (!referralId) return
    document.querySelectorAll('a[href]').forEach(link => {
      const target = new URL(link.href, window.location.href)
      if (target.origin === window.location.origin && !target.searchParams.has('ref')) {
        target.searchParams.set('ref', referralId)
        link.href = target.href
      }
    })
  }, [location.pathname, location.search])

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

  const agreeDisclaimer = () => {
    if (!disclaimerAgreed) return
    sessionStorage.setItem('meghpushpam_disclaimer_agreed', 'true')
    setDisclaimerOpen(false)
  }

  const innerHeader = location.pathname !== '/index.html' && location.pathname !== '/'

  return (
    <div>
      {disclaimerOpen && (
        <div className="disclaimer-overlay" role="presentation">
          <section className="disclaimer-modal" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title">
            <div className="disclaimer-head"><img src="/images/MP NEW UPDAETD LOGO.png" alt="Meghpushpam" /><h2 id="disclaimer-title">Website Disclaimer</h2></div>
            <div className="disclaimer-content"><p>Welcome to Meghpushpam. The information on this website is provided for general wellness education and product awareness. It is intended to help visitors make informed choices and should not be considered medical advice or a substitute for professional consultation.</p><p>Meghpushpam makes reasonable efforts to keep website information accurate and current. Product details, availability, descriptions and specifications may change.</p><p>No guarantee or warranty is given regarding uninterrupted access or error-free content. Individual results may vary.</p></div>
            <div className="disclaimer-actions"><label className="disclaimer-agree"><input type="checkbox" checked={disclaimerAgreed} onChange={event => setDisclaimerAgreed(event.target.checked)} /><span>I have read and agree to the disclaimer.</span></label><button type="button" className="disclaimer-button" disabled={!disclaimerAgreed} onClick={agreeDisclaimer}>I Agree</button></div>
          </section>
        </div>
      )}
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className={`header ${scrolled ? 'scrolled' : ''} ${innerHeader ? 'inner-header' : ''}`}>
        <div className="container nav-wrap">
          <Link className="brand" to="/index.html" aria-label="Meghpushpam home">
            <img src="/images/logo.png" alt="Meghpushpam" />
          </Link>
          <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(value => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav aria-label="Primary navigation">
            <ul className={`nav-list ${open ? 'open' : ''}`}>
              {navItems.map(([label, path]) => (
                <li key={path} className={label === 'Products' ? `nav-item has-dropdown products-dropdown ${productsOpen ? 'open' : ''}` : undefined}>
                  {label === 'Products' ? (
                    <button
                      type="button"
                      className={`nav-link ${location.pathname.startsWith('/products') ? 'active' : ''}`}
                      aria-expanded={productsOpen}
                      onClick={() => setProductsOpen(value => !value)}
                    >
                      Products <ChevronDown className="dropdown-arrow" size={14} aria-hidden="true" />
                    </button>
                  ) : (
                  <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to={path}>
                    {label}
                  </NavLink>
                  )}
                  {label === 'Products' && (
                    <div className={`dropdown products-menu ${productsOpen ? 'open' : ''}`}>
                      <span className="dropdown-label">Featured products</span>
                      <Link to="/products/leveluk-k8.html"><span>01</span><strong>Ionized Water Filtration</strong></Link>
                      <Link to="/products/anespa-dx.html"><span>02</span><strong>Bathing</strong></Link>
                      <Link to="/products.html"><span>03</span><strong>EMF Harmonizer</strong></Link>
                      <Link className="dropdown-featured" to="/products.html"><span className="dropdown-featured-icon">MP</span><span><strong>Explore the Collection</strong><small>View all Meghpushpam products</small></span></Link>
                    </div>
                  )}
                </li>
              ))}
              <li><Link className="nav-link nav-cta" to="/contact.html">Get in Touch</Link></li>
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
  const [email, setEmail] = useState('')
  const [subscriptionStatus, setSubscriptionStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const subscribe = async event => {
    event.preventDefault()
    if (!email || submitting) return
    setSubmitting(true)
    setSubscriptionStatus('')
    try {
      const response = await fetch('/api/subscribers', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({email,consent:true})
      })
      const body=await response.json()
      if (!response.ok) throw new Error(body.error||'Unable to subscribe')
      setSubscriptionStatus('Subscription recorded.')
      setEmail('')
    } catch (error) {
      console.error('Unable to submit newsletter subscription.',error)
      setSubscriptionStatus('Unable to subscribe right now. Please try again later.')
    } finally {
      setSubmitting(false)
    }
  }
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand"><img src="/images/logo.png" alt="Meghpushpam" /><p><strong style={{ color: 'white' }}>WELLNESS. WEALTH. WORLDWIDE.</strong></p><p>A brand experience focused on education, balanced living and responsible opportunity.</p></div>
          <div><h3>Explore</h3><div className="footer-links"><Link to="/about.html">About Us</Link><Link to="/company.html">Our Company</Link><Link to="/opportunity.html">Opportunities</Link><Link to="/team.html">Our Team</Link></div></div>
          <div><h3>Resources</h3><div className="footer-links"><Link to="/products.html">Products</Link><Link to="/wellness.html">Wellness</Link><Link to="/news.html">News &amp; Blog</Link><Link to="/faq.html">FAQ</Link><Link to="/legal-compliance.html">Legal &amp; Compliance</Link></div></div>
          <div><h3>Stay Connected</h3><p>Receive thoughtful updates and editorial news.</p><form className="newsletter" onSubmit={subscribe}><input type="email" aria-label="Email address" placeholder="Email address" required value={email} onChange={event => setEmail(event.target.value)} /><button type="submit" aria-label="Subscribe" disabled={submitting}>{submitting?'…':'→'}</button></form><label style={{display:'block',fontSize:'.8rem',marginTop:8}}><input type="checkbox" required /> I agree to receive newsletter updates.</label>{subscriptionStatus && <p role="status" aria-live="polite">{subscriptionStatus}</p>}<div className="footer-links" style={{ marginTop: 15 }}><Link to="/contact.html">Contact Us</Link><Link to="/privacy-policy.html">Privacy Policy</Link><Link to="/terms.html">Terms &amp; Conditions</Link></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Meghpushpam. All rights reserved.</span><span>Meghpushpam is independent and is not Enagic's official corporate website or subsidiary.</span></div>
      </div>
    </footer>
  )
}
