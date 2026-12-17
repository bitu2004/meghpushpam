import { Link, useLocation, useParams } from 'react-router-dom'
import { useEffect, useMemo, useRef, useState } from 'react'

export function PageHero({ title, subtitle, image }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `linear-gradient(120deg,rgba(6,21,47,.96),rgba(0,59,206,.78)),url('${image}')` }}>
      <div className="container"><div className="breadcrumb"><Link to="/index.html">Home</Link><span>/</span><span>{title}</span></div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
    </section>
  )
}


export function HomePage() {
  const [waterType, setWaterType] = useState({ title: 'Strong Kangen Water', ph: 'pH 11.5' })
  const waterTypes = [
    ['Strong Kangen 11.5', 'Strong Kangen Water', 'pH 11.5'],
    ['Kangen 8.5–9.5', 'Kangen Water', 'pH 8.5–9.5'],
    ['Clean Water 7.0', 'Clean Water', 'pH 7.0'],
    ['Beauty Water 6.0', 'Beauty Water', 'pH 6.0'],
    ['Strong Acidic 2.5', 'Strong Acidic Water', 'pH 2.5'],
  ]
  return (
    <>
      <section className="hero">
        <div className="hero-orb one" /><div className="hero-orb two" />
        <div className="container hero-layout">
          <div className="hero-content reveal"><h1>Live Well. <span>Grow Wealth. Go Worldwide.</span></h1><p>Discover a purpose-driven community focused on wellness education, informed lifestyle choices, personal development and meaningful entrepreneurial opportunities.</p><div className="hero-actions"><Link className="btn btn-primary" to="/contact.html?type=demo#demo-form">Book a Free Water Demo</Link><Link className="btn btn-outline" to="/opportunity.html">Join Our Team</Link></div></div>
          <div className="hero-visual reveal" aria-label="Meghpushpam wellness solutions"><img src="/images/banner-img5.png" alt="LeveLuk K8 water ionizer" /><div className="hero-badge hero-badge-one"><span>01</span><small>Wellness</small></div><div className="hero-badge hero-badge-two"><span>24/7</span><small>Everyday Living</small></div></div>
        </div>
        <p className="hero-tagline">Wellness. Wealth. Worldwide</p>
      </section>
      <section className="section" id="about"><div className="container grid-2"><div className="media-card reveal"><img src="/images/banner-img2.png" alt="LeveLuk Jr IV water ionizer" /></div><div className="copy reveal"><span className="eyebrow">Welcome to Meghpushpam</span><h2>Purpose-led wellness for everyday living.</h2><p>Meghpushpam brings product education, everyday wellbeing, and business opportunities into one connected brand experience. Our approach helps people learn, choose responsibly, and build a considered relationship with modern lifestyle solutions.</p><div className="value-grid"><div className="value-card"><strong>Mission</strong><p>Make useful wellness education approachable.</p></div><div className="value-card"><strong>Vision</strong><p>Support confident, informed lifestyle choices.</p></div><div className="value-card"><strong>Values</strong><p>Integrity, learning, community and growth.</p></div></div><Link className="btn btn-blue-outline" to="/about.html" style={{ marginTop: 28 }}>Read Our Story</Link></div></div></section>
      <section className="section section-light"><div className="container"><div className="section-heading reveal"><span className="eyebrow">Everyday wellbeing</span><h2>Build better daily habits.</h2><p>Hydration, movement, balance and informed product choices can become simple parts of a sustainable routine.</p></div><div className="wellness-panel reveal"><div className="wellness-list"><article className="wellness-item"><div className="icon">H₂O</div><h3>Hydration awareness</h3><p>Learn why consistent, mindful hydration matters in everyday routines.</p></article><article className="wellness-item"><div className="icon">♢</div><h3>Balanced living</h3><p>Explore practical habits that support a more considered lifestyle.</p></article><article className="wellness-item"><div className="icon">◎</div><h3>Product education</h3><p>Understand available solutions before deciding what suits your needs.</p></article></div></div></div></section>
      <FeaturedProducts />
      <section className="section section-soft"><div className="container"><div className="section-heading reveal"><span className="eyebrow">Why Meghpushpam</span><h2>Clarity before commitment.</h2></div><div className="grid-4">{['Informed choices','Accessible learning','Personal growth','Connected community'].map((title, index) => <article className="feature-card reveal" key={title}><div className="icon">0{index + 1}</div><h3>{title}</h3><p>{['Product information is presented clearly and without unsupported claims.','Useful guidance makes wellness and product categories easier to understand.','Resources and opportunities are designed around responsible development.','Discover a brand approach that values communication and support.'][index]}</p></article>)}</div></div></section>
      <section className="section"><div className="container"><div className="section-heading reveal"><span className="eyebrow">Our journey</span><h2>Grounded in learning. Growing with community.</h2><p>Our story is shaped by product education, everyday wellbeing and connections with our community.</p></div></div></section>
      <section className="section section-light water-guide"><div className="container"><div className="section-heading reveal"><span className="eyebrow">Product education</span><h2>Explore the 5 types of Kangen Water.</h2><p>See the water types and key product terms at a glance. Refer to official product guidance for details and intended use.</p></div><div className="water-properties">{[['Antioxidant / ORP','ORP stands for oxidation-reduction potential.'],['Alkalinity / pH','The pH scale describes how acidic or alkaline a solution is.'],['Micro-clustering','A product term used in Kangen Water education.']].map(([title,text]) => <article className="feature-card reveal" key={title}><span className="water-property-number">+</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="water-type-explorer reveal"><div className="water-type-tabs" role="tablist" aria-label="Kangen Water types">{waterTypes.map(([label, title, ph]) => <button key={label} type="button" role="tab" aria-selected={waterType.title === title} onClick={() => setWaterType({ title, ph })}>{label}</button>)}</div><div className="water-type-panel" role="tabpanel"><span className="eyebrow">Selected water type</span><h3>{waterType.title}</h3><p>{waterType.ph}</p></div></div></div></section>
      <section className="section" id="events-resources"><div className="container"><div className="section-heading reveal"><span className="eyebrow">Events &amp; resources</span><h2>Meet, learn and explore.</h2><p>Ask a Meghpushpam distributor for upcoming Distributor Training Meeting dates, locations and current product brochures.</p></div><div className="grid-2"><article className="feature-card reveal"><span className="product-category">Distributor Training Meetings</span><h3>Find an upcoming DTM</h3><p>Connect with a distributor for the latest meeting schedule and venue details.</p><Link className="btn btn-blue-outline" to="/contact.html?type=dtm#demo-form">Ask About Upcoming DTMs</Link></article><article className="feature-card reveal"><span className="product-category">Product brochures</span><h3>Request official product information</h3><p>Ask for the manufacturer-approved brochure for the product you are exploring.</p><Link className="btn btn-blue-outline" to="/products.html">Browse Products</Link></article></div></div></section>
      <ArticleSection />
      <section className="cta-band"><div className="container reveal"><span className="eyebrow" style={{ color: '#aeefff' }}>Take the next step</span><h2>See Kangen Water for yourself.</h2><Link className="btn" style={{ background: 'white', color: 'var(--blue)' }} to="/contact.html?type=demo#demo-form">Book a Free Water Demo</Link><Link className="btn btn-outline" to="/opportunity.html" style={{ marginLeft: 10 }}>Join Our Team</Link></div></section>
    </>
  )
}

function FeaturedProducts() {
  const products = [
    ['leveluk-jr-iv.html','/images/banner-img2.png','LeveLuk Jr IV','An entry-level model in the LeveLuk water ionizer range.','View Details'],
    ['leveluk-sd-501.html','/images/banner-img3.png','LeveLuk SD 501 / SD 501dx','Explore the SD 501 model range and its available product information.','View Details'],
    ['leveluk-k8.html','/images/banner-img5.png','LeveLuk K8','Explore this LeveLuk model through its available product overview.','View Details'],
    ['anespa-dx.html','/images/banner-img7.png','ANESPA DX','View the ANESPA DX product overview.','View Details'],
  ]
  return (
    <section className="section" id="products"><div className="container"><div className="section-heading reveal"><span className="eyebrow">Featured products</span><h2>Explore considered wellness solutions.</h2><p>Browse the product range currently represented by Meghpushpam. Review each detailed page for available information.</p></div><div className="product-grid">{products.map(([file,image,name,description,action]) => <article className="product-card reveal" key={file}><Link className="product-image" to={`/products/${file}`}><img src={image} alt={name} /></Link><div className="product-info"><span className="product-category">Product</span><h3>{name}</h3><p>{description}</p><Link className="btn btn-blue-outline" to={`/products/${file}`}>{action}</Link></div></article>)}</div><div style={{ textAlign:'center',marginTop:38 }}><Link className="btn btn-primary" to="/products.html">View All Products</Link></div></div></section>
  )
}

function ArticleSection() {
  const articles = [
    ['img-1.png','Understanding Everyday Wellness','Start with routines that are practical, sustainable and suited to your life.','/blog/wellness-basics.html'],
    ['img-2.png','The Importance of Healthy Hydration Habits','Why a consistent approach to water deserves attention.','/blog/healthy-hydration.html'],
    ['img-3.png','Building a Balanced Lifestyle','Simple frameworks for maintaining a considered daily rhythm.','/blog/balanced-lifestyle.html'],
  ]
  return (
    <section className="section section-light"><div className="container"><div className="section-heading reveal"><span className="eyebrow">Latest insights</span><h2>Learn a little every day.</h2></div><div className="article-grid">{articles.map(([image,title,description,path]) => <article className="article-card reveal" key={path}><img src={`/images/${image}`} alt={title} /><div className="article-content"><span className="product-category">Editorial</span><h3>{title}</h3><p>{description}</p><Link className="btn btn-blue-outline" to={path}>Read Article</Link></div></article>)}</div></div></section>
  )
}

export function AboutPage() {
  return (
    <>
      <PageHero title="About Meghpushpam" subtitle="Wellness. Wealth. Worldwide." image="/images/company-img1.png" />
      <section className="section"><div className="container grid-2"><div className="copy reveal"><span className="eyebrow">Our story</span><h2>Making better choices easier to understand.</h2><p>Meghpushpam is a wellness-focused brand experience built around education, innovative lifestyle solutions and meaningful connections. We believe people should explore products and opportunities with clarity and enough information to make their own decisions.</p></div><div className="media-card reveal"><img src="/images/company-img1.png" alt="Meghpushpam brand story" /></div></div></section>
      <section className="section section-light"><div className="container grid-3">{[['M','Our Mission','To make wellness education and responsible lifestyle product information clear, approachable and useful.'],['V','Our Vision','To support a more informed, connected and optimistic community seeking balanced everyday living.'],['C','Our Commitment','To communicate transparently, avoid unsupported promises and keep personal choice at the center.']].map(([icon,title,text]) => <article className="feature-card reveal" key={title}><div className="icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="section"><div className="container"><div className="section-heading reveal"><span className="eyebrow">What guides us</span><h2>Our values and philosophy.</h2></div><div className="value-grid">{[['Integrity','Clear language, verified information and honest expectations.'],['Education','Knowledge that helps people compare options and ask better questions.'],['Community','Respectful connection, learning and shared progress.'],['Personal growth','Practical resources for developing confidence and independence.'],['Responsibility','Thoughtful communication without unsupported health or income claims.'],['Opportunity','Participation based on informed understanding and clear support.']].map(([title,text]) => <div className="value-card reveal" key={title}><strong>{title}</strong><p>{text}</p></div>)}</div></div></section>
      <section className="cta-band"><div className="container reveal"><h2>Discover what Meghpushpam can mean for you.</h2><Link className="btn" style={{ background:'white',color:'var(--blue)' }} to="/contact.html">Start a Conversation</Link></div></section>
    </>
  )
}

const catalog = [
  ['water','leveluk-jr-iv.html','/images/banner-img2.png','LEVELUK Jr IV','An entry-level model in the LEVELUK range.'],
  ['water','leveluk-sd-501.html','/images/banner-img3.png','LeveLuk SD 501 / SD 501dx','Explore the SD 501 model range and its available product information.'],
  ['water','leveluk-sd-501-platinum.html','/images/banner-img4.png','LEVELUK SD 501 Platinum','The Platinum variant of the SD 501 model range.'],
  ['water','leveluk-k8.html','/images/banner-img5.png','LEVELUK K8','Explore this LEVELUK model and available information.'],
  ['water','leveluk-super-501.html','/images/banner-img6.png','LEVELUK Super 501','A model in the Super 501 product family.'],
  ['spa','anespa-dx.html','/images/banner-img7.png','ANESPA DX','A lifestyle shower spa solution represented in the range.'],
  ['filtration','enaguarde.html','','ENAGuarde','Explore the ENAGuarde filtration product overview.'],
  ['wellness','emGuarde','/images/banner-img8.png','emGuarde','Ask a distributor for product information about emGuarde.'],
]

export function ProductsPage() {
  const [query,setQuery] = useState('')
  const [searchTerm,setSearchTerm] = useState('')
  const [category,setCategory] = useState('all')
  const [sort,setSort] = useState('')
  const [remoteProducts,setRemoteProducts] = useState(null)
  useEffect(() => {
    const timer=window.setTimeout(()=>setSearchTerm(query.trim().toLowerCase()),180)
    return ()=>window.clearTimeout(timer)
  },[query])
  useEffect(() => {
    fetch('/api/products').then(response=>{
      if (!response.ok) throw new Error('Unable to load products')
      return response.json()
    }).then(body=>setRemoteProducts(body.products.map(p=>[p.category,p.slug,p.id==='enaguarde'&&p.image==='/images/banner-img8.png'?'':p.image,p.name,p.description,p.id,p.model||p.name])))
      .catch(error=>console.error('Unable to load the product catalog.',error))
  },[])
  const products = useMemo(() => {
    const source = remoteProducts || catalog
    const filtered = source.filter(([cat,slug,,name,description,id,model]) => {
      if (category !== 'all' && cat !== category) return false
      const searchable=`${name} ${model||''} ${slug} ${cat} ${description||''} ${id||''}`.toLowerCase()
      return !searchTerm || searchTerm.split(/\s+/).every(term => searchable.includes(term) || searchable.split(/[\s/-]+/).some(word => {
        if (term.length<5 || Math.abs(word.length-term.length)>1) return false
        let differences=0
        for (let i=0,j=0;i<word.length&&j<term.length;i++,j++) {
          if (word[i]!==term[j]) {
            differences++
            if (word.length>term.length) j--
            if (term.length>word.length) i--
            if (differences>1) return false
          }
        }
        return differences<=1
      }))
    })
    return sort === 'name' ? [...filtered].sort((a,b) => a[3].localeCompare(b[3])) : filtered
  }, [searchTerm,category,sort,remoteProducts])
  const resetFilters=()=>{setQuery('');setCategory('all');setSort('')}
  return (
    <>
      <PageHero title="Our Products" subtitle="Explore the range represented on this website." image="/images/banner-img5.png" />
      <section className="section"><div className="container"><div className="product-toolbar reveal"><input className="search-input" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products" aria-label="Search by name, model, category or product ID" /><select className="filter-select" value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter products"><option value="all">All categories</option><option value="water">Water ionizers</option><option value="spa">Spa</option><option value="filtration">Filtration</option><option value="wellness">Other wellness products</option></select><select className="filter-select" value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="">Featured</option><option value="name">Sort by name</option></select><button type="button" className="btn btn-blue-outline" onClick={resetFilters}>Reset Filters</button></div><p role="status" aria-live="polite">{products.length} {products.length===1?'product':'products'} found</p>{products.length ? <div className="product-grid">{products.map(([cat,file,image,name,description,id]) => <article className="product-card reveal" data-category={cat} data-name={name} key={id||file}><Link className="product-image" to={`/products/${file}`}>{image?<img src={image} alt={name} />:<span className="product-image-placeholder">Approved product image pending</span>}</Link><div className="product-info"><span className="product-category">{cat}</span><h3>{name}</h3><p>{description}</p><Link className="btn btn-blue-outline" to={`/products/${file}`}>View Details</Link></div></article>)}</div>:<div className="feature-card" role="status"><h2>No products found</h2><p>Try a different search or reset the filters.</p><button type="button" className="btn btn-blue-outline" onClick={resetFilters}>Clear Search and Filters</button></div>}</div></section>
      <section className="cta-band"><div className="container reveal"><h2>Need help choosing?</h2><Link className="btn" style={{ background:'white',color:'var(--blue)' }} to="/contact.html">Make an Enquiry</Link></div></section>
    </>
  )
}

const productDetails = {
  'leveluk-jr-iv.html': { name:'LEVELUK Jr IV', summary:'A compact, four-plate water ionizer designed with lower power use in mind.', image:'/images/banner-img2.png', specs:[['Electrode plates','4 solid platinum-coated titanium plates'],['Water types','4'],['Power consumption','Approx. 160 W'],['Weight','Approx. 5.3 kg']] },
  'leveluk-k8.html': { name:'LEVELUK K8', summary:'An eight-plate water ionizer with multi-voltage power and display/audio support in eight languages.', image:'/images/banner-img5.png', specs:[['Electrode plates','8 platinum-dipped titanium plates'],['Display and audio','8 languages'],['Water types','5'],['Power supply','100–240 V AC']] },
  'leveluk-sd-501.html': { name:'LeveLuk SD 501 / SD 501dx', summary:'A continuous-flow ionizer family with five selectable water types.', image:'/images/banner-img3.png', specs:[['Electrode plates','7 titanium plates (SD501DX listing)'],['Audio notifications','8 languages'],['Water types','5'],['Cleaning','Automatic']] },
  'leveluk-sd-501-platinum.html': { name:'LEVELUK SD 501 Platinum', summary:'The seven-plate SD501 Platinum with five-language support.', image:'/images/banner-img4.png', specs:[['Electrode plates','7 platinum-coated titanium plates'],['Display and audio','5 languages'],['Water types','5'],['Cleaning','Automatic']] },
  'leveluk-super-501.html': { name:'LEVELUK Super 501', summary:'A higher-capacity home model with a dual plate configuration and twin-hose system.', image:'/images/banner-img6.png', specs:[['Electrode plates','7-plate and 5-plate configuration'],['Water types','5'],['Connection','Twin-hose system'],['Power consumption','Approx. 200 W']] },
  'anespa-dx.html': { name:'ANESPA DX', summary:'A mineral-ion bathing and shower system with a dual-cartridge design.', image:'/images/banner-img7.png', specs:[['Category','Mineral-ion bath and shower system'],['Water output','Mineral-ion water'],['Cartridge system','Dual cartridge'],['Water flow','Approx. 4 gallons per minute']] },
  'enaguarde.html': { name:'ENAGuarde', summary:'A filtration product represented in the Meghpushpam catalog.', image:'', specs:[['Category','Filtration'],['Current details','Confirm specifications with an authorised distributor']] },
  'emguarde': { name:'emGuarde', summary:'Product details and specifications are available from an authorised distributor.', image:'/images/banner-img8.png', specs:[['Category','Other wellness products'],['Current specifications','Please request current manufacturer-approved details']] },
}

export function ProductDetailPage() {
  const { file } = useParams()
  const [remoteProduct,setRemoteProduct] = useState(null)
  const [loaded,setLoaded] = useState(false)
  const [catalogLoaded,setCatalogLoaded] = useState(false)
  useEffect(()=>{
    let active=true
    fetch('/api/products').then(response=>{
      if (!response.ok) throw new Error('Unable to load product details')
      return response.json()
    }).then(body=>{
      if (active) setCatalogLoaded(true)
      if (active) setRemoteProduct(body.products.find(product=>product.slug.toLowerCase()===file.toLowerCase())||null)
    }).catch(error=>console.error('Unable to load product details.',error)).finally(()=>{if(active)setLoaded(true)})
    return ()=>{active=false}
  },[file])
  const storedProduct=remoteProduct&&{
    id:remoteProduct.id,name:remoteProduct.name,model:remoteProduct.model||remoteProduct.name,
    summary:remoteProduct.description,image:remoteProduct.id==='enaguarde'&&remoteProduct.image==='/images/banner-img8.png'?'':remoteProduct.image,
    specs:Array.isArray(remoteProduct.specifications)?remoteProduct.specifications:[]
  }
  const product = catalogLoaded ? storedProduct : productDetails[file]
  if (!product && !loaded) return <section className="section"><div className="container">Loading product details…</div></section>
  if (!product) return <PageHero title="Product not found" subtitle="This product may be unavailable or unpublished." image="/images/banner-img5.png" />
  return (
    <>
      <section className="product-detail-hero"><div className="container detail-grid"><div className="detail-image">{product.image?<img src={product.image} alt={product.name} />:<div className="product-image-placeholder">Approved product image pending</div>}</div><div className="detail-copy"><span className="eyebrow">Product detail</span><h1>{product.name}</h1><p>{product.summary}</p><Link className="btn btn-primary" to={`/contact.html?product=${encodeURIComponent(product.name)}&productId=${encodeURIComponent(product.id||file)}&model=${encodeURIComponent(product.model||product.name)}&type=product#demo-form`}>Make an Enquiry</Link></div></div></section>
      <section className="section product-specifications-section"><div className="container grid-2"><div><table className="spec-table"><caption>Product specifications</caption><tbody>{product.specs.map(([label,value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table><p className="product-spec-source">Details may vary by model or region. Confirm current information with an authorised distributor.</p></div></div></section>
    </>
  )
}

export function WellnessPage() {
  return (
    <>
      <PageHero title="Wellness Academy" subtitle="Practical education for informed, balanced living." image="/images/company-img2.png" />
      <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Learn and explore</span><h2>Water education, hydration and everyday wellbeing.</h2><p>Educational information is intended for general awareness, not medical advice.</p></div><div className="article-grid">{[['balanced-lifestyle.html','Building a Balanced Lifestyle'],['everyday-living.html','Everyday Living'],['healthy-hydration.html','Healthy Hydration'],['wellness-basics.html','Wellness Basics'],['wellness-solutions.html','Wellness Solutions']].map(([file,title]) => <article className="article-card" key={file}><img src="/images/img-1.png" alt={title} /><div className="article-content"><span className="product-category">Academy article</span><h3>{title}</h3><p>Explore practical, non-medical guidance from the Meghpushpam editorial collection.</p><Link className="btn btn-blue-outline" to={`/blog/${file}`}>Read Article</Link></div></article>)}</div></div></section>
    </>
  )
}

export function OpportunityPage() {
  return (
    <>
      <PageHero title="Business Opportunity" subtitle="Learn about responsible entrepreneurship and distributor support." image="/images/company-img3.png" />
      <section className="section"><div className="container grid-2"><div className="copy"><span className="eyebrow">Independent distributor model</span><h2>Understand the opportunity before you participate.</h2><p>Explore product education, sales skills, communication, leadership development and community collaboration. Business outcomes vary depending on individual effort, experience, expenses and market conditions.</p></div><div className="feature-card"><h3>How to get started</h3><p>Ask questions, request a product demonstration and review the applicable independent distributor information before making a decision.</p><Link className="btn btn-primary" to="/contact.html?type=opportunity">Make an Enquiry</Link></div></div></section>
    </>
  )
}

export function ContactPage() {
  const location = useLocation()
  const [message,setMessage] = useState('')
  const [status,setStatus] = useState('')
  const [statusType,setStatusType] = useState('success')
  const [submitting,setSubmitting] = useState(false)
  const requestKey=useRef(null)
  const params = new URLSearchParams(location.search)
  const submit = async event => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); setStatusType('error'); setStatus('Please complete the required fields before submitting.'); return }
    const ref = params.get('ref')
    setSubmitting(true)
    try {
      const data = Object.fromEntries(new FormData(form).entries())
      if (!requestKey.current) requestKey.current=window.crypto.randomUUID()
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type':'application/json','Idempotency-Key':requestKey.current},
        body: JSON.stringify({...data, referral: ref || '', consent: true, productId:params.get('productId')||'', productModel:params.get('model')||''})
      })
      const result=await response.json()
      if (!response.ok) throw new Error(result.error||'Unable to submit enquiry')
      setStatusType('success')
      setStatus(`Your enquiry has been submitted securely. Reference: ${result.reference}`)
      requestKey.current=null
      form.reset()
      setMessage('')
    } catch (error) {
      console.error('Unable to submit the enquiry.', error)
      setStatusType('error')
      setStatus('Unable to submit your enquiry. Please try again or contact us directly.')
    } finally {
      setSubmitting(false)
    }
  }
  return (
    <>
      <PageHero title="Contact Us" subtitle="Tell us what you would like to know." image="/images/company-img1.png" />
      <section className="section"><div className="container grid-2">
        <div><span className="eyebrow">Get in touch</span><h2 style={{ fontFamily:'Outfit',fontSize:'clamp(2rem,4vw,3.2rem)',color:'var(--navy)',margin:'12px 0 20px' }}>Start a conversation.</h2><p style={{ lineHeight:1.8 }}>Ask about a free water demo, product details or the Meghpushpam opportunity.</p></div>
        <form className="feature-card" id="demo-form" onSubmit={submit}>
          <input type="hidden" name="productId" value={params.get('productId')||''} />
          <input type="hidden" name="productModel" value={params.get('model')||''} />
          <input type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{position:'absolute',left:'-10000px'}} />
          <div className="form-grid">
            <div className="field"><label htmlFor="name">Full Name *</label><input id="name" name="name" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="email">Email Address *</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
            <div className="field"><label htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" autoComplete="tel" pattern={'[+()0-9.\\s-]{7,25}'} title="Enter a valid phone number" /></div>
            <div className="field"><label htmlFor="subject">Subject *</label><input id="subject" name="subject" required defaultValue={params.get('product') ? `Product enquiry: ${params.get('product')}` : ''} /></div>
            <div className="field full"><label htmlFor="type">Enquiry Type *</label><select id="type" name="type" required defaultValue={params.get('type') === 'demo' ? 'Free water demo' : params.get('type') === 'dtm' ? 'Distributor Training Meeting' : params.get('type') === 'product' || params.get('product') ? 'Product enquiry' : ''}><option value="">Choose one</option><option>Free water demo</option><option>Distributor Training Meeting</option><option>Product enquiry</option><option>Wellness information</option><option>Business opportunity</option><option>General question</option></select></div>
            <div className="field full"><label htmlFor="message">Message *</label><textarea id="message" name="message" rows="5" required value={message} onChange={e=>setMessage(e.target.value)} /></div>
            <div className="field full"><label><input type="checkbox" name="consent" required /> I consent to the use of this information for responding to my enquiry. *</label></div>
            <div className="field full"><button className="btn btn-primary" type="submit" disabled={submitting}>{submitting?'Submitting…':'Send Enquiry'}</button>{status && <div className={`form-message ${statusType}`} role="status" style={{ display:'block' }}>{status}</div>}</div>
          </div>
        </form>
      </div></section>
    </>
  )
}

export function CompanyPage() {
  return (
    <>
      <PageHero title="Our Company" subtitle="One brand. Three connected perspectives." image="/images/company-img1.png" />
      <section className="section"><div className="container grid-2"><div className="copy"><span className="eyebrow">Meghpushpam approach</span><h2>Education, lifestyle solutions and community.</h2><p>Meghpushpam emphasizes transparent communication, individual learning and sustainable participation. We do not present the brand as Enagic's official corporate website or subsidiary.</p></div><div className="media-card"><img src="/images/company-img2.png" alt="Meghpushpam community" /></div></div></section>
    </>
  )
}

export function TeamPage() {
  return (
    <>
      <PageHero title="Our Team" subtitle="Community, leadership and responsible support." image="/images/company-img3.png" />
      <section className="section"><div className="container"><div className="team-placeholder"><div><span>MP</span><h2>Verified team information</h2><p>Team profiles should be added only after approval and verification.</p></div></div></div></section>
    </>
  )
}

export function NewsPage() {
  return (
    <>
      <PageHero title="News & Blog" subtitle="Insights and practical information." image="/images/news-img.png" />
      <section className="section"><div className="container article-grid">{[
        ['balanced-lifestyle.html','Building a Balanced Lifestyle','Lifestyle'],
        ['everyday-living.html','Everyday Living','Lifestyle'],
        ['healthy-hydration.html','Healthy Hydration','Hydration'],
        ['wellness-basics.html','Understanding Everyday Wellness','Wellness'],
        ['wellness-solutions.html','Wellness Solutions','Education'],
      ].map(([file,title,category]) => <article className="article-card" key={file}><img src="/images/news-img.png" alt={title} /><div className="article-content"><span className="product-category">{category}</span><h3>{title}</h3><p>Read the Meghpushpam editorial article for practical context and responsible guidance.</p><Link className="btn btn-blue-outline" to={`/blog/${file}`}>Read Article</Link></div></article>)}</div></section>
    </>
  )
}

export function FaqPage() {
  const faqs = [
    ['What does Meghpushpam provide?','Meghpushpam presents wellness education, product awareness and independent business opportunity information.'],
    ['Can this website provide medical advice?','No. Content is general educational information and is not a substitute for professional consultation.'],
    ['How can I request a water demonstration?','Use the contact page or a verified distributor referral link to submit a demonstration enquiry.'],
    ['Are product specifications fixed?','Specifications may vary by model or region. Confirm current information with an authorised distributor.'],
  ]
  return (
    <>
      <PageHero title="Frequently Asked Questions" subtitle="Clear answers about the website and enquiries." image="/images/company-img1.png" />
      <section className="section"><div className="faq-list">{faqs.map(([question,answer]) => <FaqItem key={question} question={question} answer={answer} />)}</div></section>
    </>
  )
}

function FaqItem({ question, answer }) {
  const [open,setOpen] = useState(false)
  return <div className={`faq-item ${open ? 'open' : ''}`}><button className="faq-question" type="button" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{question}</button><div className="faq-answer" style={{ display: open ? 'block' : 'none' }}>{answer}</div></div>
}

export function CompliancePage() {
  const documents = [
    {
      category: 'Management Systems',
      title: 'ISO 9001:2015 Certificate',
      description: 'Quality management system certification for Enagic International Co., Ltd.',
      file: '/compliance/ENAGIC-ISO-9001.pdf',
      type: 'PDF',
    },
    {
      category: 'Management Systems',
      title: 'ISO 14001:2015 Certificate',
      description: 'Environmental management system certification issued for Enagic International Co., Ltd.',
      file: '/compliance/ENAGIC-ISO-14001.pdf',
      type: 'PDF',
    },
    {
      category: 'Management Systems',
      title: 'ISO 13485:2016 Certificate',
      description: 'Quality management system certificate covering electrolysis water generators for medical use.',
      file: '/compliance/ENAGIC-ISO-13485.pdf',
      type: 'PDF',
    },
    {
      category: 'European Conformance',
      title: 'EU Declaration - K8',
      description: 'Declaration of conformity for the LeveLuk K8 electrolysis water system.',
      file: '/compliance/ENAGIC-EU-Conformity-K8.pdf',
      type: 'PDF',
    },
    {
      category: 'European Conformance',
      title: 'EU Declaration - SD501 / JrIV',
      description: 'Declaration of conformity for LeveLuk SD501 and LeveLuk Jr IV.',
      file: '/compliance/ENAGIC-EU-Conformity-SD501-JrIV.pdf',
      type: 'PDF',
    },
    {
      category: 'Medical & Regulatory',
      title: 'Japan Medical Device Marketing Authorization',
      description: 'Certificate identifying Enagic International Co., Ltd. as a Japanese marketing authorization holder.',
      file: '/compliance/ENAGIC-Medical-Device-Marketing-Authorization-Holder.pdf',
      type: 'PDF',
    },
    {
      category: 'Medical & Regulatory',
      title: 'Medical Device Authorization Holder',
      description: 'Japanese Ministry of Health, Labour and Welfare marketing authorization certificate.',
      file: '/compliance/ENAGIC-Medical-Device-Marketing-Authorization.pdf',
      type: 'PDF',
    },
    {
      category: 'WQA Certification',
      title: 'WQA Gold Seal Certificate',
      description: 'Gold Seal certificate for Enagic USA and the certified facility.',
      file: '/compliance/ENAGIC-WQA-Gold-Seal-Certificate.pdf',
      type: 'PDF',
    },
    {
      category: 'WQA Certification',
      title: 'Official WQA Gold Seal Listing',
      description: 'Official listing covering certified LeveLuk models and applicable WQA standards.',
      file: '/compliance/WQA-Official-Gold-Seal.pdf',
      type: 'PDF',
    },
    {
      category: 'Patent & Trademark',
      title: 'Kangen Water Trademark',
      description: 'United States trademark registration document for KANGEN WATER.',
      file: '/compliance/ENAGIC-Kangen-Water-Patent-Trademark.pdf',
      type: 'PDF',
    },
    {
      category: 'Patent & Trademark',
      title: 'Distributor Management System Patent',
      description: 'Japanese patent certificate for the distributor management system.',
      file: '/compliance/ENAGIC-Patent-Distribute-Management-System.jpg.jpeg',
      type: 'IMAGE',
    },
  ]

  return (
    <>
      <PageHero
        title="Legal & Compliance"
        subtitle="Certificates, declarations and official supporting documentation."
        image="/images/company-img1.png"
      />
      <section className="section compliance-intro">
        <div className="container">
          <div className="compliance-heading reveal">
            <span className="eyebrow">Documentation library</span>
            <h2>Verified reference documents.</h2>
            <p>
              Review the original manufacturer and certification records below. Documents are presented for information;
              current validity, scope and regional applicability should be confirmed with the issuing organization.
            </p>
          </div>
          <div className="compliance-grid">
            {documents.map((document) => (
              <article className="compliance-card reveal" key={document.title}>
                {document.file.endsWith('.jpeg') ? (
                  <a className="compliance-preview compliance-preview-image" href={document.file} target="_blank" rel="noreferrer" aria-label={`Open ${document.title}`}>
                    <img src={document.file} alt={document.title} />
                  </a>
                ) : (
                  <a className="compliance-preview" href={document.file} target="_blank" rel="noreferrer" aria-label={`Open ${document.title}`}>
                    <span className="document-icon">PDF</span>
                    <span className="document-seal">OFFICIAL<br />DOCUMENT</span>
                  </a>
                )}
                <div className="compliance-card-body">
                  <span className="compliance-category">{document.category}</span>
                  <h3>{document.title}</h3>
                  <p>{document.description}</p>
                  <div className="compliance-actions">
                    <a className="btn btn-primary" href={document.file} target="_blank" rel="noreferrer">View {document.type}</a>
                    <a className="compliance-download" href={document.file} download>Download</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="compliance-note reveal">
            <strong>Important notice</strong>
            <p>Meghpushpam is an independent distributor or brand experience and is not Enagic's official corporate website or subsidiary. Certification records remain the property of their respective issuers.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export function LegalPage({ type }) {
  const privacy = type === 'privacy'
  return (
    <>
      <PageHero title={privacy ? 'Privacy Policy' : 'Terms & Conditions'} image="/images/company-img1.png" />
      <section className="section"><div className="legal"><p className="notice">Business and legal review is required before publication.</p>{privacy ? <>
        <h2>Information collection</h2><p>This website may collect information submitted through contact or newsletter forms. The current static forms do not deliver submissions to a backend.</p>
        <h2>Information usage</h2><p>Submitted information should be used only to respond to enquiries and provide requested communication.</p>
        <h2>Cookies and analytics</h2><p>The deployed implementation should disclose all cookies or analytics tools before collecting visitor data.</p>
        <h2>Third-party services</h2><p>Google Fonts and external services may process information according to their own policies.</p>
      </> : <>
        <h2>Website use</h2><p>Information on this website is for general education and product awareness. It is not medical, legal or financial advice.</p>
        <h2>Product information</h2><p>Product availability and specifications may vary. Confirm current details with an authorised distributor.</p>
        <h2>Independent distribution</h2><p>Meghpushpam is independent and is not presented as Enagic's official corporate website or subsidiary.</p>
      </>}</div></section>
    </>
  )
}

export function ArticlePage() {
  const { file } = useParams()
  const title = file.replace('.html','').split('-').map(word => word.charAt(0).toUpperCase()+word.slice(1)).join(' ')
  return (
    <>
      <PageHero title={title} subtitle="Starter editorial content — review before publication." image="/images/img-1.png" />
      <article className="section"><div className="container" style={{ maxWidth:850 }}><p className="notice">Starter editorial content — review and edit before publication.</p><p>A balanced lifestyle is not a fixed formula. It changes as responsibilities, health and priorities change.</p><h2>Make room for recovery</h2><p>Rest, sleep and manageable pacing are important parts of planning. Sustainable routines leave space for unexpected events.</p><h2>Keep priorities clear</h2><p>Identify a few areas that matter most today. Small, thoughtful adjustments are often easier to maintain than dramatic changes.</p><h2>Ask for support</h2><p>Family, friends and qualified professionals can provide perspectives that are useful and appropriate.</p><Link className="btn btn-primary" to="/wellness.html">Explore Wellness</Link></div></article>
    </>
  )
}

export function DistributorPage() {
  return (
    <>
      <PageHero title="Distributor Information" subtitle="Independent distributor support and enquiries." image="/images/company-img3.png" />
      <section className="section"><div className="container grid-2"><div className="copy"><span className="eyebrow">Distributor</span><h2>Connect through a verified referral.</h2><p>Use your distributor's existing referral link or make a general enquiry. Existing referral tracking and WhatsApp behavior will remain compatible with the legacy implementation.</p></div><div className="feature-card"><h3>Need access or support?</h3><p>For distributor login, registration or password reset, continue to the existing platform workflow if available.</p><Link className="btn btn-primary" to="/contact.html">Contact Meghpushpam</Link></div></div></section>
    </>
  )
}
