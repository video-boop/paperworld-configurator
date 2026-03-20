'use client'
'use client'
import { useState } from 'react'
import styles from './contact.module.css'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', company: '',
    email: '', phone: '', service: '',
    timeline: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    const { firstName, lastName, email } = formData
    if (!firstName || !lastName || !email) {
      alert('Please fill out your name and email address.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productName: `Service Inquiry: ${formData.service || 'General'}`,
          productItem: 'N/A',
          productVendor: 'N/A',
          category: formData.service || 'General Inquiry',
          quantity: 'TBD',
          notes: formData.message,
        })
      })
      if (res.ok) setSubmitted(true)
      else throw new Error('Failed')
    } catch {
      const subject = encodeURIComponent(`Quote Request — ${firstName} ${lastName}`)
      const body = encodeURIComponent(`Name: ${firstName} ${lastName}\nCompany: ${formData.company}\nEmail: ${email}\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`)
      window.location.href = `mailto:Ron@paperworldpro.com?subject=${subject}&body=${body}`
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.wrap}>

      <div className={styles.topbar}>
        <div className={styles.topbarInner}>
          <span>Serving Redding &amp; Northern California since 1983</span>
          <div className={styles.topbarRight}>
            <a href="mailto:Ron@paperworldpro.com">Ron@paperworldpro.com</a>
            <a href="tel:5305495244">(530) 549-5244</a>
          </div>
        </div>
      </div>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="/" className={styles.logo}>
            <img src="https://paperworldpro.com/wp-content/uploads/2026/01/9805F602-9E89-4141-9D35-6469DD7079C8.webp" alt="Paperworld Inc." />
          </a>
          <nav className={styles.nav}>
            <a href="/">Home</a>
            <a href="/services/">Services</a>
            <a href="/about/">About</a>
            <a href="/contact/" className={styles.active}>Contact</a>
          </nav>
        </div>
      </header>

      <section className={styles.pageHero}>
        <div className={styles.heroInner}>
          <span className={styles.tag}>Get In Touch</span>
          <h1>Let&apos;s Get Started</h1>
          <p>Tell us what you need. We&apos;ll handle the rest.</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>

            {!submitted ? (
              <div className={styles.formPanel}>
                <div className={styles.formHeader}>
                  <h2>Request a Free Quote</h2>
                  <p>Fill out the form and Ron will follow up with accurate pricing — typically within one business day.</p>
                </div>
                <div className={styles.formBody}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>First Name <span className={styles.req}>*</span></label>
                      <input value={formData.firstName} onChange={e => handleChange('firstName', e.target.value)} placeholder="Jane" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Last Name <span className={styles.req}>*</span></label>
                      <input value={formData.lastName} onChange={e => handleChange('lastName', e.target.value)} placeholder="Smith" />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Company / Organization</label>
                    <input value={formData.company} onChange={e => handleChange('company', e.target.value)} placeholder="Acme Corp" />
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Email Address <span className={styles.req}>*</span></label>
                      <input type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} placeholder="jane@acme.com" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Phone Number</label>
                      <input type="tel" value={formData.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="(530) 555-0100" />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Service Needed</label>
                      <select value={formData.service} onChange={e => handleChange('service', e.target.value)}>
                        <option value="">Select a service</option>
                        <option>Business Printing</option>
                        <option>Promotional Products</option>
                        <option>Signs &amp; Banners</option>
                        <option>Checks &amp; Forms</option>
                        <option>Apparel &amp; Screen Printing</option>
                        <option>Decals, Stickers &amp; Labels</option>
                        <option>Political &amp; Election Materials</option>
                        <option>Tax Forms &amp; E-File</option>
                        <option>Design &amp; Brand Support</option>
                        <option>Not sure — I need help figuring it out</option>
                      </select>
                    </div>
                    <div className={styles.formGroup}>
                      <label>When do you need it?</label>
                      <select value={formData.timeline} onChange={e => handleChange('timeline', e.target.value)}>
                        <option value="">Select timeline</option>
                        <option>ASAP / Rush</option>
                        <option>Within 2 weeks</option>
                        <option>Within 1 month</option>
                        <option>1–3 months</option>
                        <option>Just exploring options</option>
                      </select>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Tell us about your project</label>
                    <textarea
                      value={formData.message}
                      onChange={e => handleChange('message', e.target.value)}
                      placeholder="What do you need? Quantity, colors, any existing files or artwork, special requirements..."
                      rows={5}
                    />
                  </div>
                  <button className={styles.btnSubmit} onClick={handleSubmit} disabled={submitting}>
                    {submitting ? '⏳ Sending...' : '📧 Send My Quote Request'}
                  </button>
                  <p className={styles.submitNote}>
                    Or call directly: <a href="tel:5305495244">(530) 549-5244</a> · Mon–Fri 9AM–5PM
                  </p>
                </div>
              </div>
            ) : (
              <div className={styles.successPanel}>
                <span className={styles.successIcon}>✅</span>
                <h2>Message Sent!</h2>
                <p>Thanks for reaching out. Ron will review your request and follow up with accurate pricing, typically within one business day.</p>
                <p>In the meantime, feel free to call directly at <a href="tel:5305495244">(530) 549-5244</a>.</p>
                <button className={styles.btnRestart} onClick={() => setSubmitted(false)}>Send Another Request</button>
              </div>
            )}

            {/* Sidebar */}
            <div className={styles.sidebar}>
              <div className={styles.infoCard}>
                <h3>Contact Information</h3>
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>📞</span>
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:5305495244">(530) 549-5244</a>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>✉️</span>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:Ron@paperworldpro.com">Ron@paperworldpro.com</a>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>📍</span>
                  <div>
                    <strong>Address</strong>
                    <span>P.O. Box 991258<br />Redding, CA 96099</span>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>🕐</span>
                  <div>
                    <strong>Hours</strong>
                    <span>Mon–Fri 9:00AM–5:00PM</span>
                  </div>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3>Not sure what you need?</h3>
                <p>No problem. Just call or send a message describing what you&apos;re trying to accomplish — Ron will figure out the best product and approach for your situation.</p>
                <p style={{marginTop: '12px', fontSize: '13px', color: 'var(--muted)'}}>No files required to get started. We can help with design from scratch.</p>
              </div>

              <div className={styles.configuratorCard}>
                <div className={styles.configuratorIcon}>🎨</div>
                <h3>Want to see your logo on a product first?</h3>
                <p>Try our Product Configurator — browse our catalog, upload your logo, and get a mockup before requesting a quote.</p>
                <a href="/" className={styles.btnConfigurator}>Open Product Configurator →</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 Paperworld Inc. All Rights Reserved. · Redding, CA · Family Owned · Since 1983</span>
          <div className={styles.footerLinks}>
            <a href="/">Home</a>
            <a href="/about/">About</a>
            <a href="/services/">Services</a>
            <a href="/contact/">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  )
}
