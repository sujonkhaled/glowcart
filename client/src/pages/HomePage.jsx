import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar, FiShield, FiTruck } from 'react-icons/fi';

function HomePage() {
  const categories = [
    { name: 'Skincare', emoji: '🧴', desc: 'Cleansers, serums & more', color: '#fdf6f0', border: '#fde8c0' },
    { name: 'Makeup', emoji: '💄', desc: 'Foundation, lips & eyes', color: '#fdf2f8', border: '#fce7f3' },
    { name: 'Sunscreen', emoji: '☀️', desc: 'SPF 50+ protection', color: '#fefce8', border: '#fef08a' },
    { name: 'Fragrance', emoji: '🌸', desc: "Men's & Women's scents", color: '#f0fdf4', border: '#bbf7d0' },
    { name: 'Haircare', emoji: '💆', desc: 'Shampoo & treatments', color: '#eff6ff', border: '#bfdbfe' },
    { name: 'Body Care', emoji: '🧼', desc: 'Lotions & body wash', color: '#f5f3ff', border: '#ddd6fe' },
  ];

  const features = [
    { icon: <FiTruck size={24} />, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: <FiShield size={24} />, title: '100% Authentic', desc: 'Genuine products only' },
    { icon: <FiStar size={24} />, title: 'Expert Advice', desc: 'Skin type recommendations' },
  ];

  const brands = ['CeraVe', 'Cetaphil', 'La Roche-Posay', 'The Ordinary', 'Neutrogena', 'Maybelline', 'MAC', 'Chanel', 'Dior', 'Cancer Council'];

  const footerShop = [
    { label: 'All Products', path: '/products' },
    { label: 'Skincare', path: '/products?category=Skincare' },
    { label: 'Makeup', path: '/products?category=Makeup' },
    { label: 'Fragrance', path: '/products?category=Fragrance' },
    { label: "Men's", path: '/products?category=Fragrance' },
    { label: "Women's", path: '/products?category=Makeup' },
  ];

  const footerHelp = [
    { label: 'Skin Advisor', path: '/skin-advisor' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'About Us', path: '/about' },
    { label: 'Shipping Info', path: '/contact' },
    { label: 'Returns', path: '/contact' },
  ];

  const footerAbout = [
    { label: 'Our Story', path: '/about' },
    { label: 'Authenticity', path: '/about' },
    { label: 'Sustainability', path: '/about' },
    { label: 'Skin Advisor', path: '/skin-advisor' },
    { label: 'Blog', path: '/contact' },
  ];

  return (
    <div style={{ background: '#fff' }}>

      {/* ── Hero Section ── */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        padding: '80px 40px',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 60, maxWidth: 1400, margin: '0 auto', alignItems: 'center'
        }}>
          <div>
            <span style={{
              background: '#e11d74', color: 'white', padding: '5px 14px',
              borderRadius: 20, fontSize: '0.8rem', fontWeight: 700,
              letterSpacing: 1, display: 'inline-block', marginBottom: 20
            }}>
              🌸 PREMIUM AUSTRALIAN BEAUTY
            </span>
            <h1 style={{
              fontSize: '3.5rem', fontWeight: 900, color: 'white',
              lineHeight: 1.15, marginBottom: 20
            }}>
              Discover Your<br />
              <span style={{ color: '#f9a8d4' }}>Perfect Glow</span>
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: 35, lineHeight: 1.7 }}>
              Shop authentic skincare, makeup and beauty products. Expert skin type recommendations to find what's right for you.
            </p>
            <div style={{ display: 'flex', gap: 15, flexWrap: 'wrap' }}>
              <Link to="/products">
                <button className="btn-primary" style={{
                  padding: '14px 32px', fontSize: '1rem',
                  display: 'flex', alignItems: 'center', gap: 8
                }}>
                  Shop Now <FiArrowRight />
                </button>
              </Link>
              <Link to="/skin-advisor">
                <button style={{
                  background: 'transparent',
                  border: '2px solid rgba(255,255,255,0.3)',
                  color: 'white', padding: '14px 32px', borderRadius: 8,
                  cursor: 'pointer', fontSize: '1rem', fontWeight: 600
                }}>
                  Find My Skin Type
                </button>
              </Link>
            </div>
          </div>

          {/* Hero Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              { num: '20+', label: 'Premium Products' },
              { num: '10+', label: 'Top Brands' },
              { num: '5', label: 'Skin Types Covered' },
              { num: '4.8★', label: 'Average Rating' },
            ].map(stat => (
              <div key={stat.label} style={{
                background: 'rgba(255,255,255,0.08)',
                borderRadius: 16, padding: '30px 20px', textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <p style={{ fontSize: '2.2rem', fontWeight: 900, color: '#f9a8d4', marginBottom: 5 }}>
                  {stat.num}
                </p>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Features Bar ── */}
      <div style={{ background: '#e11d74', padding: '20px 40px' }}>
        <div style={{
          maxWidth: 1400, margin: '0 auto',
          display: 'flex', justifyContent: 'center', gap: 80, flexWrap: 'wrap'
        }}>
          {features.map(f => (
            <div key={f.title} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'white' }}>
              {f.icon}
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{f.title}</p>
                <p style={{ fontSize: '0.8rem', opacity: 0.85 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Categories ── */}
      <div style={{ padding: '70px 40px', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 10 }}>
            Shop by Category
          </h2>
          <p style={{ color: '#6b7280' }}>Explore our curated beauty collections</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 20 }}>
          {categories.map(cat => (
            <Link to={`/products?category=${cat.name}`} key={cat.name}
              style={{ textDecoration: 'none' }}>
              <div style={{
                background: cat.color, border: `2px solid ${cat.border}`,
                borderRadius: 16, padding: '28px 15px', textAlign: 'center',
                cursor: 'pointer', transition: '0.3s'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '2.8rem', marginBottom: 10 }}>{cat.emoji}</div>
                <p style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: 4 }}>{cat.name}</p>
                <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Brands ── */}
      <div style={{ background: '#f9fafb', padding: '50px 40px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
          <p style={{
            color: '#9ca3af', fontSize: '0.85rem',
            fontWeight: 600, letterSpacing: 2, marginBottom: 30
          }}>
            TRUSTED BRANDS
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 15, justifyContent: 'center' }}>
            {brands.map(brand => (
              <Link key={brand} to={`/products?keyword=${brand}`}
                style={{ textDecoration: 'none' }}>
                <span style={{
                  background: 'white', border: '1.5px solid #e5e7eb',
                  padding: '10px 22px', borderRadius: 25,
                  fontSize: '0.9rem', fontWeight: 600, color: '#374151',
                  cursor: 'pointer', transition: '0.2s', display: 'block'
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#e11d74';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.borderColor = '#e11d74';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'white';
                    e.currentTarget.style.color = '#374151';
                    e.currentTarget.style.borderColor = '#e5e7eb';
                  }}
                >
                  {brand}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Skin Advisor CTA ── */}
      <div style={{
        background: 'linear-gradient(135deg, #fdf6f0, #fce7f3)',
        padding: '70px 40px', textAlign: 'center'
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <p style={{ fontSize: '2.5rem', marginBottom: 15 }}>🔬</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 15 }}>
            Not Sure What's Right For Your Skin?
          </h2>
          <p style={{ color: '#6b7280', marginBottom: 30, fontSize: '1.05rem' }}>
            Our Skin Type Advisor gives you dermatologist-level recommendations
            based on your skin type — oily, dry, sensitive, combination or normal.
          </p>
          <Link to="/skin-advisor">
            <button className="btn-primary" style={{ padding: '14px 36px', fontSize: '1rem' }}>
              Get My Skin Recommendations →
            </button>
          </Link>
        </div>
      </div>

      {/* ── Footer ── */}
      <div style={{ background: '#1a1a2e', color: 'white', padding: '60px 40px 30px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>

          {/* Footer Grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: 40, marginBottom: 50
          }}>

            {/* Brand Column */}
            <div>
              <h3 style={{ color: '#f9a8d4', fontSize: '1.5rem', fontWeight: 900, marginBottom: 15 }}>
                🌸 GlowCart
              </h3>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: 20 }}>
                Australia's premium beauty destination. Authentic products, expert advice, delivered to your door.
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                {['📘', '📸', '🐦', '▶️'].map(icon => (
                  <div key={icon} style={{
                    width: 38, height: 38, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'center', cursor: 'pointer', fontSize: '1rem'
                  }}>
                    {icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Shop Column */}
            <div>
              <h4 style={{ color: 'white', marginBottom: 20, fontWeight: 700, fontSize: '1rem' }}>
                Shop
              </h4>
              {footerShop.map(link => (
                <Link key={link.label} to={link.path} style={{
                  display: 'block', color: '#9ca3af', fontSize: '0.9rem',
                  marginBottom: 10, textDecoration: 'none', transition: '0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f9a8d4'}
                  onMouseLeave={e => e.currentTarget.style.color = '#9ca3af'}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Help Column */}
            <div>
              <h4 style={{ color: 'white', marginBottom: 20, fontWeight: 700, fontSize: '1rem' }}>
                Help
              </h4>
              {footerHelp.map(link => (
                <Link key={link.label} to={link.path} style={{
                  display: 'block', color: '#9ca3af', fontSize: '0.9rem',
                  marginBottom: 10, textDecoration: 'none', transition: '0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f9a8d4'}
                  onMouseLeave={e => e.currentTarget.style.color = '#9ca3af'}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* About Column */}
            <div>
              <h4 style={{ color: 'white', marginBottom: 20, fontWeight: 700, fontSize: '1rem' }}>
                About
              </h4>
              {footerAbout.map(link => (
                <Link key={link.label} to={link.path} style={{
                  display: 'block', color: '#9ca3af', fontSize: '0.9rem',
                  marginBottom: 10, textDecoration: 'none', transition: '0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f9a8d4'}
                  onMouseLeave={e => e.currentTarget.style.color = '#9ca3af'}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 25,
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', flexWrap: 'wrap', gap: 15
          }}>
            <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>
              © 2026 GlowCart. All rights reserved. 
            </p>
            <div style={{ display: 'flex', gap: 20 }}>
              {[
                { label: 'Privacy Policy', path: '/contact' },
                { label: 'Terms of Service', path: '/contact' },
                { label: 'Cookie Policy', path: '/contact' },
              ].map(link => (
                <Link key={link.label} to={link.path} style={{
                  color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none'
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f9a8d4'}
                  onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default HomePage;