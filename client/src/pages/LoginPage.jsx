import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const { data } = await loginUser({ email, password });
      login(data);
      navigate('/');
    } catch {
      setError('Invalid email or password');
    }
  };

  return (
    <div style={{
      minHeight: '80vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: '#fdf6f0'
    }}>
      <div className="card" style={{ padding: '40px', width: '100%', maxWidth: 400 }}>
        <h2 style={{
          textAlign: 'center', marginBottom: 8,
          color: '#e11d74', fontSize: '1.8rem'
        }}>
          🌸 Welcome Back
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: 30 }}>
          Login to your GlowCart account
        </p>

        {error && (
          <p style={{
            color: 'red', textAlign: 'center',
            marginBottom: 15, background: '#fef2f2',
            padding: '10px', borderRadius: 8
          }}>
            {error}
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <input
            type="email" placeholder="Email address"
            value={email} onChange={e => setEmail(e.target.value)}
            style={{
              padding: '12px 16px', borderRadius: 10,
              border: '1px solid #e5e7eb', outline: 'none', fontSize: '1rem'
            }}
          />
          <input
            type="password" placeholder="Password"
            value={password} onChange={e => setPassword(e.target.value)}
            style={{
              padding: '12px 16px', borderRadius: 10,
              border: '1px solid #e5e7eb', outline: 'none', fontSize: '1rem'
            }}
          />
          <button className="btn-primary"
            onClick={handleSubmit}
            style={{ padding: '14px', fontSize: '1rem' }}>
            Login
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: 20, color: '#6b7280' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#e11d74', fontWeight: 600 }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;