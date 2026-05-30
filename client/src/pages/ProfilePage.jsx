import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { FiUser, FiMail, FiShield } from 'react-icons/fi';

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div style={{ background: '#fdf6f0', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>

        {/* Profile Header */}
        <div className="card" style={{ padding: '40px', textAlign: 'center', marginBottom: 25 }}>
          <div style={{
            width: 90, height: 90, borderRadius: '50%',
            background: 'linear-gradient(135deg, #e11d74, #f9a8d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', fontSize: '2.5rem'
          }}>
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 5 }}>{user.name}</h2>
          <span style={{
            background: user.role === 'admin' ? '#1a1a2e' : '#fce7f3',
            color: user.role === 'admin' ? 'white' : '#e11d74',
            padding: '4px 14px', borderRadius: 20,
            fontSize: '0.8rem', fontWeight: 700
          }}>
            {user.role === 'admin' ? '👑 Admin' : '🌸 Member'}
          </span>
        </div>

        {/* User Details */}
        <div className="card" style={{ padding: '30px', marginBottom: 25 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 20, fontSize: '1.1rem' }}>
            Account Details
          </h3>

          {[
            { icon: <FiUser />, label: 'Full Name', value: user.name },
            { icon: <FiMail />, label: 'Email Address', value: user.email },
            { icon: <FiShield />, label: 'Account Role', value: user.role },
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: 15,
              padding: '15px 0', borderBottom: '1px solid #f3f4f6'
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: '#fce7f3', display: 'flex',
                alignItems: 'center', justifyContent: 'center', color: '#e11d74'
              }}>
                {item.icon}
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginBottom: 2 }}>{item.label}</p>
                <p style={{ fontWeight: 600, color: '#1a1a2e' }}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="card" style={{ padding: '25px' }}>
          <button
            onClick={logout}
            style={{
              width: '100%', padding: '14px',
              background: '#fff1f2', color: '#e11d74',
              border: '2px solid #fecdd3', borderRadius: 10,
              cursor: 'pointer', fontWeight: 700, fontSize: '1rem'
            }}>
            🚪 Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProfilePage;