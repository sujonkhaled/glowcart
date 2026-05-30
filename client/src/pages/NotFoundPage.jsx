import { Link, useNavigate } from 'react-router-dom';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '85vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #fdf6f0, #fce7f3)',
      padding: '40px 20px'
    }}>
      <div style={{ textAlign: 'center', maxWidth: 500 }}>
        <div style={{ fontSize: '6rem', marginBottom: 20 }}>🌸</div>
        <h1 style={{ fontSize: '5rem', fontWeight: 900, color: '#e11d74', marginBottom: 10, lineHeight: 1 }}>
          404
        </h1>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1a1a2e', marginBottom: 15 }}>
          Page Not Found
        </h2>
        <p style={{ color: '#6b7280', marginBottom: 40, fontSize: '1.05rem', lineHeight: 1.8 }}>
          Oops! The page you're looking for doesn't exist. It may have been moved or deleted.
        </p>
        <div style={{ display: 'flex', gap: 15, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate(-1)}
            style={{
              background: 'white', border: '2px solid #e11d74',
              color: '#e11d74', padding: '12px 28px', borderRadius: 8,
              cursor: 'pointer', fontWeight: 700, fontSize: '0.95rem'
            }}>
            ← Go Back
          </button>
          <Link to="/">
            <button className="btn-primary" style={{ padding: '12px 28px', fontSize: '0.95rem' }}>
              🏠 Go Home
            </button>
          </Link>
          <Link to="/products">
            <button style={{
              background: '#1a1a2e', color: 'white',
              border: 'none', padding: '12px 28px', borderRadius: 8,
              cursor: 'pointer', fontWeight: 700, fontSize: '0.95rem'
            }}>
              🛍️ Shop Products
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;