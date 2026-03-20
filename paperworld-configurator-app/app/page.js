'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import { PRODUCTS, CATEGORIES, ALL_PRODUCTS } from '../lib/products'
import styles from './page.module.css'

const CAT_NAMES = {
  drinkware: 'Tumblers & Drinkware',
  bags: 'Bags & Totes',
  hats: 'Hats & Headwear',
  apparel: 'T-Shirts & Apparel',
}

const PLACEMENTS = [
  { id: 'center',      label: 'Center',      icon: '⬛' },
  { id: 'left-chest',  label: 'Left Chest',  icon: '↖️' },
  { id: 'right-chest', label: 'Right Chest', icon: '↗️' },
  { id: 'full-front',  label: 'Full Front',  icon: '🔲' },
]

export default function Configurator() {
  const [step, setStep] = useState(1)
  const [category, setCategory] = useState(null)
  const [product, setProduct] = useState(null)
  const [filterCat, setFilterCat] = useState('drinkware')
  const [logoFile, setLogoFile] = useState(null)
  const [logoDataURL, setLogoDataURL] = useState(null)
  const [placement, setPlacement] = useState('center')
  const [logoSize, setLogoSize] = useState(50)
  const [logoOpacity, setLogoOpacity] = useState(100)
  const [mockupURL, setMockupURL] = useState(null)
  const [mockupLoading, setMockupLoading] = useState(false)
  const [mockupGenerated, setMockupGenerated] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [referenceId, setReferenceId] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', company: '',
    email: '', phone: '', quantity: '',
    timeline: '', logoColors: '', notes: ''
  })

  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  // When product changes, reset mockup
  useEffect(() => {
    if (product) {
      setMockupURL(null)
      setMockupGenerated(false)
    }
  }, [product])

  // Auto-generate when logo uploaded
  useEffect(() => {
    if (logoDataURL && product) {
      generateMockup()
    }
  }, [logoDataURL, placement, logoSize, logoOpacity])

  const handleLogoUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    setLogoFile(file)
    const reader = new FileReader()
    reader.onload = (e) => setLogoDataURL(e.target.result)
    reader.readAsDataURL(file)
  }

  const generateMockup = useCallback(async () => {
    if (!logoDataURL || !product) return
    setMockupLoading(true)

    try {
      // Try server-side API first (keeps key secure)
      const res = await fetch('/api/mockup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          logoDataURL,
          templateId: product.mockupTemplateId,
          placement,
          size: logoSize,
          opacity: logoOpacity,
        })
      })

      const data = await res.json()

      if (data.success && data.mockupUrl) {
        setMockupURL(data.mockupUrl)
        setMockupGenerated(true)
      } else {
        // Fallback to canvas-based 2D mockup
        await generateCanvasMockup()
      }
    } catch {
      await generateCanvasMockup()
    } finally {
      setMockupLoading(false)
    }
  }, [logoDataURL, product, placement, logoSize, logoOpacity])

  const generateCanvasMockup = () => {
    return new Promise((resolve) => {
      const canvas = canvasRef.current
      if (!canvas) { resolve(); return }

      const ctx = canvas.getContext('2d')
      const SIZE = 600
      canvas.width = SIZE
      canvas.height = SIZE

      // Product background
      const colors = {
        drinkware: ['#2c3e50', '#34495e'],
        bags:      ['#6b5744', '#8b7355'],
        hats:      ['#1a2530', '#243040'],
        apparel:   ['#2c3444', '#364055'],
      }
      const [c1, c2] = colors[category] || ['#2c3444', '#364055']
      const grad = ctx.createLinearGradient(0, 0, SIZE, SIZE)
      grad.addColorStop(0, c1)
      grad.addColorStop(1, c2)
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, SIZE, SIZE)

      // Subtle grid texture
      ctx.strokeStyle = 'rgba(255,255,255,0.03)'
      ctx.lineWidth = 1
      for (let i = 0; i < SIZE; i += 24) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, SIZE); ctx.stroke()
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(SIZE, i); ctx.stroke()
      }

      // Product emoji watermark
      ctx.font = `${SIZE * 0.42}px serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.globalAlpha = 0.18
      ctx.fillStyle = 'white'
      ctx.fillText(product.emoji, SIZE / 2, SIZE / 2)
      ctx.globalAlpha = 1

      // Product label bar
      ctx.fillStyle = 'rgba(0,0,0,0.3)'
      ctx.fillRect(0, SIZE - 64, SIZE, 64)
      ctx.fillStyle = 'rgba(255,255,255,0.8)'
      ctx.font = 'bold 14px DM Sans, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(product.name, SIZE / 2, SIZE - 38)
      ctx.fillStyle = 'rgba(255,255,255,0.4)'
      ctx.font = '11px DM Sans, sans-serif'
      ctx.fillText(`Item #${product.item}  ·  ${product.vendor}`, SIZE / 2, SIZE - 18)

      // Logo overlay
      const logo = new Image()
      logo.onload = () => {
        const logoW = (SIZE * logoSize) / 100
        const logoH = (logo.height / logo.width) * logoW
        const positions = {
          'center':     [SIZE / 2 - logoW / 2, SIZE / 2 - logoH / 2 - 24],
          'left-chest': [SIZE * 0.12, SIZE * 0.18],
          'right-chest':[SIZE - SIZE * 0.12 - logoW, SIZE * 0.18],
          'full-front': [SIZE / 2 - logoW / 2, SIZE / 2 - logoH / 2 - 24],
        }
        const [x, y] = positions[placement] || [SIZE / 2 - logoW / 2, SIZE / 2 - logoH / 2]

        // Subtle print area
        ctx.fillStyle = 'rgba(255,255,255,0.06)'
        const pad = 16
        ctx.beginPath()
        if (ctx.roundRect) {
          ctx.roundRect(x - pad, y - pad / 2, logoW + pad * 2, logoH + pad, 6)
        } else {
          ctx.rect(x - pad, y - pad / 2, logoW + pad * 2, logoH + pad)
        }
        ctx.fill()

        ctx.globalAlpha = logoOpacity / 100
        ctx.drawImage(logo, x, y, logoW, logoH)
        ctx.globalAlpha = 1

        const dataURL = canvas.toDataURL('image/png')
        setMockupURL(dataURL)
        setMockupGenerated(true)
        resolve()
      }
      logo.src = logoDataURL
    })
  }

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    const { firstName, lastName, email, quantity } = formData
    if (!firstName || !lastName || !email || !quantity) {
      alert('Please fill out all required fields (marked with *).')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productName: product?.name,
          productItem: product?.item,
          productVendor: product?.vendor,
          category: CAT_NAMES[category],
          placement,
          logoFileName: logoFile?.name,
          mockupDataURL: mockupURL,
        })
      })

      const data = await res.json()
      setReferenceId(data.referenceId || `PW-${Date.now().toString(36).toUpperCase()}`)
      setSubmitted(true)
    } catch {
      // Mailto fallback
      const subject = encodeURIComponent(`Quote Request: ${product?.name} — ${firstName} ${lastName}`)
      const body = encodeURIComponent(`Name: ${firstName} ${lastName}\nEmail: ${email}\nProduct: ${product?.name}\nItem #: ${product?.item}\nVendor: ${product?.vendor}\nQuantity: ${quantity}\nNotes: ${formData.notes}`)
      window.location.href = `mailto:Ron@paperworldpro.com?subject=${subject}&body=${body}`
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  const restart = () => {
    setStep(1); setCategory(null); setProduct(null)
    setLogoFile(null); setLogoDataURL(null); setMockupURL(null)
    setMockupGenerated(false); setSubmitted(false)
    setFormData({ firstName: '', lastName: '', company: '', email: '', phone: '', quantity: '', timeline: '', logoColors: '', notes: '' })
  }

  const goTo = (n) => { setStep(n); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div className={styles.wrap}>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerBrand}>
          <div className={styles.logoMark}>PW</div>
          <div>
            <span className={styles.brandName}>Paperworld Inc.</span>
            <small className={styles.brandSub}>Product Configurator &amp; Quote Tool</small>
          </div>
        </div>
        <div className={styles.headerContact}>
          Need help? <a href="tel:5305495244">(530) 549-5244</a>
          <span> · </span>
          <a href="mailto:Ron@paperworldpro.com">Ron@paperworldpro.com</a>
        </div>
      </header>

      {/* Progress */}
      {!submitted && (
        <div className={styles.progressBar}>
          {[1,2,3,4].map((n, i) => (
            <div key={n} className={styles.progressRow}>
              {i > 0 && <div className={`${styles.divider} ${step > n - 1 ? styles.dividerDone : ''}`} />}
              <div className={`${styles.stepItem} ${step === n ? styles.active : ''} ${step > n ? styles.done : ''}`}>
                <div className={styles.stepNum}>
                  {step > n ? '✓' : n}
                </div>
                <span className={styles.stepLabel}>
                  {['Choose Category', 'Select Product', 'Upload Logo & Preview', 'Request Quote'][i]}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <main className={styles.main}>

        {/* ── STEP 1: CATEGORY ── */}
        {step === 1 && (
          <div className={styles.panel}>
            <h1 className={styles.panelTitle}>What type of product are you looking for?</h1>
            <p className={styles.panelSub}>Choose a category to browse our catalog. All products can be customized with your logo.</p>
            <div className={styles.categoryGrid}>
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <div
                  key={key}
                  className={`${styles.categoryCard} ${category === key ? styles.selected : ''}`}
                  onClick={() => { setCategory(key); setFilterCat(key) }}
                >
                  {category === key && <div className={styles.checkBadge}>✓</div>}
                  <span className={styles.catIcon}>{cat.icon}</span>
                  <div className={styles.catName}>{cat.label}</div>
                  <div className={styles.catCount}>{cat.count} products</div>
                </div>
              ))}
            </div>
            <div className={styles.panelNav}>
              <span />
              <button className={styles.btnNext} disabled={!category} onClick={() => goTo(2)}>
                Browse Products →
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 2: PRODUCTS ── */}
        {step === 2 && (
          <div className={styles.panel}>
            <h1 className={styles.panelTitle}>Select a product</h1>
            <p className={styles.panelSub}>Click any product to select it. You'll upload your logo in the next step.</p>
            <div className={styles.productLayout}>
              <div className={styles.sidebar}>
                <div className={styles.sidebarTitle}>Categories</div>
                {Object.entries(CATEGORIES).map(([key, cat]) => (
                  <div
                    key={key}
                    className={`${styles.sidebarCat} ${filterCat === key ? styles.active : ''}`}
                    onClick={() => setFilterCat(key)}
                  >
                    <span>{cat.icon}</span> {cat.label}
                  </div>
                ))}
              </div>
              <div className={styles.productGrid}>
                {(PRODUCTS[filterCat] || []).map(p => (
                  <div
                    key={p.id}
                    className={`${styles.productCard} ${product?.id === p.id ? styles.selected : ''}`}
                    onClick={() => { setProduct(p); setCategory(filterCat) }}
                  >
                    <div className={styles.productImgWrap}>
                      <div className={styles.productEmoji}>{p.emoji}</div>
                      {p.badge && <div className={styles.productBadge}>{p.badge}</div>}
                      {product?.id === p.id && <div className={styles.selectedBadge}>✓</div>}
                    </div>
                    <div className={styles.productInfo}>
                      <div className={styles.productName}>{p.name}</div>
                      <div className={styles.productVendor}>{p.vendor}</div>
                      <span className={styles.itemNum}>#{p.item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.panelNav}>
              <button className={styles.btnBack} onClick={() => goTo(1)}>← Back</button>
              <button className={styles.btnNext} disabled={!product} onClick={() => goTo(3)}>
                Upload My Logo →
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3: LOGO + MOCKUP ── */}
        {step === 3 && (
          <div className={styles.panel}>
            <h1 className={styles.panelTitle}>Upload your logo &amp; preview the mockup</h1>
            <p className={styles.panelSub}>Upload your logo and we'll show you how it looks on your product. Adjust placement and size to your liking.</p>
            <div className={styles.mockupLayout}>

              {/* Preview */}
              <div className={styles.previewPanel}>
                <div className={styles.previewHeader}>
                  <h3 className={styles.previewTitle}>Live Preview</h3>
                  <div className={styles.statusRow}>
                    <div className={`${styles.statusDot} ${mockupGenerated ? styles.ready : mockupLoading ? styles.loading : ''}`} />
                    <span className={styles.statusText}>
                      {mockupLoading ? 'Generating…' : mockupGenerated ? 'Mockup ready ✓' : 'Waiting for logo'}
                    </span>
                  </div>
                </div>
                <div className={styles.canvasArea}>
                  {!mockupURL && !mockupLoading && (
                    <div className={styles.canvasPlaceholder}>
                      <span>🖼️</span>
                      <p>Upload your logo to see a live preview on your product</p>
                    </div>
                  )}
                  {mockupLoading && (
                    <div className={styles.loadingOverlay}>
                      <div className={styles.spinner} />
                      <p>Generating mockup…</p>
                    </div>
                  )}
                  {mockupURL && !mockupLoading && (
                    <img src={mockupURL} alt="Product mockup" className={styles.mockupImg} />
                  )}
                  <canvas ref={canvasRef} style={{ display: 'none' }} />
                </div>
                <div className={styles.previewFooter}>
                  <div>
                    <div className={styles.previewProductName}>{product?.name}</div>
                    <div className={styles.previewItemNum}>Item #{product?.item}</div>
                  </div>
                  <div className={styles.previewVendor}>{product?.vendor}</div>
                </div>
              </div>

              {/* Controls */}
              <div className={styles.controls}>

                {/* Upload */}
                <div className={styles.controlPanel}>
                  <div className={styles.controlHeader}>
                    <div className={styles.controlBadge}>A</div>
                    Upload Your Logo
                  </div>
                  <div className={styles.controlBody}>
                    <div
                      className={`${styles.dropZone} ${isDragging ? styles.dragOver : ''}`}
                      onDragOver={e => { e.preventDefault(); setIsDragging(true) }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={e => { e.preventDefault(); setIsDragging(false); handleLogoUpload(e.dataTransfer.files[0]) }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".png,.jpg,.jpeg,.svg,.webp"
                        style={{ display: 'none' }}
                        onChange={e => handleLogoUpload(e.target.files[0])}
                      />
                      <span className={styles.uploadIcon}>📁</span>
                      <div className={styles.uploadLabel}>Drop your logo here or click to browse</div>
                      <div className={styles.uploadSub}>PNG, JPG, SVG · Transparent background works best</div>
                    </div>
                    {logoFile && (
                      <div className={styles.logoPreview}>
                        <img src={logoDataURL} alt="Logo preview" className={styles.logoThumb} />
                        <div className={styles.logoInfo}>
                          <div className={styles.logoFname}>{logoFile.name}</div>
                          <div className={styles.logoFsize}>{(logoFile.size / 1024).toFixed(1)} KB</div>
                        </div>
                        <button onClick={() => { setLogoFile(null); setLogoDataURL(null); setMockupURL(null); setMockupGenerated(false) }} className={styles.logoRemove}>✕</button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Placement */}
                <div className={styles.controlPanel}>
                  <div className={styles.controlHeader}>
                    <div className={styles.controlBadge}>B</div>
                    Logo Placement &amp; Size
                  </div>
                  <div className={styles.controlBody}>
                    <div className={styles.placementGrid}>
                      {PLACEMENTS.map(p => (
                        <div
                          key={p.id}
                          className={`${styles.placementOpt} ${placement === p.id ? styles.selected : ''}`}
                          onClick={() => setPlacement(p.id)}
                        >
                          <span>{p.icon}</span>
                          {p.label}
                        </div>
                      ))}
                    </div>
                    <div className={styles.sliderWrap}>
                      <label className={styles.sliderLabel}>
                        <span>Logo Size</span><span>{logoSize}%</span>
                      </label>
                      <input type="range" min="15" max="85" value={logoSize}
                        onChange={e => setLogoSize(+e.target.value)} className={styles.slider} />
                    </div>
                    <div className={styles.sliderWrap}>
                      <label className={styles.sliderLabel}>
                        <span>Opacity</span><span>{logoOpacity}%</span>
                      </label>
                      <input type="range" min="30" max="100" value={logoOpacity}
                        onChange={e => setLogoOpacity(+e.target.value)} className={styles.slider} />
                    </div>
                    <button
                      className={styles.btnGenerate}
                      disabled={!logoDataURL || mockupLoading}
                      onClick={generateMockup}
                    >
                      {mockupLoading ? '⏳ Generating…' : '✨ Regenerate Mockup'}
                    </button>
                  </div>
                </div>

              </div>
            </div>
            <div className={styles.panelNav}>
              <button className={styles.btnBack} onClick={() => goTo(2)}>← Back</button>
              <button className={styles.btnNext} onClick={() => goTo(4)}>Continue to Quote →</button>
            </div>
          </div>
        )}

        {/* ── STEP 4: QUOTE FORM ── */}
        {step === 4 && !submitted && (
          <div className={styles.panel}>
            <h1 className={styles.panelTitle}>Request your quote</h1>
            <p className={styles.panelSub}>Fill out the form below and Ron will follow up with accurate pricing, typically within one business day.</p>
            <div className={styles.quoteLayout}>

              <div className={styles.formPanel}>
                <div className={styles.formHeader}>
                  <h2>Quote Request Form</h2>
                  <p>Fields marked with * are required. We never share your information.</p>
                </div>
                <div className={styles.formBody}>
                  <div className={styles.sectionTitle}>Your Information</div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>First Name <span className={styles.req}>*</span></label>
                      <input value={formData.firstName} onChange={e => handleFormChange('firstName', e.target.value)} placeholder="Jane" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Last Name <span className={styles.req}>*</span></label>
                      <input value={formData.lastName} onChange={e => handleFormChange('lastName', e.target.value)} placeholder="Smith" />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Company / Organization</label>
                    <input value={formData.company} onChange={e => handleFormChange('company', e.target.value)} placeholder="Acme Corp" />
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Email Address <span className={styles.req}>*</span></label>
                      <input type="email" value={formData.email} onChange={e => handleFormChange('email', e.target.value)} placeholder="jane@acme.com" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Phone Number</label>
                      <input type="tel" value={formData.phone} onChange={e => handleFormChange('phone', e.target.value)} placeholder="(530) 555-0100" />
                    </div>
                  </div>
                  <div className={styles.formDivider} />
                  <div className={styles.sectionTitle}>Order Details</div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Estimated Quantity <span className={styles.req}>*</span></label>
                      <select value={formData.quantity} onChange={e => handleFormChange('quantity', e.target.value)}>
                        <option value="">Select range</option>
                        {['Under 25','25–50','51–100','101–250','251–500','500+'].map(q => <option key={q}>{q}</option>)}
                      </select>
                    </div>
                    <div className={styles.formGroup}>
                      <label>When do you need it?</label>
                      <select value={formData.timeline} onChange={e => handleFormChange('timeline', e.target.value)}>
                        <option value="">Select timeline</option>
                        {['ASAP / Rush','Within 2 weeks','Within 1 month','1–3 months','Just exploring'].map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Number of Logo Colors</label>
                    <select value={formData.logoColors} onChange={e => handleFormChange('logoColors', e.target.value)}>
                      <option value="">Select colors</option>
                      {['1 color','2 colors','3 colors','4+ colors / Full color','Not sure'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Additional Notes</label>
                    <textarea
                      value={formData.notes}
                      onChange={e => handleFormChange('notes', e.target.value)}
                      placeholder="Special requirements, color preferences, deadlines, or questions for Ron…"
                      rows={4}
                    />
                  </div>
                  <button className={styles.btnSubmit} onClick={handleSubmit} disabled={submitting}>
                    {submitting ? '⏳ Sending…' : '📧 Send Quote Request to Paperworld'}
                  </button>
                  <p className={styles.submitHint}>Your logo and mockup preview are included automatically. Ron typically responds within one business day.</p>
                </div>
              </div>

              {/* Summary */}
              <div className={styles.summary}>
                <div className={styles.summaryHeader}>Your Selection</div>
                <div className={styles.summaryBody}>
                  {mockupURL
                    ? <img src={mockupURL} alt="Mockup" className={styles.summaryMockup} />
                    : <div className={styles.summaryEmoji}>{product?.emoji}</div>
                  }
                  {[
                    ['Product', product?.name],
                    ['Category', CAT_NAMES[category]],
                    ['Item #', `#${product?.item}`],
                    ['Vendor', product?.vendor],
                    ['Logo File', logoFile?.name || 'Not uploaded'],
                    ['Placement', placement.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())],
                  ].map(([label, value]) => (
                    <div key={label} className={styles.summaryRow}>
                      <span className={styles.summaryLabel}>{label}</span>
                      <span className={styles.summaryValue}>{value || '—'}</span>
                    </div>
                  ))}
                  <div className={styles.summaryNote}>
                    💡 <strong>No pricing yet</strong> — Ron will check current vendor pricing and send you an accurate quote based on quantity, decoration method, and lead time.
                  </div>
                </div>
              </div>

            </div>
            <div className={styles.panelNav}>
              <button className={styles.btnBack} onClick={() => goTo(3)}>← Back</button>
              <span />
            </div>
          </div>
        )}

        {/* ── SUCCESS ── */}
        {submitted && (
          <div className={styles.successWrap}>
            <div className={styles.successPanel}>
              <span className={styles.successIcon}>✅</span>
              <h2>Quote Request Sent!</h2>
              <p>Your request has been sent to Ron at Paperworld. He'll review your logo, mockup, and product selection and follow up with accurate pricing.</p>
              {referenceId && (
                <div className={styles.refId}>Reference: <strong>{referenceId}</strong></div>
              )}
              <div className={styles.successDetails}>
                <div className={styles.successRow}><span>Product</span><span>{product?.name}</span></div>
                <div className={styles.successRow}><span>Item #</span><span>{product?.item}</span></div>
                <div className={styles.successRow}><span>Vendor</span><span>{product?.vendor}</span></div>
                <div className={styles.successRow}><span>Submitted by</span><span>{formData.firstName} {formData.lastName}</span></div>
                <div className={styles.successRow}><span>Reply to</span><span>{formData.email}</span></div>
              </div>
              <p className={styles.successContact}>
                Questions? Call <a href="tel:5305495244">(530) 549-5244</a>
              </p>
              <button className={styles.btnRestart} onClick={restart}>Start a New Request</button>
            </div>
          </div>
        )}

      </main>
    </div>
  )
}
