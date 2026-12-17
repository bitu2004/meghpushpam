import express from 'express'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcryptjs'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import initSqlJs from 'sql.js'

const app = express()
const port = Number(process.env.PORT || 5174)
const dataDir = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), 'data'))
const dbFile = path.join(dataDir, 'meghpushpam.sqlite')
fs.mkdirSync(dataDir, { recursive: true })

const SQL = await initSqlJs()
let db
if (fs.existsSync(dbFile)) {
  db = new SQL.Database(fs.readFileSync(dbFile))
} else {
  db = new SQL.Database()
}

db.run(`
  CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'admin', must_rotate INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires_at TEXT NOT NULL, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, success INTEGER NOT NULL, ip TEXT, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE NOT NULL, slug TEXT UNIQUE NOT NULL, active INTEGER NOT NULL DEFAULT 1);
  CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, name TEXT NOT NULL, slug TEXT UNIQUE NOT NULL, category TEXT NOT NULL, description TEXT, image TEXT, active INTEGER NOT NULL DEFAULT 1, specifications TEXT NOT NULL DEFAULT '[]', created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS articles (id TEXT PRIMARY KEY, title TEXT NOT NULL, excerpt TEXT, image TEXT, slug TEXT UNIQUE NOT NULL, content TEXT, published INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY, name TEXT, email TEXT, phone TEXT, subject TEXT, type TEXT, message TEXT, referral TEXT, status TEXT NOT NULL DEFAULT 'new', consent INTEGER NOT NULL DEFAULT 0, assigned_to TEXT, follow_up_at TEXT, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS subscribers (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, status TEXT NOT NULL DEFAULT 'active', consent INTEGER NOT NULL DEFAULT 1, consent_at TEXT, unsubscribed_at TEXT, created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS activity (id INTEGER PRIMARY KEY AUTOINCREMENT, action TEXT NOT NULL, details TEXT, created_at TEXT NOT NULL);
`)

const saveDb = () => fs.writeFileSync(dbFile, Buffer.from(db.export()))
const now = () => new Date().toISOString()
const stmtAll = (sql, params = []) => {
  const statement = db.prepare(sql)
  statement.bind(params)
  const rows = []
  while (statement.step()) rows.push(statement.getAsObject())
  statement.free()
  return rows
}
const stmtOne = (sql, params = []) => stmtAll(sql, params)[0] || null
const run = (sql, params = []) => db.run(sql, params)
const ensureColumn = (table, name, definition) => {
  const columns = stmtAll(`PRAGMA table_info(${table})`)
  if (!columns.some(column => column.name === name)) run(`ALTER TABLE ${table} ADD COLUMN ${name} ${definition}`)
}

ensureColumn('enquiries', 'product_id', 'TEXT')
ensureColumn('enquiries', 'product_model', 'TEXT')
ensureColumn('enquiries', 'request_key', 'TEXT')
run('CREATE UNIQUE INDEX IF NOT EXISTS enquiries_request_key_unique ON enquiries(request_key) WHERE request_key IS NOT NULL')

