import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct } from '../services/api';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiArrowLeft, FiStar, FiShield, FiTruck, FiRefreshCw } from 'react-icons/fi';

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProduct(id);
        setProduct(data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <div style={{ fontSize: '3rem', marginBottom: 15 }}>🌸</div>
      <p style={{ color: '#6b7280' }}>Loading product...</p>
    </div>
  );

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <div style={{ fontSize: '3rem', marginBottom: 15 }}>😕</div>
      <h2>Product not found</h2>
      <button className="btn-primary" style={{ marginTop: 20 }}
        onClick={() => navigate('/products')}>
        Back to Products
      </button>
    </div>
  );

  return (
    <div style={{ background: '#fafafa', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '40px 40px' }}>

        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 30, fontSize: '0.9rem' }}>
          <button onClick={() => navigate('/')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>
            Home
          </button>
          <span style={{ color: '#9ca3af' }}>›</span>
          <button onClick={() => navigate('/products')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>
            Products
          </button>
          <span style={{ color: '#9ca3af' }}>›</span>
          <button onClick={() => navigate(`/products?category=${product.category}`)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}>
            {product.category}
          </button>
          <span style={{ color: '#9ca3af' }}>›</span>
          <span style={{ color: '#1a1a2e', fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, marginBottom: 60 }}>

          {/* Left — Image */}
          <div>
            <div style={{
              background: 'white', borderRadius: 20,
              overflow: 'hidden', boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
              position: 'relative'
            }}>
              <img src={product.image} alt={product.name}
                style={{ width: '100%', height: 500, objectFit: 'cover' }}
                onError={e => {
                  e.target.src = 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?w=400';
                }}
              />
              {/* Badges */}
              <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {product.isFeatured && (
                  <span style={{
                    background: '#e11d74', color: 'white',
                    padding: '5px 14px', borderRadius: 20,
                    fontSize: '0.8rem', fontWeight: 700
                  }}>⭐ FEATURED</span>
                )}
                {product.gender && product.gender !== 'Unisex' && (
                  <span style={{
                    background: product.gender === 'Men' ? '#1a1a2e' : '#f9a8d4',
                    color: product.gender === 'Men' ? 'white' : '#9d174d',
                    padding: '5px 14px', borderRadius: 20,
                    fontSize: '0.8rem', fontWeight: 700
                  }}>
                    {product.gender === 'Men' ? '👨 MEN' : '👩 WOMEN'}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right — Details */}
          <div>
            {/* Category & Brand */}
            <p style={{ color: '#e11d74', fontWeight: 700, fontSize: '0.85rem', letterSpacing: 1, marginBottom: 8, textTransform: 'uppercase' }}>
              {product.category} · {product.brand}
            </p>

            {/* Name */}
            <h1 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#1a1a2e', marginBottom: 15, lineHeight: 1.2 }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <FiStar key={star}
                    size={18}
                    style={{
                      fill: star <= Math.round(product.rating) ? '#fbbf24' : 'none',
                      color: star <= Math.round(product.rating) ? '#fbbf24' : '#d1d5db'
                    }}
                  />
                ))}
              </div>
              <span style={{ fontWeight: 700, color: '#1a1a2e' }}>{product.rating}</span>
              <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>· Verified Reviews</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: 25 }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 900, color: '#e11d74' }}>
                ${product.price}
              </span>
              <span style={{ color: '#9ca3af', fontSize: '0.9rem', marginLeft: 10 }}>
                AUD · Inc. GST
              </span>
            </div>

            {/* Description */}
            <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: 25, fontSize: '1rem' }}>
              {product.description}
            </p>

            {/* Skin Type Tags */}
            {product.skinType && product.skinType.length > 0 && (
              <div style={{ marginBottom: 25 }}>
                <p style={{ fontWeight: 700, marginBottom: 10, color: '#374151' }}>
                  Best for Skin Type:
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {product.skinType.map(type => (
                    <span key={type} style={{
                      background: '#fdf6f0', color: '#d4a942',
                      padding: '6px 14px', borderRadius: 20,
                      fontSize: '0.85rem', fontWeight: 600,
                      border: '1.5px solid #fde8c0'
                    }}>
                      {type} Skin
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stock */}
            <div style={{ marginBottom: 25 }}>
              <span style={{
                background: product.stock > 0 ? '#dcfce7' : '#fee2e2',
                color: product.stock > 0 ? '#16a34a' : '#dc2626',
                padding: '5px 14px', borderRadius: 20,
                fontSize: '0.85rem', fontWeight: 700
              }}>
                {product.stock > 0 ? `✅ In Stock (${product.stock} left)` : '❌ Out of Stock'}
              </span>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: 25 }}>
              <p style={{ fontWeight: 700, marginBottom: 10, color: '#374151' }}>Quantity:</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  style={{
                    width: 40, height: 40, borderRadius: 8,
                    border: '1.5px solid #e5e7eb', background: 'white',
                    cursor: 'pointer', fontSize: '1.2rem', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>−</button>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, minWidth: 30, textAlign: 'center' }}>
                  {qty}
                </span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  style={{
                    width: 40, height: 40, borderRadius: 8,
                    border: '1.5px solid #e5e7eb', background: 'white',
                    cursor: 'pointer', fontSize: '1.2rem', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>+</button>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 15, marginBottom: 30 }}>
              <button onClick={handleAddToCart}
                disabled={product.stock === 0}
                style={{
                  flex: 2, padding: '16px 24px', borderRadius: 10,
                  border: 'none', cursor: 'pointer', fontWeight: 700,
                  fontSize: '1rem', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: 8, transition: '0.2s',
                  background: added ? '#16a34a' : '#e11d74',
                  color: 'white'
                }}>
                <FiShoppingCart size={18} />
                {added ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
              <button onClick={() => navigate('/products')}
                style={{
                  flex: 1, padding: '16px 24px', borderRadius: 10,
                  border: '1.5px solid #e5e7eb', background: 'white',
                  cursor: 'pointer', fontWeight: 600, fontSize: '1rem',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: 8, color: '#374151'
                }}>
                <FiArrowLeft size={16} /> Back
              </button>
            </div>

            {/* Trust Badges */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 15, background: '#f9fafb', borderRadius: 12, padding: 20
            }}>
              {[
                { icon: <FiTruck size={20} />, title: 'Free Delivery', desc: 'Orders over $50' },
                { icon: <FiShield size={20} />, title: '100% Authentic', desc: 'Genuine products' },
                { icon: <FiRefreshCw size={20} />, title: 'Easy Returns', desc: '30-day returns' },
              ].map(badge => (
                <div key={badge.title} style={{ textAlign: 'center' }}>
                  <div style={{ color: '#e11d74', marginBottom: 6, display: 'flex', justifyContent: 'center' }}>
                    {badge.icon}
                  </div>
                  <p style={{ fontWeight: 700, fontSize: '0.8rem', color: '#1a1a2e' }}>{badge.title}</p>
                  <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{badge.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;