import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function AdminPage() {
  const [active,setActive] = useState(false)
  const [error,setError] = useState(false)
  const [tab,setTab] = useState('dashboard')
  const [enquiries,setEnquiries] = useState([])
  const [enquiryError,setEnquiryError] = useState('')
  const [subscribers,setSubscribers] = useState([])

  useEffect(() => {
    setActive(sessionStorage.getItem('meghpushpam_admin_session') === 'active')
    const loadEnquiries = () => {
      try {
        const saved = JSON.parse(localStorage.getItem('meghpushpam_enquiries') || '[]')
        if (!Array.isArray(saved)) throw new Error('Stored enquiries must be an array.')
        setEnquiries(saved)
        setEnquiryError('')
      } catch (error) {
        console.error('Unable to load saved enquiries.', error)
        setEnquiryError('Unable to load enquiries saved in this browser.')
      }
    }
    loadEnquiries()
    try { setSubscribers(JSON.parse(localStorage.getItem('meghpushpam_subscribers') || '[]')) } catch (_) {}
    const handleStorage = event => {
      if (event.key === 'meghpushpam_enquiries') loadEnquiries()
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const login = event => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (data.get('adminId') === 'admin' && data.get('adminPassword') === 'meghpushpam2026') {
      sessionStorage.setItem('meghpushpam_admin_session','active')
      setActive(true); setError(false)
    } else setError(true)
  }

  if (!active) {
    return <section className="admin-login"><form className="admin-login-card" onSubmit={login}><img src="/images/logo.png" alt="Meghpushpam" /><h1>Website Admin</h1><div className="field"><label htmlFor="adminId">Admin ID</label><input id="adminId" name="adminId" autoComplete="username" required /></div><div className="field" style={{ marginTop:14 }}><label htmlFor="adminPassword">Password</label><input id="adminPassword" name="adminPassword" type="password" autoComplete="current-password" required /></div>{error && <div className="admin-error" style={{ display:'block' }}>Invalid admin ID or password.</div>}<button className="btn btn-primary" type="submit" style={{ width:'100%',marginTop:18 }}>Sign In</button><p style={{ textAlign:'center',fontSize:'0.78rem',color:'#7b8da4',margin:'18px 0 0' }}>Static demo admin — not suitable for public security.</p></form></section>
  }

  const logout = () => { sessionStorage.removeItem('meghpushpam_admin_session'); setActive(false) }
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar"><img src="/images/logo.png" alt="Meghpushpam" /><nav className="admin-nav" aria-label="Admin navigation">{['dashboard','enquiries','subscribers','settings','products','articles','content','pages'].map(name => <button type="button" className={tab === name ? 'active' : ''} onClick={()=>setTab(name)} key={name}>{name[0].toUpperCase()+name.slice(1)}</button>)}<button type="button" onClick={logout}>Logout</button></nav></aside>
      <main className="admin-main"><div className="admin-topbar"><h1>Meghpushpam Control Panel</h1><Link className="btn btn-blue-outline" to="/index.html" target="_blank">View Website</Link></div><section className="admin-panel active"><div className="admin-cards"><div className="admin-card"><span>Enquiries</span><strong>{enquiries.length}</strong></div><div className="admin-card"><span>Subscribers</span><strong>{subscribers.length}</strong></div><div className="admin-card"><span>Products</span><strong>8</strong></div></div><div className="feature-card"><h3>Static Admin Notice</h3><p>Form submissions and content changes are stored only in this browser's localStorage. Connect an approved backend or database before publishing for real users.</p></div>{tab === 'enquiries' && <div style={{ marginTop:20 }}><h2>Contact Enquiries</h2>{enquiryError && <p className="admin-error" style={{ display:'block' }}>{enquiryError}</p>}<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Date</th><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Type</th><th>Message</th></tr></thead><tbody>{enquiries.length === 0 ? <tr><td colSpan="7">No enquiries yet.</td></tr> : enquiries.map(item=> <tr key={item.id}><td>{item.createdAt ? new Date(item.createdAt).toLocaleString() : '—'}</td><td>{item.name}</td><td>{item.email}</td><td>{item.phone}</td><td>{item.subject}</td><td>{item.type}</td><td>{item.message}</td></tr>)}</tbody></table></div></div>}{tab === 'subscribers' && <div style={{ marginTop:20 }}><h2>Newsletter Subscribers</h2><table className="admin-table"><thead><tr><th>Email</th><th>Date</th></tr></thead><tbody>{subscribers.map(item=> <tr key={item.id}><td>{item.email}</td><td>{item.createdAt}</td></tr>)}</tbody></table></div>}</section></main>
    </div>
  )
}