const seedProducts = [
  ['leveluk-jr-iv','LEVELUK Jr IV','leveluk-jr-iv.html','water','A compact, four-plate water ionizer designed with lower power use in mind.','/images/banner-img2.png',[['Electrode plates','4 solid platinum-coated titanium plates'],['Water types','4'],['Power consumption','Approx. 160 W'],['Weight','Approx. 5.3 kg']]],
  ['leveluk-sd-501','LeveLuk SD 501 / SD 501dx','leveluk-sd-501.html','water','A continuous-flow ionizer family with five selectable water types.','/images/banner-img3.png',[['Electrode plates','7 titanium plates (SD501DX listing)'],['Audio notifications','8 languages'],['Water types','5'],['Cleaning','Automatic']]],
  ['leveluk-sd-501-platinum','LEVELUK SD 501 Platinum','leveluk-sd-501-platinum.html','water','The Platinum variant of the SD 501 model range.','/images/banner-img4.png',[['Electrode plates','7 platinum-coated titanium plates'],['Display and audio','5 languages'],['Water types','5'],['Cleaning','Automatic']]],
  ['leveluk-k8','LEVELUK K8','leveluk-k8.html','water','Explore this LEVELUK model and available information.','/images/banner-img5.png',[['Electrode plates','8 platinum-dipped titanium plates'],['Display and audio','8 languages'],['Water types','5'],['Power supply','100–240 V AC']]],
  ['leveluk-super-501','LEVELUK Super 501','leveluk-super-501.html','water','A higher-capacity home model with a dual plate configuration and twin-hose system.','/images/banner-img6.png',[['Electrode plates','7-plate and 5-plate configuration'],['Water types','5'],['Connection','Twin-hose system'],['Power consumption','Approx. 200 W']]],
  ['anespa-dx','ANESPA DX','anespa-dx.html','spa','A mineral-ion bathing and shower system with a dual-cartridge design.','/images/banner-img7.png',[['Category','Mineral-ion bath and shower system'],['Water output','Mineral-ion water'],['Cartridge system','Dual cartridge'],['Water flow','Approx. 4 gallons per minute']]],
  ['enaguarde','ENAGuarde','enaguarde.html','filtration','A filtration product represented in the Meghpushpam catalog.','',[['Category','Filtration'],['Current details','Confirm specifications with an authorised distributor']]],
  ['emguarde','emGuarde','emguarde','wellness','Ask a distributor for product information about emGuarde.','/images/banner-img8.png',[['Category','Other wellness products'],['Current details','Ask an authorised distributor for current specifications']]]
]
if (!stmtOne('SELECT id FROM products LIMIT 1')) {
  for (const [id,name,slug,category,description,image,specifications] of seedProducts) {
    run('INSERT INTO products (id,name,slug,category,description,image,specifications,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)', [id,name,slug,category,description,image,JSON.stringify(specifications),now(),now()])
  }
  for (const [name,slug] of [['Water ionizers','water'],['Spa','spa'],['Filtration','filtration'],['Other wellness products','wellness']]) run('INSERT OR IGNORE INTO categories (name,slug) VALUES (?,?)', [name,slug])
  saveDb()
}

if (!stmtOne('SELECT id FROM users LIMIT 1')) {
  const email = (process.env.ADMIN_EMAIL || 'owner@meghpushpam.com').toLowerCase()
  let password = process.env.ADMIN_PASSWORD
  if (!password) {
    password = crypto.randomBytes(18).toString('base64url')
    console.log(`[SECURE PROVISIONING] Temporary admin password for ${email}: ${password}`)
    console.log('[SECURE PROVISIONING] Change it immediately after login.')
  }
  run('INSERT INTO users (email,password_hash,role,must_rotate,created_at) VALUES (?,?,?,?,?)', [email,bcrypt.hashSync(password,12),'admin',process.env.ADMIN_PASSWORD ? 0 : 1,now()])
  saveDb()
}

app.disable('x-powered-by')
app.use(express.json({ limit: '2mb' }))
app.use(cookieParser())

const getSessionUser = (req) => {
  const token = req.cookies?.mp_session
  if (!token) return null
  const session = stmtOne('SELECT s.*,u.email,u.role,u.must_rotate FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?', [token])
  if (!session || new Date(session.expires_at) <= new Date()) return null
  return session
}
const requireAdmin = (req,res,next) => {
  const user = getSessionUser(req)
  if (!user) return res.status(401).json({ error:'Authentication required' })
  req.user = user
  next()
}

app.get('/api/health', (_req,res) => res.json({ ok:true }))
app.get('/api/products', (_req,res) => {
  const products = stmtAll('SELECT * FROM products WHERE active=1 ORDER BY created_at').map(p => ({...p,specifications:JSON.parse(p.specifications || '[]')}))
  res.json({ products })
})
app.get('/api/articles', (_req,res) => res.json({ articles: stmtAll('SELECT * FROM articles WHERE published=1 ORDER BY created_at DESC') }))

app.post('/api/subscribers', (req,res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error:'Valid email address required' })
  if (req.body.consent !== true) return res.status(400).json({error:'Newsletter consent is required'})
  if (stmtOne('SELECT id FROM subscribers WHERE email=?',[email])) return res.status(200).json({ ok:true })
  const id = crypto.randomUUID()
  run('INSERT INTO subscribers (id,email,status,consent,consent_at,created_at) VALUES (?,?,?,?,?,?)',[id,email,'active',1,now(),now()])
  run('INSERT INTO activity (action,details,created_at) VALUES (?,?,?)',['subscriber_added',email,now()])
  saveDb()
  res.status(201).json({ ok:true })
})

