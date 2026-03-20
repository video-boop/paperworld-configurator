export const CATEGORIES = {
  drinkware: { label: 'Tumblers & Drinkware', icon: '☕', count: 6 },
  bags:      { label: 'Bags & Totes',         icon: '👜', count: 6 },
  hats:      { label: 'Hats & Headwear',      icon: '🧢', count: 6 },
  apparel:   { label: 'T-Shirts & Apparel',   icon: '👕', count: 6 },
}

export const PRODUCTS = {
  drinkware: [
    { id: 'DW001', name: '20oz Stainless Tumbler',    vendor: 'ACCO Brands',   item: 'ACCO-TM20',  emoji: '☕', badge: 'Popular',    color: '#2c3e50', mockupTemplateId: 'tumbler-20oz' },
    { id: 'DW002', name: '30oz Insulated Travel Mug', vendor: 'Cutter & Buck', item: 'CB-TM30',    emoji: '🥤', badge: null,         color: '#1a2530', mockupTemplateId: 'travel-mug-30oz' },
    { id: 'DW003', name: '16oz Ceramic Mug',          vendor: 'Norwood',       item: 'NW-MUG16',   emoji: '☕', badge: null,         color: '#8b4513', mockupTemplateId: 'ceramic-mug' },
    { id: 'DW004', name: '24oz Sport Water Bottle',   vendor: 'Gemline',       item: 'GL-WB24',    emoji: '💧', badge: 'Best Value', color: '#1e4d6b', mockupTemplateId: 'water-bottle-24oz' },
    { id: 'DW005', name: '12oz Stemless Wine Glass',  vendor: 'Norwood',       item: 'NW-WG12',    emoji: '🍷', badge: null,         color: '#4a1942', mockupTemplateId: 'wine-glass' },
    { id: 'DW006', name: '40oz Vacuum Flask',         vendor: 'ACCO Brands',   item: 'ACCO-VF40',  emoji: '🫙', badge: 'New',        color: '#2d4a3e', mockupTemplateId: 'vacuum-flask-40oz' },
  ],
  bags: [
    { id: 'BG001', name: 'Canvas Tote Bag',           vendor: 'Gemline',       item: 'GL-CT001',   emoji: '👜', badge: 'Popular',    color: '#8b7355', mockupTemplateId: 'canvas-tote' },
    { id: 'BG002', name: 'Non-Woven Promo Tote',      vendor: 'Norwood',       item: 'NW-NW001',   emoji: '🛍️', badge: 'Best Value', color: '#5a4a8a', mockupTemplateId: 'nonwoven-tote' },
    { id: 'BG003', name: 'Drawstring Backpack',        vendor: 'Cutter & Buck', item: 'CB-DB001',   emoji: '🎒', badge: null,         color: '#1a2530', mockupTemplateId: 'drawstring-bag' },
    { id: 'BG004', name: 'Cooler Bag / Lunch Tote',   vendor: 'ACCO Brands',   item: 'ACCO-CB001', emoji: '🧊', badge: null,         color: '#1e3a5f', mockupTemplateId: 'cooler-bag' },
    { id: 'BG005', name: 'Laptop Backpack',            vendor: 'Gemline',       item: 'GL-LB001',   emoji: '💼', badge: 'Premium',   color: '#2c2c2c', mockupTemplateId: 'laptop-backpack' },
    { id: 'BG006', name: 'Reusable Grocery Bag',      vendor: 'Norwood',       item: 'NW-GR001',   emoji: '🌱', badge: 'Eco',       color: '#2d5a27', mockupTemplateId: 'grocery-bag' },
  ],
  hats: [
    { id: 'HT001', name: 'Structured Twill Cap',      vendor: 'Yupoong',       item: 'YP-6006',    emoji: '🧢', badge: 'Popular',    color: '#1a2530', mockupTemplateId: 'structured-cap' },
    { id: 'HT002', name: 'Unstructured Dad Cap',      vendor: 'Yupoong',       item: 'YP-6245',    emoji: '🎩', badge: null,         color: '#4a3728', mockupTemplateId: 'dad-cap' },
    { id: 'HT003', name: 'Trucker Mesh Cap',          vendor: 'Yupoong',       item: 'YP-6006T',   emoji: '🧢', badge: 'Best Value', color: '#2c3444', mockupTemplateId: 'trucker-cap' },
    { id: 'HT004', name: 'Beanie / Knit Cap',         vendor: 'OTTO Cap',      item: 'OTTO-82',    emoji: '🎿', badge: null,         color: '#1e3a5f', mockupTemplateId: 'beanie' },
    { id: 'HT005', name: 'Snapback Cap',              vendor: 'Yupoong',       item: 'YP-6089',    emoji: '🧢', badge: null,         color: '#2c2c2c', mockupTemplateId: 'snapback' },
    { id: 'HT006', name: 'Performance Cap',           vendor: 'OTTO Cap',      item: 'OTTO-11',    emoji: '⛳', badge: 'New',        color: '#1a3d2e', mockupTemplateId: 'performance-cap' },
  ],
  apparel: [
    { id: 'AP001', name: 'Gildan Ultra Cotton Tee',          vendor: 'Gildan',         item: 'G2000',   emoji: '👕', badge: 'Best Value', color: '#1e2530', mockupTemplateId: 'tshirt-front' },
    { id: 'AP002', name: 'Port Authority Polo',              vendor: 'Port Authority', item: 'K500',    emoji: '👔', badge: 'Popular',    color: '#1e3a5f', mockupTemplateId: 'polo-front' },
    { id: 'AP003', name: 'Gildan Heavy Blend Hoodie',        vendor: 'Gildan',         item: 'G18500',  emoji: '🧥', badge: null,         color: '#2c2c2c', mockupTemplateId: 'hoodie-front' },
    { id: 'AP004', name: 'Next Level Premium Tee',           vendor: 'Next Level',     item: 'NL3600',  emoji: '👕', badge: 'Premium',   color: '#3d1a1a', mockupTemplateId: 'premium-tee' },
    { id: 'AP005', name: 'Port Authority Soft Shell Jacket', vendor: 'Port Authority', item: 'J317',    emoji: '🧥', badge: null,         color: '#1a2530', mockupTemplateId: 'jacket-front' },
    { id: 'AP006', name: 'Jerzees Crewneck Sweatshirt',      vendor: 'Jerzees',        item: 'JZ562',   emoji: '👚', badge: null,         color: '#2d4a3e', mockupTemplateId: 'crewneck-front' },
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
