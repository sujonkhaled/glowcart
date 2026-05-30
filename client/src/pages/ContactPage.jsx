import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      alert('Please fill all required fields');
      return;
    }
    setLoading(true);
    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  const contactInfo = [
    { icon: <FiMail size={22} />, title: 'Email Us', value: 'hello@glowcart.com.au', desc: 'We reply within 24 hours' },
    { icon: <FiPhone size={22} />, title: 'Call Us', value: '+61 3 9000 0000', desc: 'Mon-Fri, 9am-5pm AEST' },
    { icon: <FiMapPin size={22} />, title: 'Visit Us', value: 'Melbourne, VIC 3000', desc: 'Australia' },
    { icon: <FiClock size={22} />, title: 'Business Hours', value: 'Mon-Fri: 9am-5pm', desc: 'AEST Timezone' },
  ];

  return (
    <div style={{ background: '#fff' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #fdf6f0, #fce7f3)',
        padding: '70px 40px', textAlign: 'center'
      }}>
        <p style={{ color: '#e11d74', fontWeight: 700, letterSpacing: 2, marginBottom: 10, fontSize: '0.85rem' }}>
          💌 GET IN TOUCH
        </p>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, color: '#1a1a2e', marginBottom: 15 }}>
          Contact Us
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.05rem', maxWidth: 500, margin: '0 auto' }}>
          Have a question about a product or your order? Our beauty experts are here to help!
        </p>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '70px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 60 }}>

          {/* Left — Contact Info */}
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 10, color: '#1a1a2e' }}>
              We'd Love to Hear From You
            </h2>
            <p style={{ color: '#6b7280', marginBottom: 40, lineHeight: 1.8 }}>
              Whether you need skincare advice, help with your order, or just want to say hello — we're here for you!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 25 }}>
              {contactInfo.map(info => (
                <div key={info.title} style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: 12,
                    background: '#fce7f3', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    color: '#e11d74', flexShrink: 0
                  }}>
                    {info.icon}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: 3 }}>{info.title}</p>
                    <p style={{ color: '#374151', fontWeight: 600, marginBottom: 2 }}>{info.value}</p>
                    <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>{info.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Box */}
            <div style={{
              background: '#f9fafb', borderRadius: 16,
              padding: 25, marginTop: 40,
              border: '1px solid #f3f4f6'
            }}>
              <h3 style={{ fontWeight: 800, marginBottom: 15, color: '#1a1a2e' }}>
                Quick Answers
              </h3>
              {[
                { q: 'How long does delivery take?', a: '3-5 business days Australia wide' },
                { q: 'Are products authentic?', a: '100% genuine from authorized distributors' },
                { q: 'What is your return policy?', a: '30-day hassle-free returns' },
              ].map(faq => (
                <div key={faq.q} style={{ marginBottom: 15, paddingBottom: 15, borderBottom: '1px solid #e5e7eb' }}>
                  <p style={{ fontWeight: 600, color: '#374151', marginBottom: 4, fontSize: '0.9rem' }}>
                    {faq.q}
                  </p>
                  <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Contact Form */}
          <div>
            {submitted ? (
              <div className="card" style={{ padding: '60px 40px', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: 20 }}>💌</div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 10, color: '#1a1a2e' }}>
                  Message Sent!
                </h2>
                <p style={{ color: '#6b7280', marginBottom: 25, lineHeight: 1.8 }}>
                  Thank you for reaching out, <strong>{form.name}</strong>! We'll get back to you at <strong>{form.email}</strong> within 24 hours.
                </p>
                <button className="btn-primary" style={{ padding: '12px 30px' }}
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="card" style={{ padding: '40px' }}>
                <h3 style={{ fontWeight: 800, marginBottom: 25, fontSize: '1.3rem', color: '#1a1a2e' }}>
                  Send Us a Message
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {/* Name & Email */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
                    <div>
                      <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
                        Full Name *
                      </label>
                      <input
                        placeholder="Your name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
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
                    <div>
                      <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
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
                  </div>

                  {/* Subject */}
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
                      Subject
                    </label>
                    <select
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      style={{
                        width: '100%', padding: '11px 14px',
                        borderRadius: 8, border: '1.5px solid #e5e7eb',
                        outline: 'none', fontSize: '0.95rem',
                        background: 'white', boxSizing: 'border-box'
                      }}>
                      <option value="">Select a topic</option>
                      <option value="order">Order Enquiry</option>
                      <option value="product">Product Question</option>
                      <option value="skincare">Skincare Advice</option>
                      <option value="return">Return / Refund</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>
                      Message *
                    </label>
                    <textarea
                      placeholder="Tell us how we can help you..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      rows={6}
                      style={{
                        width: '100%', padding: '11px 14px',
                        borderRadius: 8, border: '1.5px solid #e5e7eb',
                        outline: 'none', fontSize: '0.95rem',
                        resize: 'vertical', boxSizing: 'border-box',
                        fontFamily: 'inherit'
                      }}
                      onFocus={e => e.target.style.borderColor = '#e11d74'}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="btn-primary"
                    style={{
                      padding: '14px', fontSize: '1rem',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: 8
                    }}>
                    {loading ? 'Sending...' : (
                      <><FiSend size={16} /> Send Message</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;