app.post('/api/enquiries', (req,res) => {
  const body = req.body || {}
  const name=String(body.name || '').trim()
  const email=String(body.email || '').trim().toLowerCase()
  const phone=String(body.phone || '').trim()
  const message=String(body.message || '').trim()
  const requestKey=String(req.get('Idempotency-Key') || '').trim()
  if (String(body.website || '').trim()) return res.status(400).json({error:'Invalid submission'})
  if (body.consent !== true) return res.status(400).json({error:'Enquiry consent is required'})
  if (!name || !email || !message) return res.status(400).json({ error:'Name, email and message are required' })
  if (name.length>120 || email.length>254 || message.length>5000) return res.status(400).json({error:'One or more fields exceed the allowed length'})
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({error:'Valid email address required'})
  if (phone && (!/^[+()\d.\-\s]+$/.test(phone) || phone.replace(/\D/g,'').length<7 || phone.replace(/\D/g,'').length>15)) return res.status(400).json({error:'Enter a valid phone number'})
  if (!requestKey || requestKey.length>100) return res.status(400).json({error:'Submission key is required'})
  const prior=stmtOne('SELECT id FROM enquiries WHERE request_key=?',[requestKey])
  if (prior) return res.status(200).json({ok:true,id:prior.id,reference:`MP-${prior.id.slice(0,8).toUpperCase()}`})
  const id = crypto.randomUUID()
  run('INSERT INTO enquiries (id,name,email,phone,subject,type,message,referral,consent,created_at,product_id,product_model,request_key) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)',[id,name,email,phone,String(body.subject || '').trim(),String(body.type || '').trim(),message,String(body.referral || '').trim(),body.consent ? 1 : 0,now(),String(body.productId || '').trim(),String(body.productModel || '').trim(),requestKey])
  run('INSERT INTO activity (action,details,created_at) VALUES (?,?,?)',['enquiry_received',String(body.subject || 'General enquiry'),now()])
  saveDb()
  res.status(201).json({ ok:true,id,reference:`MP-${id.slice(0,8).toUpperCase()}` })
})

const loginAttempts = new Map()
app.post('/api/auth/login',(req,res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  const key = `${req.ip}:${email}`
  const recent = (loginAttempts.get(key) || []).filter(time => Date.now()-time < 15*60*1000)
  if (recent.length >= 5) return res.status(429).json({ error:'Too many attempts. Try again later.' })
  const user = stmtOne('SELECT * FROM users WHERE email=?',[email])
  const valid = user && bcrypt.compareSync(password,user.password_hash)
  run('INSERT INTO login_attempts (email,success,ip,created_at) VALUES (?,?,?,?)',[email,valid?1:0,req.ip,now()])
  if (!valid) { recent.push(Date.now()); loginAttempts.set(key,recent); saveDb(); return res.status(401).json({ error:'Invalid email or password' }) }
  loginAttempts.delete(key)
  const token = crypto.randomBytes(32).toString('hex')
  run('INSERT INTO sessions (token,user_id,expires_at,created_at) VALUES (?,?,?,?)',[token,user.id,new Date(Date.now()+8*60*60*1000).toISOString(),now()])
  saveDb()
  res.cookie('mp_session',token,{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:8*60*60*1000})
  res.json({ ok:true,user:{email:user.email,role:user.role,mustRotate:!!user.must_rotate} })
})
app.post('/api/auth/logout',requireAdmin,(req,res) => {
  run('DELETE FROM sessions WHERE token=?',[req.cookies?.mp_session])
  saveDb(); res.clearCookie('mp_session'); res.json({ok:true})
})
app.get('/api/auth/me',requireAdmin,(req,res) => res.json({ user:{email:req.user.email,role:req.user.role,mustRotate:!!req.user.must_rotate} }))

app.post('/api/auth/password',requireAdmin,(req,res) => {
  const current = String(req.body.currentPassword || '')
  const next = String(req.body.newPassword || '')
  const user = stmtOne('SELECT * FROM users WHERE id=?',[req.user.user_id])
  if (!bcrypt.compareSync(current,user.password_hash)) return res.status(400).json({error:'Current password is incorrect'})
  if (next.length < 12) return res.status(400).json({error:'New password must be at least 12 characters'})
  run('UPDATE users SET password_hash=?,must_rotate=0 WHERE id=?',[bcrypt.hashSync(next,12),user.id])
  run('DELETE FROM sessions WHERE user_id=?',[user.id])
  saveDb(); res.clearCookie('mp_session'); res.json({ok:true})
})

