const products = [
  // ── SKINCARE ──
  {
    name: 'CeraVe Moisturising Cream',
    brand: 'CeraVe',
    category: 'Skincare',
    description: 'Rich, non-greasy moisturiser with ceramides and hyaluronic acid. Restores and maintains the skin\'s natural barrier. Ideal for dry to very dry skin. Fragrance-free and non-comedogenic.',
    price: 24.99,
    image: 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?w=400',
    stock: 80,
    rating: 4.8,
    skinType: ['Dry', 'Normal'],
    gender: 'Unisex',
    isFeatured: true
  },
  {
    name: 'CeraVe Foaming Facial Cleanser',
    brand: 'CeraVe',
    category: 'Skincare',
    description: 'Gentle foaming cleanser that removes excess oil without disrupting the skin barrier. Contains niacinamide and ceramides. Perfect for normal to oily skin types.',
    price: 18.99,
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=400',
    stock: 90,
    rating: 4.7,
    skinType: ['Oily', 'Combination'],
    gender: 'Unisex',
    isFeatured: true
  },
  {
    name: 'Cetaphil Gentle Skin Cleanser',
    brand: 'Cetaphil',
    category: 'Skincare',
    description: 'Australia\'s #1 dermatologist-recommended cleanser. Soap-free, fragrance-free formula that cleanses without stripping moisture. Suitable for sensitive and dry skin.',
    price: 16.99,
    image: 'https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?w=400',
    stock: 100,
    rating: 4.6,
    skinType: ['Sensitive', 'Dry'],
    gender: 'Unisex',
    isFeatured: true
  },
  {
    name: 'Cetaphil Daily Hydrating Lotion',
    brand: 'Cetaphil',
    category: 'Skincare',
    description: 'Lightweight, fast-absorbing lotion with hyaluronic acid. Provides 48-hour hydration without clogging pores. Perfect for sensitive or combination skin.',
    price: 19.99,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?w=400',
    stock: 75,
    rating: 4.5,
    skinType: ['Sensitive', 'Combination', 'Normal'],
    gender: 'Unisex',
    isFeatured: false
  },
  {
    name: 'The Ordinary Niacinamide 10%',
    brand: 'The Ordinary',
    category: 'Skincare',
    description: 'High-strength vitamin and mineral blemish formula. Reduces the appearance of blemishes and congestion. Controls excess sebum production for oily skin.',
    price: 12.99,
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?w=400',
    stock: 120,
    rating: 4.7,
    skinType: ['Oily', 'Combination', 'Acne-Prone'],
    gender: 'Unisex',
    isFeatured: true
  },
  {
    name: 'La Roche-Posay Toleriane Cleanser',
    brand: 'La Roche-Posay',
    category: 'Skincare',
    description: 'Ultra-gentle face wash for sensitive skin. pH-balanced formula respects the skin barrier. Removes impurities without irritation. Dermatologist tested.',
    price: 22.99,
    image: 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?w=400',
    stock: 60,
    rating: 4.6,
    skinType: ['Sensitive', 'Dry'],
    gender: 'Unisex',
    isFeatured: false
  },
  {
    name: 'Vitamin C Brightening Serum',
    brand: 'GlowLab',
    category: 'Skincare',
    description: 'Powerful 15% Vitamin C serum that brightens, firms and evens skin tone. Reduces dark spots and boosts collagen production. Suitable for all skin types.',
    price: 34.99,
    image: 'https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?w=400',
    stock: 50,
    rating: 4.8,
    skinType: ['All', 'Dull', 'Combination'],
    gender: 'Unisex',
    isFeatured: true
  },
  {
    name: 'Neutrogena Hydro Boost Gel',
    brand: 'Neutrogena',
    category: 'Skincare',
    description: 'Water-gel moisturiser with hyaluronic acid that absorbs instantly. Oil-free formula provides intense hydration without clogging pores. Perfect for oily skin.',
    price: 27.99,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?w=400',
    stock: 65,
    rating: 4.5,
    skinType: ['Oily', 'Combination'],
    gender: 'Unisex',
    isFeatured: false
  },

  // ── SUNSCREEN ──
  {
    name: 'Cancer Council SPF 50+ Sunscreen',
    brand: 'Cancer Council',
    category: 'Sunscreen',
    description: 'Australia\'s most trusted sunscreen. Broad spectrum UVA/UVB protection. Water resistant, non-greasy formula. Essential for the Australian sun.',
    price: 14.99,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?w=400',
    stock: 150,
    rating: 4.9,
    skinType: ['All'],
    gender: 'Unisex',
    isFeatured: true
  },
  {
    name: 'Sunsense Daily Face SPF 50+',
    brand: 'Sunsense',
    category: 'Sunscreen',
    description: 'Lightweight daily face sunscreen that doubles as a moisturiser. Invisible finish, no white cast. Suitable for sensitive and acne-prone skin.',
    price: 21.99,
    image: 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?w=400',
    stock: 80,
    rating: 4.6,
    skinType: ['Sensitive', 'Oily', 'Acne-Prone'],
    gender: 'Unisex',
    isFeatured: false
  },

  // ── MAKEUP ──
  {
    name: 'Maybelline Fit Me Foundation',
    brand: 'Maybelline',
    category: 'Makeup',
    description: 'Natural, shine-free finish foundation that matches your skin perfectly. Lightweight formula with SPF 18. Available in 40 shades for all skin tones.',
    price: 19.99,
    image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?w=400',
    stock: 85,
    rating: 4.4,
    skinType: ['Oily', 'Normal', 'Combination'],
    gender: 'Women',
    isFeatured: true
  },
  {
    name: 'MAC Ruby Woo Lipstick',
    brand: 'MAC',
    category: 'Makeup',
    description: 'Iconic retro matte lipstick in the ultimate classic red. Long-lasting, intensely pigmented formula. The most popular lipstick shade in the world.',
    price: 38.99,
    image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?w=400',
    stock: 45,
    rating: 4.8,
    skinType: ['All'],
    gender: 'Women',
    isFeatured: true
  },
  {
    name: 'Maybelline Sky High Mascara',
    brand: 'Maybelline',
    category: 'Makeup',
    description: 'Limitless length and lift mascara. Telescoping brush reaches every lash. Buildable, flake-free formula. Makes lashes look dramatically longer.',
    price: 17.99,
    image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?w=400',
    stock: 95,
    rating: 4.6,
    skinType: ['All'],
    gender: 'Women',
    isFeatured: false
  },

  // ── FRAGRANCE ──
  {
    name: 'Chanel Chance Eau Tendre',
    brand: 'Chanel',
    category: 'Fragrance',
    description: 'A fresh floral fragrance with notes of grapefruit, quince, and jasmine. Light, romantic and feminine. The perfect everyday women\'s fragrance.',
    price: 149.99,
    image: 'https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?w=400',
    stock: 25,
    rating: 4.9,
    skinType: ['All'],
    gender: 'Women',
    isFeatured: true
  },
  {
    name: 'Dior Sauvage Eau de Parfum',
    brand: 'Dior',
    category: 'Fragrance',
    description: 'A powerful, noble and wild masculine fragrance. Top notes of bergamot with woody, spicy base notes of sandalwood and amber. The iconic men\'s scent.',
    price: 159.99,
    image: 'https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?w=400',
    stock: 20,
    rating: 4.9,
    skinType: ['All'],
    gender: 'Men',
    isFeatured: true
  },
  {
    name: 'Acqua di Gio Men\'s Cologne',
    brand: 'Giorgio Armani',
    category: 'Fragrance',
    description: 'Inspired by the Mediterranean sea. Fresh, aquatic notes of sea breeze, citrus and wood. The world\'s best-selling men\'s fragrance.',
    price: 129.99,
    image: 'https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?w=400',
    stock: 30,
    rating: 4.8,
    skinType: ['All'],
    gender: 'Men',
    isFeatured: false
  },

  // ── HAIRCARE ──
  {
    name: 'Pantene Pro-V Smooth & Sleek',
    brand: 'Pantene',
    category: 'Haircare',
    description: 'Pro-vitamin formula that smooths frizzy hair and adds shine. Sulphate-free for colour-treated hair. Leaves hair silky and manageable for 48 hours.',
    price: 12.99,
    image: 'https://images.pexels.com/photos/3737574/pexels-photo-3737574.jpeg?w=400',
    stock: 110,
    rating: 4.3,
    skinType: ['All'],
    gender: 'Women',
    isFeatured: false
  },
  {
    name: 'Head & Shoulders Classic Clean',
    brand: 'Head & Shoulders',
    category: 'Haircare',
    description: 'Clinically proven anti-dandruff shampoo. Removes dandruff flakes and prevents recurrence. Leaves hair clean, fresh and healthy-looking.',
    price: 10.99,
    image: 'https://images.pexels.com/photos/3737574/pexels-photo-3737574.jpeg?w=400',
    stock: 130,
    rating: 4.4,
    skinType: ['All'],
    gender: 'Men',
    isFeatured: false
  },

  // ── BODY CARE ──
  {
    name: 'Dove Deep Moisture Body Wash',
    brand: 'Dove',
    category: 'Body Care',
    description: 'Nourishing body wash with NutriumMoisture technology. Leaves skin softer and smoother after just one shower. Gentle enough for sensitive skin.',
    price: 8.99,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?w=400',
    stock: 140,
    rating: 4.5,
    skinType: ['Dry', 'Sensitive'],
    gender: 'Women',
    isFeatured: false
  },
  {
    name: 'Nivea Men Body Lotion',
    brand: 'Nivea',
    category: 'Body Care',
    description: 'Fast-absorbing, non-greasy body lotion specially formulated for men\'s skin. 48-hour moisture with pro-vitamins. Energising fresh scent.',
    price: 9.99,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?w=400',
    stock: 100,
    rating: 4.3,
    skinType: ['Normal', 'Dry'],
    gender: 'Men',
    isFeatured: false
  },
];

export default products;