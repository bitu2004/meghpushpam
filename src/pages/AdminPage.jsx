import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const tabs = ['dashboard','enquiries','subscribers','settings','products','articles','content','pages']


export default function AdminPage() {
  const [active,setActive] = useState(false)
  const [checking,setChecking] = useState(true)
  const [error,setError] = useState('')
  const [tab,setTab] = useState('dashboard')
  const [data,setData] = useState(null)
  const [products,setProducts] = useState([])
  const [passwords,setPasswords] = useState({currentPassword:'',newPassword:''})

  const api = async (url,options={}) => {
    const response = await fetch(url,{credentials:'include',...options,headers:{'Content-Type':'application/json',...options.headers}})
    if (response.status===401) {setActive(false); throw new Error('Session expired')}
    const body=await response.json().catch(()=>({}))
    if (!response.ok) throw new Error(body.error||'Request failed')
    return body
  }

  const loadDashboard = async () => {
    try {
      const [dashboard,catalog] = await Promise.all([api('/api/admin/dashboard'),api('/api/products')])
      setData(dashboard); setProducts(catalog.products)
    } catch (err) {setError(err.message)}
  }

  useEffect(() => {
    document.title='Website Admin | Meghpushpam'
    let robots=document.querySelector('meta[name="robots"]')
    if (!robots) {
      robots=document.createElement('meta')
      robots.name='robots'
      document.head.appendChild(robots)
    }
    robots.content='noindex,nofollow'
    api('/api/auth/me').then(()=>{setActive(true);loadDashboard()}).catch(()=>setActive(false)).finally(()=>setChecking(false))
  }, [])

  const login = async event => {
    event.preventDefault()
    setError('')
    const form = new FormData(event.currentTarget)
    try {
      await api('/api/auth/login',{method:'POST',body:JSON.stringify({email:form.get('email'),password:form.get('password')})})
      setActive(true)
      await loadDashboard()
    } catch (err) {setError(err.message)}
  }

  const logout = async () => {
    await api('/api/auth/logout',{method:'POST',body:'{}'})
    setActive(false)
  }

  const changePassword = async event => {
    event.preventDefault()
    setError('')
    try {
      await api('/api/auth/password',{method:'POST',body:JSON.stringify(passwords)})
      setPasswords({currentPassword:'',newPassword:''})
      setError('Password changed successfully.')
      setActive(false)
    } catch (err) {setError(err.message)}
  }

  const updateEnquiry = async (id,status) => {
    await api(`/api/admin/enquiries/${id}`,{method:'PATCH',body:JSON.stringify({status})})
    await loadDashboard()
  }

  const exportData = async () => {
    const body=await api('/api/admin/export')
    const url=URL.createObjectURL(new Blob([JSON.stringify(body,null,2)],{type:'application/json'}))
    const link=document.createElement('a'); link.href=url; link.download=`meghpushpam-backup-${new Date().toISOString().slice(0,10)}.json`; link.click(); URL.revokeObjectURL(url)
  }

  const importLocalRecords = async event => {
    const file=event.target.files?.[0]
    if (!file) return
    try {
      const parsed=JSON.parse(await file.text())
      const records=[
        ...(Array.isArray(parsed.enquiries)?parsed.enquiries.map(r=>({...r,type:'enquiry'})):[]),
        ...(Array.isArray(parsed.subscribers)?parsed.subscribers.map(r=>({...r,type:'subscriber'})):[])
      ]
      const preview=await api('/api/admin/migration/preview',{method:'POST',body:JSON.stringify({records})})
      if (!window.confirm(`Preview: ${preview.counts.enquiries} enquiries and ${preview.counts.subscribers} subscribers. ${preview.conflicts.duplicates} subscriber duplicates will be skipped. Import now?`)) return
      const result=await api('/api/admin/migration/import',{method:'POST',body:JSON.stringify({records})})
      setError(`${result.imported} records imported safely.`)
      await loadDashboard()
    } catch (err) {setError(err.message)}
  }

  if (checking) return <section className="admin-login"><div className="admin-login-card">Checking secure session...</div></section>
  if (!active) return (
    <section className="admin-login">
      <form className="admin-login-card" onSubmit={login}>
        <img src="/images/logo.png" alt="Meghpushpam" />
        <h1>Website Admin</h1>
        <div className="field"><label htmlFor="email">Admin Email</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
        <div className="field" style={{marginTop:14}}><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
        {error && <div className="admin-error" style={{display:'block'}}>{error}</div>}
        <button className="btn btn-primary" type="submit" style={{width:'100%',marginTop:18}}>Sign In</button>
        <p style={{textAlign:'center',fontSize:'0.78rem',color:'#7b8da4',margin:'18px 0 0'}}>Protected by server-side authentication.</p>
      </form>
    </section>
  )

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <img src="/images/logo.png" alt="Meghpushpam" />
        <nav className="admin-nav" aria-label="Admin navigation">
          {tabs.map(name=><button type="button" className={tab===name?'active':''} onClick={()=>{setTab(name);setError('')}} key={name}>{name[0].toUpperCase()+name.slice(1)}</button>)}
          <button type="button" onClick={logout}>Logout</button>
        </nav>
      </aside>
      <main className="admin-main">
        <div className="admin-topbar"><h1>Meghpushpam Control Panel</h1><div className="admin-actions"><button type="button" onClick={exportData}>Export Backup</button><label className="admin-import">Import local records<input type="file" accept="application/json" onChange={importLocalRecords} /></label><Link className="btn btn-blue-outline" to="/index.html" target="_blank">View Website</Link></div></div>
        {error && <div className="admin-error" style={{display:'block'}}>{error}</div>}
        {tab==='dashboard' && data && (
          <>
            <div className="admin-cards">
              {[['Enquiries',data.totalEnquiries],['New enquiries',data.newEnquiries],['Subscribers',data.activeSubscribers],['Products',data.totalProducts],['Active products',data.activeProducts],['Categories',data.categories]].map(([label,value])=><div className="admin-card" key={label}><span>{label}</span><strong>{value}</strong></div>)}
            </div>
            <div className="feature-card"><h3>Recent activity</h3>{data.recentActivity?.length?<ul>{data.recentActivity.map(item=><li key={item.id}><strong>{item.action.replaceAll('_',' ')}</strong> — {item.details} <small>{new Date(item.created_at).toLocaleString()}</small></li>)}</ul>:<p>No activity yet.</p>}</div>
          </>
        )}
        {tab==='enquiries' && data && <section className="admin-table-wrap"><h2>Contact Enquiries</h2><table className="admin-table"><thead><tr><th>Date</th><th>Name</th><th>Contact</th><th>Product</th><th>Type</th><th>Status</th><th>Message</th></tr></thead><tbody>{data.enquiries.length?data.enquiries.map(item=><tr key={item.id}><td>{new Date(item.created_at).toLocaleString()}</td><td>{item.name}</td><td>{item.email}<br />{item.phone}</td><td>{item.product_model||'—'}{item.product_id&&<small> ({item.product_id})</small>}</td><td>{item.type}</td><td><select defaultValue={item.status} onChange={e=>updateEnquiry(item.id,e.target.value)}><option value="new">New</option><option value="pending">Pending</option><option value="qualified">Qualified</option><option value="converted">Converted</option><option value="closed">Closed</option></select></td><td>{item.message}</td></tr>):<tr><td colSpan="7">No enquiries yet.</td></tr>}</tbody></table></section>}
        {tab==='subscribers' && data && <section className="admin-table-wrap"><h2>Newsletter Subscribers</h2><table className="admin-table"><thead><tr><th>Email</th><th>Status</th><th>Consent</th><th>Date</th></tr></thead><tbody>{data.subscribers.length?data.subscribers.map(item=><tr key={item.id}><td>{item.email}</td><td>{item.status}</td><td>{item.consent?'Recorded':'None'}</td><td>{new Date(item.created_at).toLocaleString()}</td></tr>):<tr><td colSpan="4">No subscribers yet.</td></tr>}</tbody></table></section>}
        {tab==='products' && <section><h2>Product Management</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Category</th><th>Slug</th><th>Status</th><th>Specifications</th></tr></thead><tbody>{products.map(product=><tr key={product.id}><td>{product.name}</td><td>{product.category}</td><td>{product.slug}</td><td>{product.active?'Active':'Inactive'}</td><td>{product.specifications.length} fields</td></tr>)}</tbody></table></div></section>}
        {tab==='settings' && <section><h2>Security & Settings</h2><form className="feature-card" onSubmit={changePassword}><h3>Change administrator password</h3><div className="form-grid"><div className="field"><label>Current password</label><input type="password" value={passwords.currentPassword} onChange={e=>setPasswords({...passwords,currentPassword:e.target.value})} required /></div><div className="field"><label>New password (12+ characters)</label><input type="password" minLength="12" value={passwords.newPassword} onChange={e=>setPasswords({...passwords,newPassword:e.target.value})} required /></div></div><button className="btn btn-primary" type="submit" style={{marginTop:16}}>Update password</button></form></section>}
        {['articles','content','pages'].includes(tab) && <section className="feature-card"><h2>{tab[0].toUpperCase()+tab.slice(1)} Management</h2><p>This module is connected to the centralized database foundation. Use the backup/export facility and database API for controlled content updates.</p></section>}
      </main>
    </div>
  )
}
