import { Link } from 'react-router-dom'

export function PageHero({ title, subtitle, image = '/images/company-img1.png' }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `linear-gradient(120deg,rgba(15,36,71,.96),rgba(22,134,186,.78)),url('${image}')` }}>
      <div className="container"><div className="breadcrumb"><Link to="/index.html">Home</Link><span>/</span><span>{title}</span></div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-content reveal">
            <span className="eyebrow">Awareness. Education. Wellness.</span>
            <h1>Knowledge Today. <span>Wellness Tomorrow.</span></h1>
            <p>Discover the importance of hydration, mindful living and wellness through responsible education and community learning.</p>
            <div className="hero-actions"><Link className="btn btn-primary" to="/wellness.html">Explore Wellness</Link><Link className="btn btn-outline" to="/about.html">About Meghpushpam</Link></div>
          </div>
          <div className="hero-visual reveal"><img src="/images/company-img2.png" alt="Community members participating in a learning environment" /></div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container"><div className="section-heading reveal"><span className="eyebrow">Our Focus</span><h2>Learning for everyday wellbeing.</h2></div>
          <div className="grid-3">
            <article className="feature-card reveal"><img src="/images/img-1.png" alt="General water awareness" /><h3>Hydration Awareness</h3><p>Understand the importance of consistent hydration and informed drinking-water choices.</p><Link className="btn btn-blue-outline" to="/water-hydration.html">Learn More</Link></article>
            <article className="feature-card reveal"><img src="/images/company-img2.png" alt="Wellness education activity" /><h3>Wellness Education</h3><p>Explore balanced routines covering sleep, movement and everyday wellbeing.</p><Link className="btn btn-blue-outline" to="/healthy-lifestyle.html">Learn More</Link></article>
            <article className="feature-card reveal"><img src="/images/company-img3.png" alt="Community learning" /><h3>Community Learning</h3><p>Take part in responsible educational events and authorized learning presentations.</p><Link className="btn btn-blue-outline" to="/events.html">Explore Events</Link></article>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container"><div className="section-heading reveal"><span className="eyebrow">Wellness Academy</span><h2>Build knowledge through clear, practical topics.</h2></div><div className="grid-4">
          {[['Water & Hydration','/water-hydration.html'],['Understanding pH','/understanding-ph.html'],['Healthy Lifestyle','/healthy-lifestyle.html'],['Educational Articles','/educational-articles.html']].map(([title,path]) => <Link className="feature-card reveal" to={path} key={path}><div className="icon">•</div><h3>{title}</h3><p>Read educational guidance and verified general information.</p></Link>)}
        </div></div>
      </section>

      <section className="section">
        <div className="container grid-2"><div className="copy reveal"><span className="eyebrow">Events &amp; Education</span><h2>Responsible learning in community.</h2><p>Educational activities focus on hydration, balanced lifestyle habits and approved presentation resources. Product-selling and recruitment events are not offered through this website.</p><Link className="btn btn-primary" to="/events.html">View Educational Events</Link></div><div className="media-card reveal"><img src="/images/news-img.png" alt="Community educational editorial event illustration" /></div></div>
      </section>

      <section className="section section-soft">
        <div className="container grid-2"><div className="media-card reveal"><img src="/images/company-img1.png" alt="Meghpushpam educational initiative" /></div><div className="copy reveal"><span className="eyebrow">About Meghpushpam</span><h2>Education That Inspires Better Living.</h2><p>Meghpushpam is an independently managed educational initiative focused on general hydration awareness, wellness education and responsible community learning.</p><Link className="btn btn-blue-outline" to="/about.html">Read Our Story</Link></div></div>
      </section>
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageHero title="About Us" subtitle="Awareness. Education. Wellness." />
      <section className="section"><div className="container grid-2"><div className="copy reveal"><span className="eyebrow">Our initiative</span><h2>Responsible education for everyday wellbeing.</h2><p>Meghpushpam is an independently managed educational initiative focused on general hydration awareness, wellness education and meaningful community learning.</p><p>Website founder and operating information is shown below only after owner verification.</p></div><div className="media-card reveal"><img src="/images/company-img1.png" alt="Meghpushpam learning initiative" /></div></div></section>
      <section className="section section-light"><div className="container grid-3">
        {[['Mission','To promote responsible hydration awareness, wellness education and informed lifestyle choices through accessible educational resources and community learning.'],['Vision','To create a knowledgeable and wellness-conscious community through responsible education and meaningful awareness initiatives.'],['Independent status','Meghpushpam is not an official Enagic company, manufacturer, corporate office or authorized branch. Independent distributor identification requires company approval.']].map(([title,text]) => <article className="feature-card reveal" key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div></section>
      <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Our values</span><h2>The principles behind our education.</h2></div><div className="value-grid">{[['Integrity','Clear, honest and proportionate communication.'],['Transparency','No hidden commercial or recruitment purpose.'],['Education','Useful information grounded in general knowledge.'],['Responsibility','Careful language without unsupported health claims.'],['Community','Respectful learning and shared awareness.']].map(([title,text]) => <div className="value-card reveal" key={title}><strong>{title}</strong><p>{text}</p></div>)}</div></div></section>
      <section className="section section-light"><div className="container"><div className="notice">Verification required: founder name, professional biography, independent distributor identification and official company reference should be confirmed by the website owner and Enagic India before publication.</div></div></section>
    </>
  )
}

