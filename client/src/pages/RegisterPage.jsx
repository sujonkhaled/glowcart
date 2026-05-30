import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const { data } = await registerUser({ name, email, password });
      login(data);
      navigate('/');
    } catch {
      setError('Registration failed. Email may already be in use.');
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
          🌸 Create Account
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: 30 }}>
          Join GlowCart today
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
            type="text" placeholder="Full name"
            value={name} onChange={e => setName(e.target.value)}
            style={{
              padding: '12px 16px', borderRadius: 10,
              border: '1px solid #e5e7eb', outline: 'none', fontSize: '1rem'
            }}
          />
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
            Create Account
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: 20, color: '#6b7280' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#e11d74', fontWeight: 600 }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;