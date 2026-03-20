export async function POST(request) {
  try {
    const body = await request.json()
    const {
      firstName, lastName, company, email, phone,
      productName, productItem, productVendor, category,
      quantity, timeline, logoColors, notes,
      placement, logoFileName, mockupDataURL
    } = body

    // Build email content
    const subject = `Quote Request: ${productName} — ${firstName} ${lastName}`

    const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><style>
  body { font-family: 'DM Sans', Arial, sans-serif; color: #1e2530; background: #f5f3ef; margin: 0; padding: 20px; }
  .card { background: white; border-radius: 8px; padding: 32px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
  .header { background: #1e2530; color: white; padding: 20px 24px; border-radius: 6px; margin-bottom: 24px; }
  .header h1 { font-size: 20px; margin: 0 0 4px; }
  .header p { font-size: 13px; color: rgba(255,255,255,0.55); margin: 0; }
  .section-title { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #6b7280; margin: 20px 0 10px; border-bottom: 1px solid #e5e2db; padding-bottom: 6px; }
  .row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; border-bottom: 1px solid #f5f3ef; }
  .row .label { color: #6b7280; }
  .row .value { font-weight: 600; color: #1e2530; }
  .accent { color: #d97c2b; }
  .notes-box { background: #f5f3ef; border-radius: 5px; padding: 14px; font-size: 14px; line-height: 1.6; color: #444; margin-top: 8px; }
  .mockup-section { margin-top: 20px; }
  .mockup-section img { width: 100%; border-radius: 6px; border: 1px solid #e5e2db; }
  .footer { margin-top: 24px; padding-top: 16px; border-top: 1px solid #e5e2db; font-size: 12px; color: #aaa; text-align: center; }
</style></head>
<body>
<div class="card">
  <div class="header">
    <h1>📋 New Quote Request</h1>
    <p>Submitted via Paperworld Product Configurator</p>
  </div>

  <div class="section-title">Contact Information</div>
  <div class="row"><span class="label">Name</span><span class="value">${firstName} ${lastName}</span></div>
  <div class="row"><span class="label">Company</span><span class="value">${company || '—'}</span></div>
  <div class="row"><span class="label">Email</span><span class="value accent">${email}</span></div>
  <div class="row"><span class="label">Phone</span><span class="value">${phone || '—'}</span></div>

  <div class="section-title">Product Details</div>
  <div class="row"><span class="label">Product</span><span class="value">${productName}</span></div>
  <div class="row"><span class="label">Category</span><span class="value">${category}</span></div>
  <div class="row"><span class="label">Item Number</span><span class="value accent">${productItem}</span></div>
  <div class="row"><span class="label">Vendor</span><span class="value">${productVendor}</span></div>

  <div class="section-title">Order Details</div>
  <div class="row"><span class="label">Quantity</span><span class="value">${quantity}</span></div>
  <div class="row"><span class="label">Timeline</span><span class="value">${timeline || '—'}</span></div>
  <div class="row"><span class="label">Logo Colors</span><span class="value">${logoColors || '—'}</span></div>
  <div class="row"><span class="label">Logo Placement</span><span class="value">${placement}</span></div>
  <div class="row"><span class="label">Logo File</span><span class="value">${logoFileName || '—'}</span></div>

  ${notes ? `
  <div class="section-title">Notes</div>
  <div class="notes-box">${notes}</div>
  ` : ''}

  ${mockupDataURL ? `
  <div class="mockup-section">
    <div class="section-title">Generated Mockup</div>
    <img src="${mockupDataURL}" alt="Product Mockup">
  </div>
  ` : ''}

  <div class="footer">
    Sent from Paperworld Product Configurator · paperworldpro.com
  </div>
</div>
</body>
</html>`

    // Use Resend, Nodemailer, or any email provider
    // For now we'll use a simple fetch to a transactional email API
    // Configure SMTP_HOST, SMTP_USER, SMTP_PASS in Vercel env vars
    // OR use Resend (recommended — free tier available)

    const resendKey = process.env.RESEND_API_KEY

    if (resendKey) {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Paperworld Configurator <configurator@paperworldpro.com>',
          to: ['Ron@paperworldpro.com'],
          reply_to: email,
          subject,
          html: htmlBody,
        })
      })

      if (!resendKey || !emailRes.ok) {
        // Log it but don't fail — fallback to mailto on frontend
        console.warn('Email send failed, client will use mailto fallback')
      }
    }

    return Response.json({
      success: true,
      message: 'Quote request received',
      referenceId: `PW-${Date.now().toString(36).toUpperCase()}`,
    })

  } catch (error) {
    console.error('Quote route error:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}
