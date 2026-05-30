import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiSearch } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/products?keyword=${search}`);
    }
  };

  return (
    <header style={{ background: 'white', borderBottom: '1px solid #f3f4f6', position: 'sticky', top: 0, zIndex: 1000 }}>

      {/* Top Bar */}
      <div style={{ background: '#1a1a2e', color: 'white', textAlign: 'center', padding: '8px', fontSize: '0.8rem' }}>
        🚚 Free shipping on orders over $50 · Australia Wide Delivery
      </div>

      {/* Main Navbar */}
      <div style={{ padding: '16px 40px', display: 'flex', alignItems: 'center', gap: 30, maxWidth: 1400, margin: '0 auto' }}>

        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '1.8rem' }}>🌸</span>
            <div>
              <h1 style={{ color: '#e11d74', fontSize: '1.5rem', fontWeight: 900, lineHeight: 1 }}>GlowCart</h1>
              <p style={{ fontSize: '0.65rem', color: '#9ca3af', letterSpacing: 1 }}>PREMIUM BEAUTY</p>
            </div>
          </div>
        </Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: '0.95rem' }}>
  About
</Link>
<Link to="/contact" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: '0.95rem' }}>
  Contact
</Link>

        {/* Search Bar */}
        <div style={{ flex: 1, position: 'relative', maxWidth: 500 }}>
          <FiSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '1rem' }} />
          <input
            placeholder="Search products, brands, skin type..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            style={{
              width: '100%', padding: '11px 16px 11px 42px',
              borderRadius: 8, border: '1.5px solid #e5e7eb',
              outline: 'none', fontSize: '0.9rem', background: '#f9fafb',
              boxSizing: 'border-box'
            }}
            onFocus={e => e.target.style.borderColor = '#e11d74'}
            onBlur={e => e.target.style.borderColor = '#e5e7eb'}
          />
        </div>

        {/* Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 25, flexShrink: 0 }}>
          <Link to="/products" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: '0.95rem' }}>
            Products
          </Link>
          <Link to="/skin-advisor" style={{ textDecoration: 'none', color: '#374151', fontWeight: 500, fontSize: '0.95rem' }}>
            Skin Advisor
          </Link>

          {/* Cart Icon */}
          <Link to="/cart" style={{ textDecoration: 'none', color: '#374151', position: 'relative' }}>
            <FiShoppingCart size={22} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: -8, right: -8,
                background: '#e11d74', color: 'white',
                borderRadius: '50%', width: 18, height: 18,
                fontSize: '0.7rem', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontWeight: 700
              }}>{cartCount}</span>
            )}
          </Link>

          {/* Auth */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
              <Link to="/profile" style={{ textDecoration: 'none', color: '#374151' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: '#fce7f3', display: 'flex',
                    alignItems: 'center', justifyContent: 'center'
                  }}>
                    <FiUser size={16} color="#e11d74" />
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                    {user.name?.split(' ')[0]}
                  </span>
                </div>
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={{
                  textDecoration: 'none', background: '#1a1a2e',
                  color: 'white', padding: '6px 14px',
                  borderRadius: 6, fontSize: '0.85rem', fontWeight: 600
                }}>Admin</Link>
              )}
              <button onClick={logout} style={{
                background: 'none', border: '1.5px solid #e5e7eb',
                padding: '7px 16px', borderRadius: 8, cursor: 'pointer',
                fontSize: '0.85rem', fontWeight: 500, color: '#6b7280'
              }}>Logout</button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/login">
                <button style={{
                  background: 'none', border: '1.5px solid #e5e7eb',
                  padding: '8px 18px', borderRadius: 8, cursor: 'pointer',
                  fontSize: '0.9rem', fontWeight: 600, color: '#374151'
                }}>Login</button>
              </Link>
              <Link to="/register">
                <button className="btn-primary" style={{ padding: '8px 18px' }}>
                  Register
                </button>
              </Link>
            </div>
          )}
        </nav>
      </div>

      {/* Category Nav Bar */}
      <div style={{ borderTop: '1px solid #f3f4f6', background: '#fafafa' }}>
        <div style={{
          maxWidth: 1400, margin: '0 auto',
          padding: '0 40px', display: 'flex',
          gap: 0, overflowX: 'auto'
        }}>
          {[
            { label: 'All Products', path: '/products', emoji: '🛍️' },
            { label: 'Skincare', path: '/products?category=Skincare', emoji: '🧴' },
            { label: 'Makeup', path: '/products?category=Makeup', emoji: '💄' },
            { label: 'Sunscreen', path: '/products?category=Sunscreen', emoji: '☀️' },
            { label: 'Fragrance', path: '/products?category=Fragrance', emoji: '🌸' },
            { label: 'Haircare', path: '/products?category=Haircare', emoji: '💆' },
            { label: 'Body Care', path: '/products?category=Body Care', emoji: '🧼' },
            { label: "Men's", path: '/products?category=Fragrance&gender=Men', emoji: '👨' },
            { label: "Women's", path: '/products?category=Makeup&gender=Women', emoji: '👩' },
            { label: 'Skin Advisor', path: '/skin-advisor', emoji: '🔬' },
          ].map(item => (
            <Link
              key={item.label}
              to={item.path}
              style={{
                textDecoration: 'none', color: '#374151',
                padding: '11px 16px', fontSize: '0.85rem',
                fontWeight: 500, whiteSpace: 'nowrap',
                borderBottom: '2px solid transparent',
                transition: '0.2s', display: 'flex',
                alignItems: 'center', gap: 5
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#e11d74';
                e.currentTarget.style.borderBottomColor = '#e11d74';
                e.currentTarget.style.background = '#fdf2f8';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '#374151';
                e.currentTarget.style.borderBottomColor = 'transparent';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {item.emoji} {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Navbar;