export function WellnessAcademyPage() {
  return (
    <>
      <PageHero title="Wellness Academy" subtitle="Practical education for informed, balanced living." />
      <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Learn and explore</span><h2>General knowledge for everyday wellbeing.</h2><p>Educational information is intended for general awareness, not medical advice.</p></div><div className="grid-2">
        {[['Water & Hydration','/water-hydration.html','Adequate hydration and sensible drinking-water awareness.','/images/img-1.png'],['Understanding pH','/understanding-ph.html','How the pH scale describes acidity and alkalinity.','/images/img-2.png'],['Healthy Lifestyle','/healthy-lifestyle.html','Sleep, physical activity and sustainable routines.','/images/company-img2.png'],['Educational Articles','/educational-articles.html','Short, practical articles for community learning.','/images/news-img.png']].map(([title,path,text,image]) => <article className="feature-card reveal" key={path}><img src={image} alt="" /><h3>{title}</h3><p>{text}</p><Link className="btn btn-blue-outline" to={path}>Read Topic</Link></article>)}
      </div></div></section>
    </>
  )
}

export function WellnessTopicPage({ topic }) {
  const topics = {
    hydration: {
      title: 'Water & Hydration', subtitle: 'General drinking-water awareness.',
      intro: 'Adequate hydration supports normal bodily functions. Individual needs vary with age, activity, climate, health and other circumstances.',
      sections: [['Why hydration matters','Water contributes to normal temperature regulation, circulation and many everyday physiological processes. A simple, consistent approach to drinking fluids is often more useful than focusing on a single beverage.'],['General drinking-water awareness','Choose water that is safe and suitable for local conditions. Follow public-health guidance, maintain clean containers and seek professional advice when specific health or dietary needs apply.'],['A practical approach','Drink regularly when thirsty, increase fluid intake when circumstances require it, and consider all fluid sources in your daily diet.']],
      references: ['World Health Organization, Drinking-water guidance', 'U.S. National Academies of Sciences, Engineering, and Medicine, Dietary Reference Intakes'],
    },
    ph: {
      title: 'Understanding pH', subtitle: 'A clear introduction to the pH scale.',
      intro: 'The pH scale indicates whether an aqueous solution is acidic, neutral or alkaline. This is a general scientific concept, not a guarantee of health benefit.',
      sections: [['The scale','A pH of 7 is commonly considered neutral. Values below 7 are acidic and values above 7 are alkaline. The scale is logarithmic: each whole-number change represents a tenfold difference in hydrogen-ion concentration.'],['Acidic, neutral and alkaline','Acidic solutions include many fruit juices and vinegar. Pure water at standard conditions is near neutral. Some household solutions and natural waters can be alkaline.'],['What pH does not mean','A beverage’s pH does not by itself establish that it is healthier, medically beneficial or suitable for everyone. Drinking-water quality and individual health needs should be evaluated separately.']],
      references: ['U.S. Environmental Protection Agency, pH overview', 'U.S. Geological Survey, pH of water'],
    },
    lifestyle: {
      title: 'Healthy Lifestyle', subtitle: 'Simple, evidence-informed habits for everyday wellbeing.',
      intro: 'A balanced lifestyle is built from sustainable routines rather than dramatic or universal rules.',
      sections: [['Sleep','Maintain a regular sleep schedule where possible and create a calm environment. Persistent sleep concerns should be discussed with a qualified healthcare professional.'],['Physical activity','Choose movement that is safe and appropriate for your age and ability. World health guidance recommends regular aerobic activity and movement throughout the week.'],['Everyday wellbeing','Balance work and rest, stay socially connected, eat a varied diet and seek support when stress or mental wellbeing becomes difficult.']],
      references: ['World Health Organization, Healthy diet and physical activity guidance', 'National Sleep Foundation, healthy sleep habits'],
    },
  }
  const content = topics[topic]
  return (
    <>
      <PageHero title={content.title} subtitle={content.subtitle} />
      <article className="section"><div className="container legal">
        <p className="lead">{content.intro}</p>
        {content.sections.map(([heading,text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
        <h2>Reliable references</h2><ul>{content.references.map(reference => <li key={reference}>{reference}</li>)}</ul>
        <p className="notice">This article provides general educational information and does not replace advice from a qualified professional.</p>
        <Link className="btn btn-primary" to="/wellness.html">Back to Wellness Academy</Link>
      </div></article>
    </>
  )
}

export function EducationalArticlesPage() {
  const articles = [
    ['balanced-lifestyle.html','Building a Balanced Lifestyle','A practical framework for sustainable routines.'],
    ['hydration-basics.html','Everyday Hydration Basics','What to know about normal drinking-water habits.'],
    ['sleep-and-wellbeing.html','Sleep and Everyday Wellbeing','The role of recovery in a balanced routine.'],
  ]
  return (
    <>
      <PageHero title="Educational Articles" subtitle="Reviewed general-interest learning resources." />
      <section className="section"><div className="container"><div className="article-grid">{articles.map(([file,title,description]) => <article className="article-card reveal" key={file}><img src="/images/news-img.png" alt="" /><div className="article-content"><span className="product-category">Educational article</span><h3>{title}</h3><p>{description}</p><Link className="btn btn-blue-outline" to="/wellness.html">Read in Academy</Link></div></article>)}</div></div></section>
    </>
  )
}

export function EducationalEventsPage() {
  return (
    <>
      <PageHero title="Educational Events" subtitle="Verified community learning activities." />
      <section className="section"><div className="container grid-2"><div className="copy"><span className="eyebrow">Community learning</span><h2>Events designed around education.</h2><p>Events will be published only after dates, organizers and permissions are verified. Photographs will be used only when appropriately authorized.</p></div><div className="feature-card"><h3>Current schedule</h3><p>No verified event schedule is available in this private review. Contact details and event details require confirmation before publication.</p><Link className="btn btn-blue-outline" to="/contact.html">View Contact Information</Link></div></div></section>
    </>
  )
}

export function TrainingPage() {
  return (
    <>
      <PageHero title="Distributor Training" subtitle="A neutral educational introduction." />
      <section className="section"><div className="container"><div className="feature-card"><h3>Restricted materials</h3><p>Distributor-specific training materials should remain private and restricted to authorized participants. They must not be published here unless Enagic India has provided written approval.</p><p>No compensation plan, recruitment presentation or promotional training material is included in this review version.</p></div></div></section>
    </>
  )
}

export function PresentationResourcesPage() {
  return (
    <>
      <PageHero title="Presentation Resources" subtitle="Approved content for authorized educational events." />
      <section className="section"><div className="container"><div className="feature-card"><h3>Presentation library</h3><p>No public presentations are available because approval and file review are outstanding. Approved PDFs or presentations may be added to a controlled library after authorization.</p></div></div></section>
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="Verified contact information." />
      <section className="section"><div className="container grid-2"><div><span className="eyebrow">Meghpushpam</span><h2>Get in touch</h2><p>For educational questions or event information, use the verified contact details below. The website does not provide product enquiries, demo booking or recruitment forms.</p></div><div className="feature-card">
        <dl className="contact-details"><dt>Website owner</dt><dd><span className="notice">Verification required</span></dd><dt>Professional email</dt><dd><span className="notice">Verification required</span></dd><dt>Contact number</dt><dd><span className="notice">Verification required</span></dd><dt>Location</dt><dd><span className="notice">Verification required / optional</span></dd></dl>
      </div></div></section>
    </>
  )
}

export function LegalPage({ type }) {
  const pages = {
    overview: ['Legal & Compliance','Legal notices and private review requirements.',[['Compliance status','This website is a proposed private review version and is not represented as officially approved or authorized until written confirmation is received.'],['Outstanding approval','Written authorization is required for the website and any distributor or company-related educational materials.']]],
    distributor: ['Independent Distributor Disclaimer','Status of Meghpushpam and its independent operator.',[['Website status','Meghpushpam is an independently managed educational initiative operated by an Independent Enagic Distributor. It is not an official corporate website of Enagic India Kangen Water Private Limited.'],['Permissions','Any company-related materials or references remain subject to applicable permissions and company policies.'],['Verification','Independent distributor identification and company reference require written approval.']]],
    medical: ['Medical Disclaimer','General wellness information only.',[['No medical advice','Information on this website is not intended to diagnose, treat, cure or prevent any disease or medical condition and should not replace professional medical advice.'],['Individual circumstances','Consult a qualified healthcare professional for personal health, dietary or medical questions.']]],
    privacy: ['Privacy Policy','How visitor information should be handled.',[['Current collection','This private review does not include a public collection form or newsletter subscription.'],['Future changes','Any future contact form or analytics implementation requires privacy review, consent controls and an accurate retention and usage notice.'],['Operator details','Data-controller identity and contact details require owner verification before publication.']]],
    terms: ['Terms & Conditions','Terms for responsible use of this educational website.',[['Educational purpose','The website is intended solely for general education, hydration awareness, wellness education and authorized educational presentations.'],['No commercial service','It does not offer product sales, ordering, payment, demo booking, recruitment or distributor registration.'],['Accuracy','Reasonable care is taken, but content should not replace professional advice.']]],
    trademark: ['Trademark & Copyright Notice','Ownership and permitted use.',[['Content','Website text and original visual design should not be copied or reused without permission.'],['Third-party marks','Enagic names, logos and trademarks belong to their respective owners. No implied endorsement or affiliation is stated.'],['Permission','Copyright and trademark permissions require verification before company-related materials are used.']]],
  }
  const [title,subtitle,sections] = pages[type]
  return (
    <>
      <PageHero title={title} subtitle={subtitle} />
      <section className="section"><div className="container legal">{sections.map(([heading,text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}</div></section>
    </>
  )
}

export function NotAllowedPage() {
  return (
    <>
      <PageHero title="Content Not Available" subtitle="This page has been removed from the public educational website." />
      <section className="section"><div className="container"><div className="feature-card"><h2>Removed commercial or product content</h2><p>This route is not part of the approved educational website scope.</p><Link className="btn btn-primary" to="/index.html">Return to Home</Link></div></div></section>
    </>
  )
}
