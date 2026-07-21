import { Product } from "@/types";

function imgs(slug: string): string[] {
  return [`/products/${slug}-1.jpg`, `/products/${slug}-2.jpg`];
}

export const products: Product[] = [
  // Electronics
  {
    id: "p1", slug: "aurora-wireless-earbuds-pro", name: "Aurora Wireless Earbuds Pro",
    category: "Electronics", categorySlug: "electronics", images: imgs("aurora-wireless-earbuds-pro"),
    description: "Premium true wireless earbuds with adaptive noise cancellation, 36-hour battery life, and crystal-clear audio for everyday listening.",
    features: ["Active noise cancellation", "IPX5 water resistance", "36-hour total battery", "Wireless charging case"],
    specifications: { Driver: "11mm dynamic", Connectivity: "Bluetooth 5.3", Battery: "8h + 28h case", Weight: "5.2g each" },
    price: 149.99, salePrice: 119.99, rating: 4.8, reviews: 428, stock: 85, badge: "Sale", featured: true, bestseller: true, sku: "TJK-EL-001",
  },
  {
    id: "p2", slug: "horizon-wireless-charger-pad", name: "Horizon Wireless Charger Pad",
    category: "Electronics", categorySlug: "electronics", images: imgs("horizon-wireless-charger-pad"),
    description: "Slim aluminum wireless charging pad with 15W fast charge, foreign object detection, and a minimalist design that complements any desk.",
    features: ["15W fast charging", "Aluminum unibody", "LED status indicator", "Case-friendly up to 5mm"],
    specifications: { Output: "15W max", Input: "USB-C", Material: "Aluminum", Size: "4×4 in" },
    price: 49.99, rating: 4.6, reviews: 312, stock: 120, bestseller: true, sku: "TJK-EL-002",
  },
  {
    id: "p3", slug: "nova-smart-speaker-mini", name: "Nova Smart Speaker Mini",
    category: "Electronics", categorySlug: "electronics", images: imgs("nova-smart-speaker-mini"),
    description: "Compact smart speaker with rich 360° sound, voice assistant integration, and seamless multi-room audio for modern homes.",
    features: ["360° omnidirectional sound", "Voice assistant ready", "Multi-room pairing", "Touch controls"],
    specifications: { Driver: "Full-range 2.5\"", Power: "20W", Connectivity: "Wi-Fi + Bluetooth", Height: "5.5 in" },
    price: 89.99, salePrice: 74.99, rating: 4.7, reviews: 256, stock: 65, badge: "Sale", featured: true, sku: "TJK-EL-003",
  },
  // Home
  {
    id: "p4", slug: "lumen-smart-desk-lamp", name: "Lumen Smart Desk Lamp",
    category: "Home", categorySlug: "home", images: imgs("lumen-smart-desk-lamp"),
    description: "Adjustable LED desk lamp with five color temperatures, touch dimming, and a sleek articulating arm for focused workspace lighting.",
    features: ["5 color temperature modes", "Touch dimming 10–100%", "USB charging port", "Memory function"],
    specifications: { Brightness: "900 lumens", Color: "2700K–6500K", Material: "Aluminum", Arm: "360° adjustable" },
    price: 79.99, rating: 4.7, reviews: 189, stock: 70, featured: true, bestseller: true, sku: "TJK-HM-001",
  },
  {
    id: "p5", slug: "pure-humidifier-ultra", name: "Pure Humidifier Ultra",
    category: "Home", categorySlug: "home", images: imgs("pure-humidifier-ultra"),
    description: "Ultrasonic cool mist humidifier with auto humidity sensing, whisper-quiet operation, and a 4L tank for all-night comfort.",
    features: ["Auto humidity control", "Whisper-quiet <28dB", "4L capacity", "Essential oil tray"],
    specifications: { Coverage: "400 sq ft", Runtime: "30 hours", Tank: "4 liters", Filter: "Ceramic filter" },
    price: 69.99, salePrice: 59.99, rating: 4.5, reviews: 167, stock: 55, badge: "Sale", sku: "TJK-HM-002",
  },
  {
    id: "p6", slug: "ambient-led-strip-lights", name: "Ambient LED Strip Lights",
    category: "Home", categorySlug: "home", images: imgs("ambient-led-strip-lights"),
    description: "Smart RGB LED strip with app control, music sync, and 16 million colors to transform any room into an immersive space.",
    features: ["16M color options", "App + voice control", "Music sync mode", "Adhesive backing"],
    specifications: { Length: "16.4 ft", LEDs: "300", Power: "24W", Connectivity: "Wi-Fi + Bluetooth" },
    price: 39.99, rating: 4.4, reviews: 534, stock: 200, newArrival: true, sku: "TJK-HM-003",
  },
  // Kitchen
  {
    id: "p7", slug: "aero-portable-blender", name: "Aero Portable Blender",
    category: "Kitchen", categorySlug: "kitchen", images: imgs("aero-portable-blender"),
    description: "Rechargeable personal blender with stainless steel blades, BPA-free cup, and one-button operation for smoothies on the go.",
    features: ["USB-C rechargeable", "Stainless steel blades", "BPA-free Tritan cup", "Self-cleaning mode"],
    specifications: { Capacity: "14 oz", Battery: "20 blends per charge", Material: "Tritan + SS", Weight: "1.2 lbs" },
    price: 54.99, rating: 4.6, reviews: 298, stock: 90, bestseller: true, sku: "TJK-KT-001",
  },
  {
    id: "p8", slug: "precision-pour-kettle", name: "Precision Pour Kettle",
    category: "Kitchen", categorySlug: "kitchen", images: imgs("precision-pour-kettle"),
    description: "Gooseneck electric kettle with variable temperature control and hold function, engineered for pour-over coffee and tea enthusiasts.",
    features: ["Variable temp 104–212°F", "Hold temperature 60 min", "Gooseneck spout", "Stainless steel body"],
    specifications: { Capacity: "1L", Power: "1200W", Material: "304 SS", Display: "Digital LED" },
    price: 89.99, salePrice: 74.99, rating: 4.8, reviews: 176, stock: 45, badge: "Sale", sku: "TJK-KT-002",
  },
  {
    id: "p9", slug: "smart-food-scale-pro", name: "Smart Food Scale Pro",
    category: "Kitchen", categorySlug: "kitchen", images: imgs("smart-food-scale-pro"),
    description: "Precision digital kitchen scale with Bluetooth app integration, tare function, and a tempered glass surface for accurate measurements.",
    features: ["0.1g precision", "Bluetooth app sync", "Tare function", "Tempered glass surface"],
    specifications: { Capacity: "11 lbs", Precision: "0.1g", Material: "Tempered glass", Battery: "AAA × 3" },
    price: 34.99, rating: 4.5, reviews: 412, stock: 150, sku: "TJK-KT-003",
  },
  // Beauty
  {
    id: "p10", slug: "silken-skincare-device", name: "Silken Skincare Device",
    category: "Beauty", categorySlug: "beauty", images: imgs("silken-skincare-device"),
    description: "Multi-mode facial device combining LED light therapy, microcurrent, and sonic vibration for a professional skincare routine at home.",
    features: ["3 LED wavelengths", "Microcurrent toning", "Sonic vibration", "Waterproof IPX7"],
    specifications: { Modes: "5 treatment modes", Battery: "90 min runtime", Charging: "Magnetic dock", Material: "Medical-grade silicone" },
    price: 129.99, salePrice: 99.99, rating: 4.7, reviews: 234, stock: 40, badge: "Sale", featured: true, sku: "TJK-BT-001",
  },
  {
    id: "p11", slug: "radiant-sonic-cleanser", name: "Radiant Sonic Cleanser",
    category: "Beauty", categorySlug: "beauty", images: imgs("radiant-sonic-cleanser"),
    description: "Sonic facial cleansing brush with three speed settings and soft silicone bristles for a deep yet gentle daily cleanse.",
    features: ["3 speed settings", "Soft silicone bristles", "2-min auto timer", "USB rechargeable"],
    specifications: { Speed: "6,000–12,000 rpm", Battery: "30 days", Material: "Medical silicone", Waterproof: "IPX7" },
    price: 59.99, rating: 4.6, reviews: 187, stock: 75, newArrival: true, sku: "TJK-BT-002",
  },
  {
    id: "p12", slug: "luxe-hair-styler-pro", name: "Luxe Hair Styler Pro",
    category: "Beauty", categorySlug: "beauty", images: imgs("luxe-hair-styler-pro"),
    description: "Ceramic ionic hair styler with adjustable heat, cool shot, and concentrator attachment for salon-quality results.",
    features: ["Ceramic ionic technology", "3 heat + 2 speed settings", "Cool shot button", "Concentrator included"],
    specifications: { Power: "1875W", Heat: "140–200°F", Cord: "8 ft swivel", Weight: "1.1 lbs" },
    price: 79.99, rating: 4.5, reviews: 156, stock: 60, sku: "TJK-BT-003",
  },
  // Gaming
  {
    id: "p13", slug: "flux-gaming-headset", name: "Flux Gaming Headset",
    category: "Gaming", categorySlug: "gaming", images: imgs("flux-gaming-headset"),
    description: "Immersive gaming headset with 7.1 surround sound, detachable noise-canceling mic, and memory foam ear cushions for marathon sessions.",
    features: ["Virtual 7.1 surround", "Detachable boom mic", "Memory foam cushions", "Cross-platform compatible"],
    specifications: { Driver: "50mm", Frequency: "20Hz–20kHz", Connection: "USB + 3.5mm", Weight: "320g" },
    price: 99.99, salePrice: 79.99, rating: 4.7, reviews: 389, stock: 80, badge: "Sale", featured: true, sku: "TJK-GM-001",
  },
  {
    id: "p14", slug: "vertex-mechanical-keyboard", name: "Vertex Mechanical Keyboard",
    category: "Gaming", categorySlug: "gaming", images: imgs("vertex-mechanical-keyboard"),
    description: "Compact 75% mechanical keyboard with hot-swappable switches, per-key RGB, and aluminum frame for precision gaming and typing.",
    features: ["Hot-swappable switches", "Per-key RGB backlight", "Aluminum frame", "USB-C detachable cable"],
    specifications: { Layout: "75%", Switches: "Linear red", Polling: "1000Hz", Material: "Aluminum + PBT" },
    price: 129.99, rating: 4.8, reviews: 267, stock: 50, featured: true, bestseller: true, sku: "TJK-GM-002",
  },
  {
    id: "p15", slug: "react-gaming-mouse-pad", name: "React Gaming Mouse Pad",
    category: "Gaming", categorySlug: "gaming", images: imgs("react-gaming-mouse-pad"),
    description: "Extended RGB gaming mouse pad with micro-textured surface, non-slip base, and 14 lighting modes for a complete desk setup.",
    features: ["Extended XL size", "Micro-textured surface", "14 RGB lighting modes", "Non-slip rubber base"],
    specifications: { Size: "35×16 in", Surface: "Micro-textured cloth", RGB: "14 modes", Thickness: "4mm" },
    price: 44.99, rating: 4.5, reviews: 445, stock: 110, sku: "TJK-GM-003",
  },
  // Office
  {
    id: "p16", slug: "carbon-laptop-stand", name: "Carbon Laptop Stand",
    category: "Office", categorySlug: "office", images: imgs("carbon-laptop-stand"),
    description: "Ergonomic aluminum laptop stand with adjustable height, open ventilation design, and a foldable profile for portability.",
    features: ["6 height adjustments", "Open ventilation design", "Foldable portable", "Anti-slip silicone pads"],
    specifications: { Material: "Aluminum alloy", Height: "2.5–7 in", Weight: "1.8 lbs", Compatibility: "Up to 17\"" },
    price: 49.99, rating: 4.7, reviews: 523, stock: 95, bestseller: true, sku: "TJK-OF-001",
  },
  {
    id: "p17", slug: "zen-ergonomic-office-chair", name: "Zen Ergonomic Office Chair",
    category: "Office", categorySlug: "office", images: imgs("zen-ergonomic-office-chair"),
    description: "Mesh ergonomic office chair with lumbar support, adjustable armrests, and breathable design for all-day comfort and focus.",
    features: ["Adjustable lumbar support", "3D armrests", "Breathable mesh back", "Tilt lock mechanism"],
    specifications: { Material: "Mesh + foam", Weight: "35 lbs", Height: "Adjustable", Capacity: "300 lbs" },
    price: 349.99, salePrice: 299.99, rating: 4.6, reviews: 178, stock: 25, badge: "Sale", sku: "TJK-OF-002",
  },
  {
    id: "p18", slug: "focus-noise-canceling-headphones", name: "Focus Noise-Canceling Headphones",
    category: "Office", categorySlug: "office", images: imgs("focus-noise-canceling-headphones"),
    description: "Over-ear headphones with hybrid ANC, transparency mode, and 40-hour battery for deep focus in any environment.",
    features: ["Hybrid ANC", "Transparency mode", "40-hour battery", "Multipoint connection"],
    specifications: { Driver: "40mm", ANC: "Hybrid", Battery: "40 hours", Weight: "250g" },
    price: 199.99, rating: 4.8, reviews: 312, stock: 55, featured: true, sku: "TJK-OF-003",
  },
  // Sports
  {
    id: "p19", slug: "pulse-fitness-tracker-band", name: "Pulse Fitness Tracker Band",
    category: "Sports", categorySlug: "sports", images: imgs("pulse-fitness-tracker-band"),
    description: "Advanced fitness band with heart rate monitoring, SpO2 tracking, GPS, and 14-day battery for active lifestyles.",
    features: ["Heart rate + SpO2", "Built-in GPS", "14-day battery", "50m water resistance"],
    specifications: { Display: "AMOLED 1.1\"", Battery: "14 days", GPS: "Built-in", Waterproof: "5 ATM" },
    price: 89.99, rating: 4.7, reviews: 456, stock: 100, featured: true, bestseller: true, sku: "TJK-SP-001",
  },
  {
    id: "p20", slug: "stride-running-earbuds", name: "Stride Running Earbuds",
    category: "Sports", categorySlug: "sports", images: imgs("stride-running-earbuds"),
    description: "Secure-fit sport earbuds with IPX7 waterproofing, ambient awareness mode, and ear hooks designed for intense workouts.",
    features: ["Secure ear hooks", "IPX7 waterproof", "Ambient awareness", "8-hour battery"],
    specifications: { Driver: "10mm", Waterproof: "IPX7", Battery: "8 hours", Weight: "6g each" },
    price: 79.99, salePrice: 64.99, rating: 4.6, reviews: 289, stock: 70, badge: "Sale", sku: "TJK-SP-002",
  },
  {
    id: "p21", slug: "core-yoga-mat-elite", name: "Core Yoga Mat Elite",
    category: "Sports", categorySlug: "sports", images: imgs("core-yoga-mat-elite"),
    description: "Premium non-slip yoga mat with alignment lines, eco-friendly TPE material, and included carrying strap.",
    features: ["Alignment guide lines", "Eco-friendly TPE", "Non-slip dual texture", "Carrying strap included"],
    specifications: { Size: "72×24 in", Thickness: "6mm", Material: "TPE", Weight: "2.5 lbs" },
    price: 49.99, rating: 4.5, reviews: 198, stock: 85, sku: "TJK-SP-003",
  },
  // Fashion
  {
    id: "p22", slug: "orbit-smart-watch-band", name: "Orbit Smart Watch Band",
    category: "Fashion", categorySlug: "fashion", images: imgs("orbit-smart-watch-band"),
    description: "Premium Milanese loop smartwatch band with magnetic closure, stainless steel mesh, and universal adapter compatibility.",
    features: ["Magnetic Milanese loop", "Stainless steel mesh", "Universal adapters", "Tool-free installation"],
    specifications: { Material: "Stainless steel", Width: "20/22mm", Closure: "Magnetic", Colors: "3 options" },
    price: 34.99, rating: 4.4, reviews: 367, stock: 130, sku: "TJK-FS-001",
  },
  {
    id: "p23", slug: "prism-sunglasses-tech", name: "Prism Sunglasses Tech",
    category: "Fashion", categorySlug: "fashion", images: imgs("prism-sunglasses-tech"),
    description: "Polarized sunglasses with blue light filtering lenses, lightweight titanium frame, and UV400 protection for all-day wear.",
    features: ["Polarized lenses", "Blue light filtering", "Titanium frame", "UV400 protection"],
    specifications: { Material: "Titanium", Lens: "Polarized TAC", UV: "UV400", Weight: "22g" },
    price: 69.99, rating: 4.6, reviews: 145, stock: 60, newArrival: true, sku: "TJK-FS-002",
  },
  {
    id: "p24", slug: "weave-minimalist-backpack", name: "Weave Minimalist Backpack",
    category: "Fashion", categorySlug: "fashion", images: imgs("weave-minimalist-backpack"),
    description: "Slim laptop backpack with water-resistant fabric, padded 15-inch compartment, and hidden anti-theft pocket.",
    features: ["Water-resistant fabric", "15\" padded laptop slot", "Anti-theft back pocket", "USB charging port"],
    specifications: { Capacity: "20L", Material: "Water-resistant polyester", Laptop: "Up to 15.6\"", Weight: "1.5 lbs" },
    price: 79.99, rating: 4.5, reviews: 234, stock: 75, sku: "TJK-FS-003",
  },
  // Baby
  {
    id: "p25", slug: "gentle-baby-monitor-hd", name: "Gentle Baby Monitor HD",
    category: "Baby", categorySlug: "baby", images: imgs("gentle-baby-monitor-hd"),
    description: "HD video baby monitor with two-way audio, night vision, temperature sensor, and secure encrypted connection.",
    features: ["1080p HD video", "Two-way audio", "Night vision", "Temperature alert"],
    specifications: { Resolution: "1080p", Range: "1000 ft", Battery: "10 hours", Encryption: "AES-256" },
    price: 159.99, rating: 4.7, reviews: 198, stock: 35, featured: true, sku: "TJK-BB-001",
  },
  {
    id: "p26", slug: "calm-night-projector", name: "Calm Night Projector",
    category: "Baby", categorySlug: "baby", images: imgs("calm-night-projector"),
    description: "Star projector night light with lullaby speaker, timer function, and soothing nebula effects for peaceful sleep.",
    features: ["Nebula + star projection", "Built-in lullabies", "Auto-off timer", "Remote control"],
    specifications: { Projection: "360° rotation", Speaker: "Built-in", Timer: "1–4 hours", Power: "USB" },
    price: 44.99, salePrice: 36.99, rating: 4.5, reviews: 267, stock: 80, badge: "Sale", sku: "TJK-BB-002",
  },
  {
    id: "p27", slug: "soft-touch-bottle-warmer", name: "Soft Touch Bottle Warmer",
    category: "Baby", categorySlug: "baby", images: imgs("soft-touch-bottle-warmer"),
    description: "Fast bottle warmer with precise temperature control, auto shut-off, and compatibility with all bottle sizes.",
    features: ["Fast 3-min warming", "Precise temp control", "Auto shut-off", "Fits all bottle sizes"],
    specifications: { "Warm time": "3 minutes", Temp: "98–104°F", Capacity: "All sizes", Safety: "Auto shut-off" },
    price: 39.99, rating: 4.4, reviews: 156, stock: 65, sku: "TJK-BB-003",
  },
  // Pet
  {
    id: "p28", slug: "smart-pet-feeder-auto", name: "Smart Pet Feeder Auto",
    category: "Pet", categorySlug: "pet", images: imgs("smart-pet-feeder-auto"),
    description: "App-controlled automatic pet feeder with portion control, scheduling, and a 6L capacity for worry-free feeding.",
    features: ["App scheduling", "Portion control", "6L capacity", "Backup battery"],
    specifications: { Capacity: "6 liters", Meals: "Up to 10/day", Power: "DC + battery backup", App: "iOS + Android" },
    price: 89.99, rating: 4.6, reviews: 312, stock: 45, bestseller: true, sku: "TJK-PT-001",
  },
  {
    id: "p29", slug: "glow-pet-collar-led", name: "Glow Pet Collar LED",
    category: "Pet", categorySlug: "pet", images: imgs("glow-pet-collar-led"),
    description: "Rechargeable LED pet collar with three light modes, adjustable sizing, and weather-resistant design for night walks.",
    features: ["3 LED light modes", "USB rechargeable", "Adjustable sizing", "Weather resistant"],
    specifications: { Battery: "8 hours", Modes: "Steady, flash, pulse", Sizes: "S–L", Material: "Nylon + LED" },
    price: 19.99, rating: 4.3, reviews: 445, stock: 200, sku: "TJK-PT-002",
  },
  {
    id: "p30", slug: "cozy-pet-bed-premium", name: "Cozy Pet Bed Premium",
    category: "Pet", categorySlug: "pet", images: imgs("cozy-pet-bed-premium"),
    description: "Orthopedic pet bed with memory foam base, removable washable cover, and raised edges for head support.",
    features: ["Memory foam base", "Removable washable cover", "Raised edge design", "Non-slip bottom"],
    specifications: { Size: "M (30×24 in)", Fill: "Memory foam", Cover: "Machine washable", Weight: "4 lbs" },
    price: 59.99, rating: 4.7, reviews: 189, stock: 55, newArrival: true, sku: "TJK-PT-003",
  },
  // Health
  {
    id: "p31", slug: "vital-blood-pressure-monitor", name: "Vital Blood Pressure Monitor",
    category: "Health", categorySlug: "health", images: imgs("vital-blood-pressure-monitor"),
    description: "Digital upper arm blood pressure monitor with irregular heartbeat detection, large display, and memory for two users.",
    features: ["Irregular heartbeat detection", "Dual user memory", "Large LCD display", "WHO classification indicator"],
    specifications: { Cuff: "8.7–16.5 in", Memory: "120 readings × 2", Accuracy: "±3 mmHg", Power: "4 AAA batteries" },
    price: 54.99, rating: 4.5, reviews: 234, stock: 70, sku: "TJK-HL-001",
  },
  {
    id: "p32", slug: "breathe-air-purifier-mini", name: "Breathe Air Purifier Mini",
    category: "Health", categorySlug: "health", images: imgs("breathe-air-purifier-mini"),
    description: "Compact HEPA air purifier with three-stage filtration, quiet sleep mode, and coverage for bedrooms and offices.",
    features: ["True HEPA H13 filter", "3-stage filtration", "Sleep mode <25dB", "Filter replacement indicator"],
    specifications: { Coverage: "200 sq ft", CADR: "120 m³/h", Filter: "HEPA H13", Noise: "25–50 dB" },
    price: 99.99, salePrice: 84.99, rating: 4.6, reviews: 178, stock: 40, badge: "Sale", sku: "TJK-HL-002",
  },
  {
    id: "p33", slug: "rest-sleep-tracker-ring", name: "Rest Sleep Tracker Ring",
    category: "Health", categorySlug: "health", images: imgs("rest-sleep-tracker-ring"),
    description: "Titanium smart ring tracking sleep stages, heart rate variability, and readiness scores with 7-day battery life.",
    features: ["Sleep stage tracking", "HRV monitoring", "7-day battery", "Titanium construction"],
    specifications: { Material: "Titanium", Battery: "7 days", Sensors: "HR, SpO2, temp", Waterproof: "100m" },
    price: 249.99, rating: 4.7, reviews: 145, stock: 30, featured: true, newArrival: true, sku: "TJK-HL-003",
  },
  // Bathroom
  {
    id: "p34", slug: "cascade-shower-head-pro", name: "Cascade Shower Head Pro",
    category: "Bathroom", categorySlug: "bathroom", images: imgs("cascade-shower-head-pro"),
    description: "Rainfall shower head with adjustable spray patterns, easy tool-free installation, and water-saving flow restrictor.",
    features: ["3 spray patterns", "Tool-free installation", "Water-saving flow", "Anti-clog nozzles"],
    specifications: { Size: "8 in", Patterns: "Rain, massage, combo", Flow: "2.5 GPM", Material: "Chrome ABS" },
    price: 49.99, rating: 4.5, reviews: 267, stock: 85, sku: "TJK-BR-001",
  },
  {
    id: "p35", slug: "mirror-smart-bathroom-led", name: "Mirror Smart Bathroom LED",
    category: "Bathroom", categorySlug: "bathroom", images: imgs("mirror-smart-bathroom-led"),
    description: "LED bathroom mirror with anti-fog, touch dimming, and color temperature adjustment for perfect grooming lighting.",
    features: ["Anti-fog heating pad", "Touch dimming", "Color temp adjustment", "Shatterproof glass"],
    specifications: { Size: "24×32 in", Brightness: "Dimmable", Color: "3000K–6000K", Power: "Hardwired" },
    price: 189.99, rating: 4.6, reviews: 134, stock: 25, sku: "TJK-BR-002",
  },
  {
    id: "p36", slug: "spa-heated-towel-warmer", name: "Spa Heated Towel Warmer",
    category: "Bathroom", categorySlug: "bathroom", images: imgs("spa-heated-towel-warmer"),
    description: "Freestanding heated towel rack with timer, rapid warm-up, and space for four oversized towels.",
    features: ["Rapid 15-min warm-up", "Auto-off timer", "Holds 4 towels", "Freestanding design"],
    specifications: { Capacity: "4 towels", "Warm time": "15 minutes", Power: "100W", Material: "Chrome-plated steel" },
    price: 129.99, salePrice: 109.99, rating: 4.7, reviews: 98, stock: 20, badge: "Sale", bestseller: true, sku: "TJK-BR-003",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
