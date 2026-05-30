import { Link } from 'react-router-dom';
import { FiHeart, FiShield, FiStar, FiUsers } from 'react-icons/fi';

function AboutPage() {
  const values = [
    { icon: <FiHeart size={28} />, title: 'Authenticity First', desc: 'Every product we sell is 100% genuine. We source directly from authorized Australian distributors and brand partners.' },
    { icon: <FiShield size={28} />, title: 'Skin Safety', desc: 'We only stock dermatologist-approved and clinically tested products. Your skin\'s health is our top priority.' },
    { icon: <FiStar size={28} />, title: 'Expert Curation', desc: 'Our beauty experts personally test and review every product before it joins our collection.' },
    { icon: <FiUsers size={28} />, title: 'Community Driven', desc: 'Built for Australians, by Australians. We understand local skin needs, climate, and lifestyle.' },
  ];

  const team = [
    { name: 'Khaled Mahmud Sujon', role: 'Founder & CEO', emoji: '👩‍💼', desc: '10 years experience in skincare.' },
    { name: 'Ms Sabiha Hossin', role: 'Head of Beauty', emoji: '💄', desc: 'Professional makeup artist and beauty blogger.' },
    { name: 'James Wilson', role: 'Men\'s Grooming Expert', emoji: '👨‍🔬', desc: 'Specialist in men\'s skincare and grooming products.' },
  ];

  const stats = [
    { num: '20+', label: 'Premium Products' },
    { num: '10+', label: 'Top Brands' },
    { num: '500+', label: 'Happy Customers' },
    { num: '4.8★', label: 'Average Rating' },
  ];

  return (
    <div style={{ background: '#fff' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
        padding: '80px 40px', textAlign: 'center', color: 'white'
      }}>
        <p style={{ color: '#f9a8d4', fontWeight: 600, letterSpacing: 2, marginBottom: 15, fontSize: '0.85rem' }}>
          🌸 OUR STORY
        </p>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: 20 }}>
          About GlowCart
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '1.1rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.8 }}>
          Australia's premium destination for authentic beauty products. We believe everyone deserves to feel confident in their own skin.
        </p>
      </div>

      {/* Stats */}
      <div style={{ background: '#e11d74', padding: '40px' }}>
        <div style={{
          maxWidth: 1000, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20
        }}>
          {stats.map(stat => (
            <div key={stat.label} style={{ textAlign: 'center', color: 'white' }}>
              <p style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: 5 }}>{stat.num}</p>
              <p style={{ opacity: 0.85, fontSize: '0.9rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '80px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <p style={{ color: '#e11d74', fontWeight: 700, letterSpacing: 2, marginBottom: 15, fontSize: '0.85rem' }}>
              HOW IT STARTED
            </p>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: 20, color: '#1a1a2e', lineHeight: 1.3 }}>
              Born from a Passion for Real Beauty
            </h2>
            <p style={{ color: '#4b5563', lineHeight: 1.9, marginBottom: 20, fontSize: '1.05rem' }}>
              GlowCart was founded in Melbourne, Australia with one simple mission — make premium, authentic beauty products accessible to everyone. We were tired of counterfeit products and overpriced beauty counters.
            </p>
            <p style={{ color: '#4b5563', lineHeight: 1.9, marginBottom: 30, fontSize: '1.05rem' }}>
              We partnered directly with brands like CeraVe, Cetaphil, La Roche-Posay, and Chanel to bring you guaranteed authentic products at fair prices, delivered right to your door across Australia.
            </p>
            <Link to="/products">
              <button className="btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
                Shop Our Collection →
              </button>
            </Link>
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #fdf6f0, #fce7f3)',
            borderRadius: 24, padding: '50px 40px', textAlign: 'center'
          }}>
            <div style={{ fontSize: '5rem', marginBottom: 20 }}>🌸</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1a1a2e', marginBottom: 15 }}>
              Our Promise to You
            </h3>
            <p style={{ color: '#6b7280', lineHeight: 1.8 }}>
              Every product is 100% authentic, dermatologist-approved, and carefully selected for Australian skin types and climate conditions.
            </p>
          </div>
        </div>
      </div>

      {/* Values */}
      <div style={{ background: '#f9fafb', padding: '80px 40px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: 15, color: '#1a1a2e' }}>
              Our Values
            </h2>
            <p style={{ color: '#6b7280', fontSize: '1.05rem' }}>
              What we stand for every single day
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30 }}>
            {values.map(value => (
              <div key={value.title} className="card" style={{ padding: '35px 25px', textAlign: 'center' }}>
                <div style={{
                  width: 65, height: 65, borderRadius: '50%',
                  background: '#fce7f3', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px', color: '#e11d74'
                }}>
                  {value.icon}
                </div>
                <h3 style={{ fontWeight: 800, marginBottom: 12, color: '#1a1a2e', fontSize: '1.05rem' }}>
                  {value.title}
                </h3>
                <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '80px 40px' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: 15, color: '#1a1a2e' }}>
            Meet Our Team
          </h2>
          <p style={{ color: '#6b7280', fontSize: '1.05rem' }}>
            The beauty experts behind GlowCart
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, maxWidth: 900, margin: '0 auto' }}>
          {team.map(member => (
            <div key={member.name} className="card" style={{ padding: '40px 25px', textAlign: 'center' }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'linear-gradient(135deg, #fce7f3, #fdf6f0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px', fontSize: '2.5rem'
              }}>
                {member.emoji}
              </div>
              <h3 style={{ fontWeight: 800, marginBottom: 5, color: '#1a1a2e' }}>{member.name}</h3>
              <p style={{ color: '#e11d74', fontWeight: 600, fontSize: '0.85rem', marginBottom: 12 }}>
                {member.role}
              </p>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.7 }}>{member.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: 'linear-gradient(135deg, #fdf6f0, #fce7f3)',
        padding: '80px 40px', textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: 15, color: '#1a1a2e' }}>
          Ready to Start Your Glow Journey?
        </h2>
        <p style={{ color: '#6b7280', marginBottom: 30, fontSize: '1.05rem' }}>
          Shop our curated collection of premium Australian beauty products.
        </p>
        <div style={{ display: 'flex', gap: 15, justifyContent: 'center' }}>
          <Link to="/products">
            <button className="btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
              Shop Now →
            </button>
          </Link>
          <Link to="/skin-advisor">
            <button style={{
              background: 'transparent', border: '2px solid #e11d74',
              color: '#e11d74', padding: '14px 32px', borderRadius: 8,
              cursor: 'pointer', fontSize: '1rem', fontWeight: 600
            }}>
              Find My Skin Type
            </button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: '#1a1a2e', color: 'white', padding: '20px', textAlign: 'center' }}>
        <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>
          © 2024 GlowCart. Premium Beauty. Australia Wide.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;