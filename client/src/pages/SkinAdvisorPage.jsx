function SkinAdvisorPage() {
  const skinTypes = [
    {
      type: 'Oily Skin',
      emoji: '✨',
      color: '#fef9c3',
      border: '#fbbf24',
      signs: ['Shiny appearance by midday', 'Enlarged pores', 'Prone to blackheads', 'Makeup slides off'],
      avoid: ['Heavy creams', 'Coconut oil', 'Alcohol-based toners'],
      recommended: [
        { name: 'CeraVe Foaming Facial Cleanser', reason: 'Removes excess oil without over-drying' },
        { name: 'The Ordinary Niacinamide 10%', reason: 'Controls sebum and minimises pores' },
        { name: 'Neutrogena Hydro Boost Gel', reason: 'Oil-free hydration that won\'t clog pores' },
        { name: 'Maybelline Fit Me Foundation', reason: 'Shine-free finish all day long' },
        { name: 'Sunsense Daily Face SPF 50+', reason: 'Lightweight, no white cast' },
      ]
    },
    {
      type: 'Dry Skin',
      emoji: '💧',
      color: '#eff6ff',
      border: '#60a5fa',
      signs: ['Feels tight after washing', 'Flaky or rough patches', 'Dull complexion', 'Fine lines more visible'],
      avoid: ['Foaming cleansers', 'Hot showers', 'Alcohol in products', 'Exfoliating too often'],
      recommended: [
        { name: 'CeraVe Moisturising Cream', reason: 'Repairs and strengthens dry skin barrier' },
        { name: 'Cetaphil Gentle Skin Cleanser', reason: 'Cleanses without stripping moisture' },
        { name: 'Vitamin C Brightening Serum', reason: 'Brightens and boosts hydration' },
        { name: 'La Roche-Posay Toleriane Cleanser', reason: 'Ultra-gentle for dry sensitive skin' },
        { name: 'Dove Deep Moisture Body Wash', reason: 'Nourishes dry skin in the shower' },
      ]
    },
    {
      type: 'Sensitive Skin',
      emoji: '🌸',
      color: '#fdf2f8',
      border: '#e11d74',
      signs: ['Redness or flushing', 'Reacts to new products', 'Burns or stings easily', 'Prone to rashes'],
      avoid: ['Fragrance', 'Harsh exfoliants', 'Essential oils', 'Sodium lauryl sulphate'],
      recommended: [
        { name: 'Cetaphil Gentle Skin Cleanser', reason: 'Dermatologist #1 choice for sensitive skin' },
        { name: 'Cetaphil Daily Hydrating Lotion', reason: 'Fragrance-free, hypoallergenic formula' },
        { name: 'La Roche-Posay Toleriane Cleanser', reason: 'Specifically designed for reactive skin' },
        { name: 'Cancer Council SPF 50+', reason: 'Broad protection without irritating ingredients' },
        { name: 'Dove Deep Moisture Body Wash', reason: 'Gentle enough for sensitive body skin' },
      ]
    },
    {
      type: 'Combination Skin',
      emoji: '⚖️',
      color: '#f0fdf4',
      border: '#34d399',
      signs: ['Oily T-zone (forehead, nose, chin)', 'Dry or normal cheeks', 'Occasional breakouts', 'Pores visible in T-zone only'],
      avoid: ['Very heavy creams on T-zone', 'Overly drying products on cheeks'],
      recommended: [
        { name: 'CeraVe Foaming Facial Cleanser', reason: 'Balances oily and dry zones effectively' },
        { name: 'The Ordinary Niacinamide 10%', reason: 'Balances oil in T-zone without drying cheeks' },
        { name: 'Cetaphil Daily Hydrating Lotion', reason: 'Lightweight hydration for all zones' },
        { name: 'Neutrogena Hydro Boost Gel', reason: 'Hydrates without adding oil to T-zone' },
        { name: 'Vitamin C Brightening Serum', reason: 'Evens skin tone across all zones' },
      ]
    },
    {
      type: 'Normal Skin',
      emoji: '🌟',
      color: '#fdf6f0',
      border: '#d4a942',
      signs: ['Balanced — not too oily or dry', 'Small pores', 'Even skin tone', 'Rarely breaks out'],
      avoid: ['Over-cleansing', 'Skipping moisturiser', 'Skipping SPF'],
      recommended: [
        { name: 'CeraVe Moisturising Cream', reason: 'Maintains healthy skin barrier' },
        { name: 'Vitamin C Brightening Serum', reason: 'Keeps skin glowing and youthful' },
        { name: 'Cancer Council SPF 50+', reason: 'Daily sun protection is essential' },
        { name: 'Maybelline Fit Me Foundation', reason: 'Natural finish that works with normal skin' },
        { name: 'Pantene Pro-V Smooth & Sleek', reason: 'Maintains healthy hair alongside skincare' },
      ]
    },
  ];

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #fdf6f0, #fce7f3)',
        padding: '60px 20px', textAlign: 'center'
      }}>
        <p style={{ color: '#e11d74', fontWeight: 600, letterSpacing: 2, marginBottom: 8 }}>
          🔬 DERMATOLOGIST KNOWLEDGE
        </p>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1a1a2e', marginBottom: 15 }}>
          Skin Type Advisor
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: 550, margin: '0 auto' }}>
          Find the perfect products for your skin type. Our expert guide recommends
          the best Australian skincare products based on your unique skin needs.
        </p>
      </div>

      {/* Skin Type Cards */}
      <div className="container" style={{ padding: '60px 20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {skinTypes.map(skin => (
            <div key={skin.type} style={{
              border: `2px solid ${skin.border}`,
              borderRadius: 20, overflow: 'hidden',
              background: skin.color
            }}>
              {/* Header */}
              <div style={{
                padding: '25px 30px', borderBottom: `1px solid ${skin.border}`,
                display: 'flex', alignItems: 'center', gap: 15
              }}>
                <span style={{ fontSize: '2.5rem' }}>{skin.emoji}</span>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1a1a2e' }}>
                  {skin.type}
                </h2>
              </div>

              <div style={{
                padding: '25px 30px',
                display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: 30
              }}>
                {/* Signs */}
                <div>
                  <h3 style={{ fontWeight: 700, marginBottom: 12, color: '#1a1a2e' }}>
                    🔍 Signs You Have This Skin
                  </h3>
                  <ul style={{ paddingLeft: 20 }}>
                    {skin.signs.map(sign => (
                      <li key={sign} style={{ marginBottom: 8, color: '#374151' }}>{sign}</li>
                    ))}
                  </ul>
                </div>

                {/* Avoid */}
                <div>
                  <h3 style={{ fontWeight: 700, marginBottom: 12, color: '#1a1a2e' }}>
                    ⚠️ Ingredients to Avoid
                  </h3>
                  <ul style={{ paddingLeft: 20 }}>
                    {skin.avoid.map(item => (
                      <li key={item} style={{ marginBottom: 8, color: '#374151' }}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Recommended */}
                <div>
                  <h3 style={{ fontWeight: 700, marginBottom: 12, color: '#1a1a2e' }}>
                    ✅ Recommended Products
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {skin.recommended.map(product => (
                      <div key={product.name} style={{
                        background: 'white', borderRadius: 10,
                        padding: '10px 15px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                      }}>
                        <p style={{ fontWeight: 600, color: '#e11d74', marginBottom: 2 }}>
                          {product.name}
                        </p>
                        <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                          {product.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkinAdvisorPage;