export async function POST(request) {
  try {
    const { logoDataURL, templateId, placement, size, opacity } = await request.json()

    const apiKey = process.env.DYNAMIC_MOCKUPS_API_KEY

    if (!apiKey) {
      return Response.json({ error: 'API key not configured', fallback: true }, { status: 200 })
    }

    if (!logoDataURL || !templateId) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Call Dynamic Mockups API
    const response = await fetch('https://app.dynamicmockups.com/api/v1/renders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        template_uuid: templateId,
        smart_objects: [
          {
            uuid: 'design-layer',
            asset: {
              type: 'image',
              url: logoDataURL,
            },
            placement: placement || 'center',
            scale: (size || 50) / 100,
            opacity: (opacity || 100) / 100,
          }
        ]
      })
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('Dynamic Mockups API error:', err)
      return Response.json({ error: 'Mockup API error', fallback: true }, { status: 200 })
    }

    const data = await response.json()

    return Response.json({
      success: true,
      mockupUrl: data.export_url || data.url || data.render_url,
      renderData: data,
    })

  } catch (error) {
    console.error('Mockup route error:', error)
    return Response.json({ error: error.message, fallback: true }, { status: 200 })
  }
}