app.get('/api/admin/dashboard',requireAdmin,(req,res) => {
  const count = sql => stmtOne(sql)?.count || 0
  res.json({
    totalProducts:count('SELECT COUNT(*) count FROM products'),
    activeProducts:count('SELECT COUNT(*) count FROM products WHERE active=1'),
    categories:count('SELECT COUNT(*) count FROM categories'),
    totalEnquiries:count('SELECT COUNT(*) count FROM enquiries'),
    newEnquiries:count("SELECT COUNT(*) count FROM enquiries WHERE status='new'"),
    pendingEnquiries:count("SELECT COUNT(*) count FROM enquiries WHERE status IN ('new','pending')"),
    activeSubscribers:count("SELECT COUNT(*) count FROM subscribers WHERE status='active'"),
    recentActivity:stmtAll('SELECT * FROM activity ORDER BY id DESC LIMIT 8'),
    enquiries:stmtAll('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 100'),
    subscribers:stmtAll('SELECT * FROM subscribers ORDER BY created_at DESC LIMIT 100')
  })
})

app.patch('/api/admin/products/:id',requireAdmin,(req,res) => {
  const existing=stmtOne('SELECT * FROM products WHERE id=?',[req.params.id])
  if (!existing) return res.status(404).json({error:'Product not found'})
  const body=req.body||{}
  run('UPDATE products SET name=?,slug=?,category=?,description=?,image=?,active=?,specifications=?,updated_at=? WHERE id=?',[
    String(body.name||existing.name),String(body.slug||existing.slug),String(body.category||existing.category),
    String(body.description||existing.description||''),String(body.image||existing.image||''),body.active===false?0:1,
    JSON.stringify(Array.isArray(body.specifications)?body.specifications:JSON.parse(existing.specifications||'[]')),now(),req.params.id
  ])
  saveDb(); res.json({ok:true})
})

app.patch('/api/admin/enquiries/:id',requireAdmin,(req,res) => {
  const allowed = ['status','assigned_to','follow_up_at']
  for (const key of allowed) if (Object.prototype.hasOwnProperty.call(req.body,key)) run(`UPDATE enquiries SET ${key}=? WHERE id=?`,[req.body[key] || null,req.params.id])
  saveDb(); res.json({ok:true})
})

app.get('/api/admin/export',requireAdmin,(_req,res) => {
  res.json({ exportedAt:now(), products:stmtAll('SELECT * FROM products'), articles:stmtAll('SELECT * FROM articles'), enquiries:stmtAll('SELECT * FROM enquiries'), subscribers:stmtAll('SELECT * FROM subscribers'), settings:stmtAll('SELECT * FROM settings') })
})

app.post('/api/admin/migration/preview',requireAdmin,(req,res) => {
  const records = req.body?.records || []
  const list = Array.isArray(records)?records:[]
  const duplicates=list.filter(r=>r.type==='subscriber'&&stmtOne('SELECT id FROM subscribers WHERE email=?',[String(r.email||'').trim().toLowerCase()])).length
  res.json({ dryRun:true, counts:{enquiries:list.filter(r=>r.type==='enquiry').length,subscribers:list.filter(r=>r.type==='subscriber').length}, conflicts:{duplicates} })
})

app.post('/api/admin/migration/import',requireAdmin,(req,res) => {
  const records = Array.isArray(req.body?.records)?req.body.records:[]
  let imported = 0
  for (const record of records) {
    if (record.type==='enquiry') {
      const id = String(record.id || crypto.randomUUID())
      if (!stmtOne('SELECT id FROM enquiries WHERE id=?',[id])) {run('INSERT INTO enquiries (id,name,email,phone,subject,type,message,referral,consent,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)',[id,record.name||'',record.email||'',record.phone||'',record.subject||'',record.typeName||'',record.message||'',record.referral||'',record.consent?1:0,record.createdAt||now()]); imported++}
    }
    if (record.type==='subscriber') {
      const email = String(record.email||'').trim().toLowerCase()
      if (email && !stmtOne('SELECT id FROM subscribers WHERE email=?',[email])) {run('INSERT INTO subscribers (id,email,status,consent,consent_at,created_at) VALUES (?,?,?,?,?,?)',[crypto.randomUUID(),email,'active',record.consent?1:1,record.createdAt||now(),record.createdAt||now()]); imported++}
    }
  }
  saveDb(); res.json({ok:true,imported})
})

app.use(express.static(path.join(process.cwd(),'dist')))
app.use((req,res,next) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({error:'Not found'})
  res.sendFile(path.join(process.cwd(),'dist','index.html'),err => err&&next(err))
})

app.listen(port, () => console.log(`Meghpushpam server listening on http://localhost:${port}`))
