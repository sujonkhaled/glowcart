import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../services/api';
import { useNavigate } from 'react-router-dom';

function CheckoutPage() {
  const { cartItems, cartTotal, setCartItems } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [address, setAddress] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Australia',
    phone: ''
  });

  const [payment, setPayment] = useState('Credit Card');

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const orderData = {
        orderItems: cartItems.map(item => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          product: item._id
        })),
        shippingAddress: address,
        paymentMethod: payment,
        totalPrice: cartTotal
      };

      const { data } = await createOrder(orderData);
      setOrderId(data._id);
      setOrderPlaced(true);
      setCartItems([]);
    } catch (error) {
      alert('Error placing order. Please try again.');
    }
    setLoading(false);
  };

  // Order Success Screen
  if (orderPlaced) {
    return (
      <div style={{
        minHeight: '80vh', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        background: '#fdf6f0'
      }}>
        <div className="card" style={{ padding: '60px 40px', textAlign: 'center', maxWidth: 500 }}>
          <div style={{ fontSize: '4rem', marginBottom: 20 }}>🎉</div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1a1a2e', marginBottom: 10 }}>
            Order Placed!
          </h2>
          <p style={{ color: '#6b7280', marginBottom: 10 }}>
            Thank you for your order, <strong>{user?.name}</strong>!
          </p>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: 30 }}>
            Order ID: <span style={{ color: '#e11d74', fontWeight: 600 }}>#{orderId?.slice(-8).toUpperCase()}</span>
          </p>
          <div style={{
            background: '#f0fdf4', border: '1px solid #bbf7d0',
            borderRadius: 10, padding: '15px', marginBottom: 30
          }}>
            <p style={{ color: '#16a34a', fontWeight: 600 }}>
              ✅ Your order will be delivered within 3-5 business days
            </p>
          </div>
          <button className="btn-primary" style={{ width: '100%', padding: 14 }}
            onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#fafafa', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 30 }}>Checkout</h2>

        {/* Steps */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 40 }}>
          {['Shipping', 'Payment', 'Review'].map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 20px', borderRadius: 25,
                background: step === i + 1 ? '#e11d74' : step > i + 1 ? '#dcfce7' : '#f3f4f6',
                color: step === i + 1 ? 'white' : step > i + 1 ? '#16a34a' : '#9ca3af',
                fontWeight: 600, fontSize: '0.9rem'
              }}>
                <span>{step > i + 1 ? '✓' : i + 1}</span>
                <span>{s}</span>
              </div>
              {i < 2 && <div style={{ width: 30, height: 2, background: '#e5e7eb' }} />}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: 30 }}>

          {/* Left Side */}
          <div>

            {/* Step 1 — Shipping */}
            {step === 1 && (
              <div className="card" style={{ padding: 30 }}>
                <h3 style={{ fontWeight: 700, marginBottom: 25, fontSize: '1.2rem' }}>
                  📦 Shipping Address
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
                  {[
                    { label: 'Full Name', key: 'fullName', type: 'text', full: true },
                    { label: 'Phone Number', key: 'phone', type: 'tel', full: true },
                    { label: 'Street Address', key: 'address', type: 'text', full: true },
                    { label: 'City', key: 'city', type: 'text', full: false },
                    { label: 'Postal Code', key: 'postalCode', type: 'text', full: false },
                    { label: 'Country', key: 'country', type: 'text', full: true },
                  ].map(field => (
                    <div key={field.key} style={{ gridColumn: field.full ? 'span 2' : 'span 1' }}>
                      <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={address[field.key]}
                        onChange={e => setAddress({ ...address, [field.key]: e.target.value })}
                        style={{
                          width: '100%', padding: '11px 14px',
                          borderRadius: 8, border: '1.5px solid #e5e7eb',
                          outline: 'none', fontSize: '0.95rem',
                          boxSizing: 'border-box'
                        }}
                        onFocus={e => e.target.style.borderColor = '#e11d74'}
                        onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                      />
                    </div>
                  ))}
                </div>
                <button className="btn-primary"
                  style={{ width: '100%', padding: 14, marginTop: 25, fontSize: '1rem' }}
                  onClick={() => setStep(2)}>
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <div className="card" style={{ padding: 30 }}>
                <h3 style={{ fontWeight: 700, marginBottom: 25, fontSize: '1.2rem' }}>
                  💳 Payment Method
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
                  {[
                    { id: 'Credit Card', label: 'Credit / Debit Card', emoji: '💳', desc: 'Visa, Mastercard, Amex' },
                    { id: 'PayPal', label: 'PayPal', emoji: '🅿️', desc: 'Pay securely with PayPal' },
                    { id: 'AfterPay', label: 'Afterpay', emoji: '🛍️', desc: 'Buy now, pay later' },
                  ].map(method => (
                    <div key={method.id}
                      onClick={() => setPayment(method.id)}
                      style={{
                        border: `2px solid ${payment === method.id ? '#e11d74' : '#e5e7eb'}`,
                        borderRadius: 12, padding: '18px 20px', cursor: 'pointer',
                        background: payment === method.id ? '#fdf2f8' : 'white',
                        display: 'flex', alignItems: 'center', gap: 15, transition: '0.2s'
                      }}>
                      <span style={{ fontSize: '1.8rem' }}>{method.emoji}</span>
                      <div>
                        <p style={{ fontWeight: 700, color: '#1a1a2e' }}>{method.label}</p>
                        <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>{method.desc}</p>
                      </div>
                      {payment === method.id && (
                        <span style={{ marginLeft: 'auto', color: '#e11d74', fontWeight: 700 }}>✓</span>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 15, marginTop: 25 }}>
                  <button onClick={() => setStep(1)}
                    style={{
                      flex: 1, padding: 14, borderRadius: 8,
                      border: '2px solid #e5e7eb', background: 'white',
                      cursor: 'pointer', fontWeight: 600, color: '#374151'
                    }}>
                    ← Back
                  </button>
                  <button className="btn-primary"
                    style={{ flex: 2, padding: 14, fontSize: '1rem' }}
                    onClick={() => setStep(3)}>
                    Review Order →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 — Review */}
            {step === 3 && (
              <div className="card" style={{ padding: 30 }}>
                <h3 style={{ fontWeight: 700, marginBottom: 25, fontSize: '1.2rem' }}>
                  📋 Review Your Order
                </h3>

                {/* Shipping Summary */}
                <div style={{ background: '#f9fafb', borderRadius: 10, padding: 20, marginBottom: 20 }}>
                  <p style={{ fontWeight: 700, marginBottom: 10, color: '#374151' }}>📦 Shipping To:</p>
                  <p style={{ color: '#6b7280' }}>{address.fullName}</p>
                  <p style={{ color: '#6b7280' }}>{address.address}, {address.city} {address.postalCode}</p>
                  <p style={{ color: '#6b7280' }}>{address.country}</p>
                  <p style={{ color: '#6b7280' }}>📞 {address.phone}</p>
                </div>

                {/* Payment Summary */}
                <div style={{ background: '#f9fafb', borderRadius: 10, padding: 20, marginBottom: 20 }}>
                  <p style={{ fontWeight: 700, marginBottom: 5, color: '#374151' }}>💳 Payment:</p>
                  <p style={{ color: '#6b7280' }}>{payment}</p>
                </div>

                {/* Items */}
                <div style={{ marginBottom: 20 }}>
                  <p style={{ fontWeight: 700, marginBottom: 15, color: '#374151' }}>🛍️ Items:</p>
                  {cartItems.map(item => (
                    <div key={item._id} style={{
                      display: 'flex', gap: 15, alignItems: 'center',
                      padding: '12px 0', borderBottom: '1px solid #f3f4f6'
                    }}>
                      <img src={item.image} alt={item.name}
                        style={{ width: 55, height: 55, objectFit: 'cover', borderRadius: 8 }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 600 }}>{item.name}</p>
                        <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>Qty: {item.qty}</p>
                      </div>
                      <p style={{ fontWeight: 700, color: '#e11d74' }}>
                        ${(item.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 15 }}>
                  <button onClick={() => setStep(2)}
                    style={{
                      flex: 1, padding: 14, borderRadius: 8,
                      border: '2px solid #e5e7eb', background: 'white',
                      cursor: 'pointer', fontWeight: 600, color: '#374151'
                    }}>
                    ← Back
                  </button>
                  <button className="btn-primary"
                    style={{ flex: 2, padding: 14, fontSize: '1rem' }}
                    onClick={handlePlaceOrder}
                    disabled={loading}>
                    {loading ? 'Placing Order...' : '🎉 Place Order'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right — Order Summary */}
          <div className="card" style={{ padding: 25, height: 'fit-content' }}>
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Order Summary</h3>
            {cartItems.map(item => (
              <div key={item._id} style={{
                display: 'flex', justifyContent: 'space-between',
                marginBottom: 12, fontSize: '0.9rem'
              }}>
                <span style={{ color: '#374151' }}>{item.name} x{item.qty}</span>
                <span style={{ fontWeight: 600 }}>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
            <hr style={{ margin: '15px 0', borderColor: '#f3f4f6' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ color: '#6b7280' }}>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 15 }}>
              <span style={{ color: '#6b7280' }}>Shipping</span>
              <span style={{ color: 'green', fontWeight: 600 }}>Free</span>
            </div>
            <hr style={{ margin: '15px 0', borderColor: '#f3f4f6' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.15rem' }}>
              <span>Total</span>
              <span style={{ color: '#e11d74' }}>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;