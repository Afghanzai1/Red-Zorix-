import { useState } from 'react'
import {
  ArrowRight, Menu, X, Send, List, ShieldCheck, Handshake,
  ClipboardCheck, Scale, Mail, MapPin, Fuel, Globe2, MessageCircle
} from 'lucide-react'

const services = [
  { icon: Fuel, title: 'Oil Trading & Product Coordination', text: 'Commercial coordination for petroleum product opportunities.' },
  { icon: Handshake, title: 'Buyer & Supplier Connections', text: 'Structured communication between relevant market participants.' },
  { icon: ClipboardCheck, title: 'Verification & Due Diligence', text: 'Review of submitted information, roles and supporting evidence.' },
  { icon: Scale, title: 'Commercial Risk Management', text: 'Risk awareness and transaction-process assessment.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState('BUYER')

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Red Zorix home">
          <span className="brand-mark">RZ</span>
          <span className="brand-name">RED ZORIX<span>OIL TRADING LLC</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#opportunities" onClick={closeMenu}>Opportunities</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span /> ENERGY · TRADE · PARTNERSHIP</div>
            <h1>OIL FOR <em>MONEY.</em></h1>
            <h2>Connecting Oil Buyers, Suppliers &amp; Brokers</h2>
            <p>RED ZORIX OIL TRADING LLC is a Dubai-based oil trading company focused on connecting commercial opportunities in the international petroleum market.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#submit">Submit an Offer <ArrowRight size={17} /></a>
              <a className="button button-outline" href="#published">Published Offers</a>
            </div>
            <div className="hero-note"><ShieldCheck size={16} /> Commercial clarity. Verification. Risk awareness.</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-core"><Globe2 size={76} strokeWidth={1} /><span>GLOBAL<br/>ENERGY TRADE</span></div>
            <div className="art-label label-top">DUBAI · UAE</div>
            <div className="art-label label-bottom">INTERNATIONAL CONNECTIONS</div>
          </div>
        </section>

        <section className="intro section" id="about">
          <div className="section-kicker">WHO WE ARE</div>
          <div className="intro-grid">
            <h2>Commercial opportunities.<br/><span>Clear process.</span></h2>
            <p>We support buyers, suppliers and brokers through commercial coordination, opportunity assessment, verification and professional transaction management. Our approach is based on transparency, commercial clarity and risk awareness.</p>
          </div>
        </section>

        <section className="opportunities section" id="opportunities">
          <div className="section-heading">
            <div><div className="section-kicker">THE OIL TRADING OPPORTUNITY PLATFORM</div><h2>Make your next move.</h2></div>
            <p>Submit a commercial opportunity or explore published listings through RED ZORIX.</p>
          </div>
          <div className="opportunity-grid">
            <article className="opportunity-card" id="submit">
              <div className="card-top"><span className="card-number">01 / SUBMIT</span><Send size={25}/></div>
              <h3>Submit an Offer</h3>
              <p>Have a buying requirement, product supply offer or brokerage opportunity? Select your category to begin.</p>
              <div className="category-pills">
                {['BUYER', 'SUPPLIER', 'BROKER'].map(item => (
                  <button key={item} className={category === item ? 'pill active' : 'pill'} onClick={() => setCategory(item)}>{item}</button>
                ))}
              </div>
              <div className="selected-category"><strong>{category}</strong><span>{category === 'BUYER' ? 'Submit a purchase requirement.' : category === 'SUPPLIER' ? 'Submit a product supply offer.' : 'Submit a brokerage opportunity.'}</span></div>
              <a className="text-link" href={`mailto:info@redzorix.com?subject=${encodeURIComponent(category + ' submission enquiry')}`}>Start submission <ArrowRight size={17}/></a>
            </article>
            <article className="opportunity-card featured" id="published">
              <div className="card-top"><span className="card-number">02 / EXPLORE</span><List size={25}/></div>
              <h3>Published Offers</h3>
              <p>Explore commercially relevant buyer requirements, supplier offers and broker opportunities.</p>
              <div className="listing-preview">
                <div className="listing-row"><span className="listing-dot" /><span>Buyer Requirements</span><small>VIEW</small></div>
                <div className="listing-row"><span className="listing-dot gold" /><span>Supplier Offers</span><small>VIEW</small></div>
                <div className="listing-row"><span className="listing-dot muted" /><span>Broker Opportunities</span><small>VIEW</small></div>
              </div>
              <a className="text-link" href="mailto:info@redzorix.com?subject=Published%20Offers%20Enquiry">Request listing information <ArrowRight size={17}/></a>
            </article>
          </div>
          <div className="notice"><ShieldCheck size={18}/><p><strong>Important notice:</strong> Submitted and published information is not necessarily verified. Publication does not confirm product availability, authenticity, authority or transaction capability. Confidential submitter identities and contact details must not appear in public listings.</p></div>
        </section>

        <section className="services section" id="services">
          <div className="section-kicker">HOW WE SUPPORT THE MARKET</div>
          <div className="section-heading"><h2>Our commercial services</h2><p>Practical support across the commercial transaction process.</p></div>
          <div className="services-grid">
            {services.map(({ icon: Icon, title, text }, index) => (
              <article className="service-item" key={title}>
                <span className="service-index">0{index + 1}</span>
                <Icon size={25} strokeWidth={1.5}/>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-band" id="contact">
          <div><div className="section-kicker">START A COMMERCIAL CONVERSATION</div><h2>Let’s discuss your opportunity.</h2></div>
          <div className="contact-actions">
            <a className="button button-gold" href="mailto:info@redzorix.com">Email RED ZORIX <ArrowRight size={17}/></a>
            <a className="button button-whatsapp" href="https://wa.me/971585269898" target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">RZ</span><span className="brand-name">RED ZORIX<span>OIL TRADING LLC</span></span></a>
          <div className="footer-line">ENERGY · TRADE · PARTNERSHIP</div>
          <div className="footer-contact">
            <span><MapPin size={15}/> Dubai, United Arab Emirates</span>
            <a href="mailto:info@redzorix.com"><Mail size={15}/> info@redzorix.com</a>
            <a href="https://wa.me/971585269898" target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp: +971 58 526 9898</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} RED ZORIX OIL TRADING LLC. All rights reserved.</span><strong>OIL FOR MONEY</strong></div>
      </footer>
    </div>
  )
}

export default App
