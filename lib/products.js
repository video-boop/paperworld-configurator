export const CATEGORIES = {
  drinkware:  { label: 'Tumblers & Drinkware',      icon: '☕', count: 6 },
  bags:       { label: 'Bags & Totes',              icon: '👜', count: 6 },
  hats:       { label: 'Hats & Headwear',           icon: '🧢', count: 6 },
  apparel:    { label: 'T-Shirts & Apparel',        icon: '👕', count: 6 },
  political:  { label: 'Political & Election',      icon: '🗳️', count: 6 },
  signs:      { label: 'Signs, Banners & Decals',   icon: '🪧', count: 6 },
  taxforms:   { label: 'Tax Forms & E-File',        icon: '📄', count: 5 },
}

export const PRODUCTS = {
  drinkware: [
    { id: 'DW001', name: '20oz Stainless Tumbler',         vendor: 'Logomark',      item: 'ACCO-TM20',  emoji: '☕', badge: 'Popular',    color: '#2c3e50', mockupTemplateId: 'tumbler-20oz',        url: 'https://logomark.com' },
    { id: 'DW002', name: '30oz Insulated Travel Mug',      vendor: 'Logomark',      item: 'LM-TM30',    emoji: '🥤', badge: null,         color: '#1a2530', mockupTemplateId: 'travel-mug-30oz',     url: 'https://logomark.com' },
    { id: 'DW003', name: '16oz Ceramic Coffee Mug',        vendor: 'Rivers Promo',  item: 'RP-MUG16',   emoji: '☕', badge: null,         color: '#8b4513', mockupTemplateId: 'ceramic-mug',         url: 'https://www.riverspromo.com' },
    { id: 'DW004', name: '24oz Sport Water Bottle',        vendor: 'Logomark',      item: 'LM-WB24',    emoji: '💧', badge: 'Best Value', color: '#1e4d6b', mockupTemplateId: 'water-bottle-24oz',   url: 'https://logomark.com' },
    { id: 'DW005', name: '12oz Stemless Wine Glass',       vendor: 'Rivers Promo',  item: 'RP-WG12',    emoji: '🍷', badge: null,         color: '#4a1942', mockupTemplateId: 'wine-glass',          url: 'https://www.riverspromo.com' },
    { id: 'DW006', name: '40oz Vacuum Insulated Flask',    vendor: 'Logomark',      item: 'LM-VF40',    emoji: '🫙', badge: 'New',        color: '#2d4a3e', mockupTemplateId: 'vacuum-flask-40oz',   url: 'https://logomark.com' },
  ],
  bags: [
    { id: 'BG001', name: 'Natural Canvas Tote Bag',        vendor: 'Rivers Promo',  item: 'RP-CT001',   emoji: '👜', badge: 'Popular',    color: '#8b7355', mockupTemplateId: 'canvas-tote',         url: 'https://www.riverspromo.com' },
    { id: 'BG002', name: 'Non-Woven Promo Tote',           vendor: 'Logomark',      item: 'LM-NW001',   emoji: '🛍️', badge: 'Best Value', color: '#5a4a8a', mockupTemplateId: 'nonwoven-tote',       url: 'https://logomark.com' },
    { id: 'BG003', name: 'Drawstring Cinch Backpack',      vendor: 'Rivers Promo',  item: 'RP-DB001',   emoji: '🎒', badge: null,         color: '#1a2530', mockupTemplateId: 'drawstring-bag',      url: 'https://www.riverspromo.com' },
    { id: 'BG004', name: 'Insulated Cooler Tote',          vendor: 'Logomark',      item: 'LM-CB001',   emoji: '🧊', badge: null,         color: '#1e3a5f', mockupTemplateId: 'cooler-bag',          url: 'https://logomark.com' },
    { id: 'BG005', name: '15" Laptop Backpack',            vendor: 'Rivers Promo',  item: 'RP-LB001',   emoji: '💼', badge: 'Premium',   color: '#2c2c2c', mockupTemplateId: 'laptop-backpack',     url: 'https://www.riverspromo.com' },
    { id: 'BG006', name: 'Reusable Grocery Bag',           vendor: 'Logomark',      item: 'LM-GR001',   emoji: '🌱', badge: 'Eco',        color: '#2d5a27', mockupTemplateId: 'grocery-bag',         url: 'https://logomark.com' },
  ],
  hats: [
    { id: 'HT001', name: 'Structured Twill Cap',           vendor: 'SanMar',        item: 'C112',       emoji: '🧢', badge: 'Popular',    color: '#1a2530', mockupTemplateId: 'structured-cap',      url: 'https://www.sanmar.com' },
    { id: 'HT002', name: 'Unstructured Dad Cap',           vendor: 'SanMar',        item: 'C830',       emoji: '🎩', badge: null,         color: '#4a3728', mockupTemplateId: 'dad-cap',             url: 'https://www.sanmar.com' },
    { id: 'HT003', name: 'Trucker Mesh Snapback',          vendor: 'SanMar',        item: 'C112P',      emoji: '🧢', badge: 'Best Value', color: '#2c3444', mockupTemplateId: 'trucker-cap',         url: 'https://www.sanmar.com' },
    { id: 'HT004', name: 'Cuffed Knit Beanie',             vendor: 'SanMar',        item: 'C921',       emoji: '🎿', badge: null,         color: '#1e3a5f', mockupTemplateId: 'beanie',              url: 'https://www.sanmar.com' },
    { id: 'HT005', name: 'Flat Bill Snapback Cap',         vendor: 'SanMar',        item: 'C808',       emoji: '🧢', badge: null,         color: '#2c2c2c', mockupTemplateId: 'snapback',            url: 'https://www.sanmar.com' },
    { id: 'HT006', name: 'Performance Sport Cap',          vendor: 'SanMar',        item: 'C838',       emoji: '⛳', badge: 'New',        color: '#1a3d2e', mockupTemplateId: 'performance-cap',     url: 'https://www.sanmar.com' },
  ],
  apparel: [
    { id: 'AP001', name: 'Gildan Ultra Cotton Tee',        vendor: 'SanMar',        item: 'G200',       emoji: '👕', badge: 'Best Value', color: '#1e2530', mockupTemplateId: 'tshirt-front',        url: 'https://www.sanmar.com' },
    { id: 'AP002', name: 'Port Authority Silk Touch Polo', vendor: 'SanMar',        item: 'K500',       emoji: '👔', badge: 'Popular',    color: '#1e3a5f', mockupTemplateId: 'polo-front',          url: 'https://www.sanmar.com' },
    { id: 'AP003', name: 'Gildan Heavy Blend Hoodie',      vendor: 'SanMar',        item: 'G185',       emoji: '🧥', badge: null,         color: '#2c2c2c', mockupTemplateId: 'hoodie-front',        url: 'https://www.sanmar.com' },
    { id: 'AP004', name: 'Next Level Premium Fitted Tee',  vendor: 'SanMar',        item: 'NL3600',     emoji: '👕', badge: 'Premium',    color: '#3d1a1a', mockupTemplateId: 'premium-tee',         url: 'https://www.sanmar.com' },
    { id: 'AP005', name: 'Port Authority Soft Shell Jacket', vendor: 'SanMar',      item: 'J317',       emoji: '🧥', badge: null,         color: '#1a2530', mockupTemplateId: 'jacket-front',        url: 'https://www.sanmar.com' },
    { id: 'AP006', name: 'Jerzees Crewneck Sweatshirt',    vendor: 'SanMar',        item: 'JZ562',      emoji: '👚', badge: null,         color: '#2d4a3e', mockupTemplateId: 'crewneck-front',      url: 'https://www.sanmar.com' },
  ],
  political: [
    { id: 'PL001', name: 'Corrugated Yard Sign 18x24"',    vendor: 'Stouse',        item: 'ST-YS1824',  emoji: '🪧', badge: 'Popular',    color: '#1a3a5c', mockupTemplateId: 'yard-sign',           url: 'https://www.stouse.com/product-category/signs/' },
    { id: 'PL002', name: 'Vinyl Banner 2x6ft',             vendor: 'Stouse',        item: 'ST-BN26',    emoji: '📢', badge: 'Best Value', color: '#1a2530', mockupTemplateId: 'banner-2x6',          url: 'https://www.stouse.com/product-category/banners/' },
    { id: 'PL003', name: 'Full Color Bumper Sticker',      vendor: 'Stouse',        item: 'ST-BS001',   emoji: '🚗', badge: null,         color: '#2c3444', mockupTemplateId: 'bumper-sticker',      url: 'https://www.stouse.com/product-category/bumper-stickers/' },
    { id: 'PL004', name: 'Car Door Magnet 12x18"',         vendor: 'Stouse',        item: 'ST-MG1218',  emoji: '🧲', badge: null,         color: '#1e3a5f', mockupTemplateId: 'car-magnet',          url: 'https://www.stouse.com/product-category/magnets/' },
    { id: 'PL005', name: 'Door Hanger — Full Color',       vendor: 'Stouse',        item: 'ST-DH001',   emoji: '🚪', badge: 'New',        color: '#2d4a3e', mockupTemplateId: 'door-hanger',         url: 'https://www.stouse.com/product-category/paper-products/' },
    { id: 'PL006', name: 'Retractable Banner Stand 33x78"', vendor: 'Stouse',       item: 'ST-RB3378',  emoji: '🏳️', badge: 'Premium',    color: '#3d1a1a', mockupTemplateId: 'retractable-banner',  url: 'https://www.stouse.com/product-category/banners/' },
  ],
  signs: [
    { id: 'SG001', name: 'Vinyl Banner — Custom Size',     vendor: 'Stouse',        item: 'ST-BNCUST',  emoji: '🪧', badge: 'Popular',    color: '#1a2530', mockupTemplateId: 'vinyl-banner',        url: 'https://www.stouse.com/product-category/banners/' },
    { id: 'SG002', name: 'A-Frame Sidewalk Sign 24x36"',   vendor: 'Stouse',        item: 'ST-AF2436',  emoji: '🔺', badge: null,         color: '#2c2c2c', mockupTemplateId: 'aframe-sign',         url: 'https://www.stouse.com/product-category/signs/' },
    { id: 'SG003', name: 'Window Decal — Static Cling',    vendor: 'Stouse',        item: 'ST-WD001',   emoji: '🪟', badge: 'Best Value', color: '#1e3a5f', mockupTemplateId: 'window-decal',        url: 'https://www.stouse.com/product-category/clings/' },
    { id: 'SG004', name: 'Custom Die-Cut Stickers',        vendor: 'Stouse',        item: 'ST-DC001',   emoji: '⭐', badge: null,         color: '#2d4a3e', mockupTemplateId: 'die-cut-sticker',     url: 'https://www.stouse.com/product-category/decals/' },
    { id: 'SG005', name: 'Vehicle Door Magnet 12x24"',     vendor: 'Stouse',        item: 'ST-VM1224',  emoji: '🚙', badge: null,         color: '#1a3a5c', mockupTemplateId: 'door-magnet',         url: 'https://www.stouse.com/product-category/magnets/' },
    { id: 'SG006', name: 'Roll Labels — Custom Shape',     vendor: 'Stouse',        item: 'ST-RL001',   emoji: '🏷️', badge: 'New',        color: '#4a1942', mockupTemplateId: 'roll-label',          url: 'https://www.stouse.com/product-category/labels/' },
  ],
  taxforms: [
    { id: 'TF001', name: '1099-NEC Forms & Envelopes',     vendor: 'eFile4Biz',     item: 'EF-1099NEC', emoji: '📋', badge: 'Popular',    color: '#1a2530', mockupTemplateId: null, url: 'https://www.efile4biz.com/forms-and-fees' },
    { id: 'TF002', name: 'W-2 Forms & Envelopes',          vendor: 'eFile4Biz',     item: 'EF-W2',      emoji: '📝', badge: 'Popular',    color: '#1e3a5f', mockupTemplateId: null, url: 'https://www.efile4biz.com/forms-and-fees' },
    { id: 'TF003', name: '1099-MISC Forms',                vendor: 'eFile4Biz',     item: 'EF-1099MSC', emoji: '📄', badge: null,         color: '#2c3444', mockupTemplateId: null, url: 'https://www.efile4biz.com/forms-and-fees' },
    { id: 'TF004', name: 'ACA / 1095-C Health Forms',      vendor: 'eFile4Biz',     item: 'EF-1095C',   emoji: '🏥', badge: null,         color: '#2d4a3e', mockupTemplateId: null, url: 'https://www.efile4biz.com/ACA-Reporting-Simplified-How-to-Meet-the-IRS-Requirements' },
    { id: 'TF005', name: 'E-File + Print & Mail Service',  vendor: 'eFile4Biz',     item: 'EF-SERVICE', emoji: '💻', badge: 'Best Value', color: '#1a3a5c', mockupTemplateId: null, url: 'https://www.efile4biz.com/e-file-print-and-mail' },
  ],
}

export const ALL_PRODUCTS = Object.values(PRODUCTS).flat()

export function getProduct(id) {
  return ALL_PRODUCTS.find(p => p.id === id)
}

export function getCategoryForProduct(id) {
  return Object.entries(PRODUCTS).find(([, prods]) =>
    prods.some(p => p.id === id)
  )?.[0]
}

export const VENDOR_LINKS = {
  'SanMar':       'https://www.sanmar.com',
  'Stouse':       'https://www.stouse.com',
  'Logomark':     'https://logomark.com',
  'Rivers Promo': 'https://www.riverspromo.com',
  'eFile4Biz':    'https://www.efile4biz.com',
  'PromoPlace':   'https://www.promoplace.com/paperworld',
}
