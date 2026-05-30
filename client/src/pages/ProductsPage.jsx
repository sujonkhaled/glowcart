import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts } from '../services/api';
import { useCart } from '../context/CartContext';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState('');
  const { addToCart, cartItems } = useCart();

  // Update filters when URL params change
  useEffect(() => {
    setCategory(searchParams.get('category') || '');
    setKeyword(searchParams.get('keyword') || '');
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data } = await getProducts({ keyword, category, sort });
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };
    fetchProducts();
  }, [keyword, category, sort]);

  const isInCart = (id) => cartItems.some(item => item._id === id);

  return (
    <div style={{ background: '#fafafa', minHeight: '100vh' }}>

      {/* Page Header */}
      <div style={{
        background: 'linear-gradient(135deg, #fdf6f0, #fce7f3)',
        padding: '50px 20px', textAlign: 'center',
        borderBottom: '1px solid #fde8f0'
      }}>
        <p style={{
          color: '#e11d74', fontWeight: 600,
          letterSpacing: 2, marginBottom: 8, fontSize: '0.85rem'
        }}>
          🌸 PREMIUM AUSTRALIAN BEAUTY
        </p>
        <h1 style={{
          fontSize: '2.5rem', fontWeight: 800,
          color: '#1a1a2e', marginBottom: 10
        }}>
          {category ? `${category}` : 'All Products'}
        </h1>
        <p style={{ color: '#6b7280' }}>
          {loading ? 'Loading...' : `${products.length} products available`}
        </p>
      </div>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '40px 40px' }}>

        {/* Filters Bar */}
        <div style={{
          background: 'white', borderRadius: 16, padding: '20px 25px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          display: 'flex', gap: 15, marginBottom: 35,
          flexWrap: 'wrap', alignItems: 'center',
          border: '1px solid #f3f4f6'
        }}>

          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <FiSearch style={{
              position: 'absolute', left: 14,
              top: '50%', transform: 'translateY(-50%)',
              color: '#9ca3af', fontSize: '1rem'
            }} />
            <input
              placeholder="Search products, brands..."
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              style={{
                width: '100%', paddingLeft: 42,
                padding: '11px 16px 11px 42px',
                borderRadius: 8, border: '1.5px solid #e5e7eb',
                outline: 'none', fontSize: '0.95rem',
                boxSizing: 'border-box', background: '#f9fafb'
              }}
              onFocus={e => e.target.style.borderColor = '#e11d74'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {/* Category */}
          <select value={category} onChange={e => setCategory(e.target.value)}
            style={{
              padding: '11px 18px', borderRadius: 8,
              border: '1.5px solid #e5e7eb', outline: 'none',
              fontSize: '0.95rem', background: 'white',
              cursor: 'pointer', minWidth: 160
            }}>
            <option value="">All Categories</option>
            {['Skincare', 'Makeup', 'Haircare', 'Fragrance', 'Body Care', 'Sunscreen'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value)}
            style={{
              padding: '11px 18px', borderRadius: 8,
              border: '1.5px solid #e5e7eb', outline: 'none',
              fontSize: '0.95rem', background: 'white',
              cursor: 'pointer', minWidth: 180
            }}>
            <option value="">Sort by Price</option>
            <option value="low">💰 Price: Low to High</option>
            <option value="high">💎 Price: High to Low</option>
          </select>

          {/* Clear */}
          {(keyword || category || sort) && (
            <button
              onClick={() => { setKeyword(''); setCategory(''); setSort(''); }}
              style={{
                padding: '11px 18px', borderRadius: 8,
                border: '1.5px solid #e11d74', background: 'white',
                color: '#e11d74', cursor: 'pointer',
                fontSize: '0.9rem', fontWeight: 600
              }}>
              ✕ Clear All
            </button>
          )}
        </div>

        {/* Category Quick Tabs */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 30, flexWrap: 'wrap' }}>
          {[
            { label: 'All', value: '', emoji: '🛍️' },
            { label: 'Skincare', value: 'Skincare', emoji: '🧴' },
            { label: 'Makeup', value: 'Makeup', emoji: '💄' },
            { label: 'Sunscreen', value: 'Sunscreen', emoji: '☀️' },
            { label: 'Fragrance', value: 'Fragrance', emoji: '🌸' },
            { label: 'Haircare', value: 'Haircare', emoji: '💆' },
            { label: 'Body Care', value: 'Body Care', emoji: '🧼' },
          ].map(tab => (
            <button key={tab.value} onClick={() => setCategory(tab.value)}
              style={{
                padding: '8px 18px', borderRadius: 25, cursor: 'pointer',
                fontWeight: 600, fontSize: '0.85rem', transition: '0.2s',
                background: category === tab.value ? '#e11d74' : 'white',
                color: category === tab.value ? 'white' : '#6b7280',
                border: category === tab.value
                  ? '2px solid #e11d74' : '2px solid #e5e7eb',
              }}>
              {tab.emoji} {tab.label}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '3rem', marginBottom: 15 }}>🌸</div>
            <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <div style={{ fontSize: '3rem', marginBottom: 15 }}>🔍</div>
            <h3 style={{ marginBottom: 10 }}>No products found</h3>
            <p style={{ color: '#6b7280', marginBottom: 20 }}>
              Try a different search or category
            </p>
            <button
              onClick={() => { setKeyword(''); setCategory(''); setSort(''); }}
              className="btn-primary">
              Show All Products
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 25
          }}>
            {products.map(product => (
              <div key={product._id} style={{
                background: 'white', borderRadius: 16,
                overflow: 'hidden', transition: 'all 0.3s',
                boxShadow: '0 2px 15px rgba(0,0,0,0.07)',
                border: '1px solid #f3f4f6'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {/* Image */}
                <Link to={`/products/${product._id}`} style={{ textDecoration: 'none' }}>
                  <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                    <img src={product.image} alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.4s' }}
                      onError={e => {
                        e.target.src = 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?w=400';
                      }}
                    />
                    {/* Badges */}
                    <div style={{
                      position: 'absolute', top: 12, left: 12,
                      display: 'flex', flexDirection: 'column', gap: 5
                    }}>
                      {product.isFeatured && (
                        <span style={{
                          background: '#e11d74', color: 'white',
                          padding: '3px 10px', borderRadius: 20,
                          fontSize: '0.7rem', fontWeight: 700
                        }}>⭐ FEATURED</span>
                      )}
                      {product.gender && product.gender !== 'Unisex' && (
                        <span style={{
                          background: product.gender === 'Men' ? '#1a1a2e' : '#f9a8d4',
                          color: product.gender === 'Men' ? 'white' : '#9d174d',
                          padding: '3px 10px', borderRadius: 20,
                          fontSize: '0.7rem', fontWeight: 700
                        }}>
                          {product.gender === 'Men' ? '👨 MEN' : '👩 WOMEN'}
                        </span>
                      )}
                    </div>
                    {/* Rating */}
                    <div style={{
                      position: 'absolute', bottom: 10, right: 10,
                      background: 'rgba(0,0,0,0.6)', color: 'white',
                      padding: '3px 8px', borderRadius: 10,
                      fontSize: '0.8rem', fontWeight: 600
                    }}>
                      ⭐ {product.rating}
                    </div>
                  </div>
                </Link>

                {/* Info */}
                <div style={{ padding: '18px' }}>
                  <p style={{
                    color: '#e11d74', fontSize: '0.75rem', fontWeight: 700,
                    marginBottom: 5, textTransform: 'uppercase', letterSpacing: 1
                  }}>
                    {product.category} · {product.brand}
                  </p>
                  <Link to={`/products/${product._id}`}
                    style={{ textDecoration: 'none', color: '#1a1a2e' }}>
                    <h3 style={{
                      marginBottom: 8, fontSize: '1rem',
                      fontWeight: 700, lineHeight: 1.3
                    }}>
                      {product.name}
                    </h3>
                  </Link>

                  {/* Skin Type Tags */}
                  {product.skinType && product.skinType.length > 0 && (
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 12 }}>
                      {product.skinType.slice(0, 2).map(type => (
                        <span key={type} style={{
                          background: '#fdf6f0', color: '#d4a942',
                          padding: '2px 8px', borderRadius: 10,
                          fontSize: '0.7rem', fontWeight: 600,
                          border: '1px solid #fde8c0'
                        }}>
                          {type}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Price & Cart */}
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', marginTop: 5
                  }}>
                    <span style={{
                      fontWeight: 800, fontSize: '1.2rem', color: '#e11d74'
                    }}>
                      ${product.price}
                    </span>
                    <button onClick={() => addToCart(product)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '9px 16px', borderRadius: 8, cursor: 'pointer',
                        fontWeight: 600, fontSize: '0.85rem', transition: '0.2s',
                        background: isInCart(product._id) ? '#dcfce7' : '#e11d74',
                        color: isInCart(product._id) ? '#16a34a' : 'white',
                        border: isInCart(product._id) ? '2px solid #16a34a' : 'none'
                      }}>
                      <FiShoppingCart size={14} />
                      {isInCart(product._id) ? 'Added ✓' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductsPage;