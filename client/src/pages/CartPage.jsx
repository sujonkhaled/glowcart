import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

function CartPage() {
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCart();

  if (cartItems.length === 0) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <div style={{ fontSize: '4rem', marginBottom: 20 }}>🛒</div>
      <h2 style={{ marginBottom: 10 }}>Your cart is empty</h2>
      <p style={{ color: '#6b7280', marginBottom: 30 }}>
        Add some products to get started!
      </p>
      <Link to="/products">
        <button className="btn-primary">Shop Now</button>
      </Link>
    </div>
  );

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 30 }}>
        Your Cart
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 30 }}>

        {/* Cart Items */}
        <div>
          {cartItems.map(item => (
            <div key={item._id} style={{
              display: 'flex', gap: 20, padding: '20px 0',
              borderBottom: '1px solid #f3f4f6', alignItems: 'center'
            }}>
              <img src={item.image} alt={item.name} style={{
                width: 80, height: 80, objectFit: 'cover', borderRadius: 10
              }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: 4 }}>{item.name}</h3>
                <p style={{ color: '#e11d74', fontWeight: 700 }}>${item.price}</p>
              </div>

              {/* Quantity Controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button onClick={() => updateQty(item._id, item.qty - 1)}
                  style={{
                    width: 30, height: 30, border: '1px solid #e5e7eb',
                    borderRadius: 5, cursor: 'pointer', background: 'white',
                    fontSize: '1rem'
                  }}>-</button>
                <span style={{ fontWeight: 600 }}>{item.qty}</span>
                <button onClick={() => updateQty(item._id, item.qty + 1)}
                  style={{
                    width: 30, height: 30, border: '1px solid #e5e7eb',
                    borderRadius: 5, cursor: 'pointer', background: 'white',
                    fontSize: '1rem'
                  }}>+</button>
              </div>

              {/* Subtotal */}
              <p style={{ fontWeight: 700, minWidth: 70, textAlign: 'right' }}>
                ${(item.price * item.qty).toFixed(2)}
              </p>

              {/* Remove */}
              <button onClick={() => removeFromCart(item._id)}
                style={{
                  color: 'red', background: 'none',
                  border: 'none', cursor: 'pointer', fontSize: '1.2rem'
                }}>✕</button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="card" style={{ padding: 25, height: 'fit-content' }}>
          <h3 style={{ marginBottom: 20 }}>Order Summary</h3>
          <div style={{
            display: 'flex', justifyContent: 'space-between', marginBottom: 12
          }}>
            <span style={{ color: '#6b7280' }}>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', marginBottom: 20
          }}>
            <span style={{ color: '#6b7280' }}>Shipping</span>
            <span style={{ color: 'green' }}>Free</span>
          </div>
          <hr style={{ marginBottom: 20, borderColor: '#f3f4f6' }} />
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            fontWeight: 700, fontSize: '1.1rem', marginBottom: 25
          }}>
            <span>Total</span>
            <span style={{ color: '#e11d74' }}>${cartTotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout">
            <button className="btn-primary" style={{ width: '100%', padding: 14 }}>
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;