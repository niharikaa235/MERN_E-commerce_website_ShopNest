import React from 'react';

const About = () => {
  const containerStyle = {
    maxWidth: '850px',
    margin: '40px auto 80px auto',
    padding: '50px 40px',
    background: '#18181b',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
    textAlign: 'center'
  };

  const socialBtnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    margin: '8px',
    padding: '12px 24px',
    background: '#27272a',
    color: '#fff',
    borderRadius: '12px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  };

  return (
    <div style={containerStyle}>
      <img
        src="/images/niharika.jpg"
        alt="Niharika"
        style={{
          width: '190px',
          height: '190px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '4px solid #f97316',
          marginBottom: '24px',
          boxShadow: '0 8px 30px rgba(249, 115, 22, 0.4)'
        }}
      />
      
      <h2 style={{ fontSize: '2.5rem', marginBottom: '8px', color: '#ffffff', fontWeight: '700' }}>
        About Me
      </h2>

      <h3 style={{ fontSize: '1.6rem', color: '#f97316', marginBottom: '16px', fontWeight: '600' }}>
        Niharika
      </h3>

      <div style={{ margin: '0 auto 28px auto', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 18px', background: 'rgba(249, 115, 22, 0.1)', borderRadius: '20px', border: '1px solid rgba(249, 115, 22, 0.2)' }}>
        <span style={{ color: '#f97316' }}>✉️</span>
        <a href="mailto:niharika2305sh@gmail.com" style={{ color: '#fafafa', textDecoration: 'none', fontWeight: '500' }}>
          niharika2305sh@gmail.com
        </a>
      </div>

      <p style={{ color: '#a1a1aa', fontSize: '1.15rem', lineHeight: '1.8', maxWidth: '620px', margin: '0 auto 36px auto' }}>
        Welcome to <strong>ShopNest</strong>! Connect with me on social media to explore projects, technical updates, and engineering insights.
      </p>

      {/* Social Links */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
        <a 
          href="https://www.linkedin.com/in/niharika-340a34292/" 
          target="_blank" 
          rel="noreferrer" 
          style={{ ...socialBtnStyle, background: 'rgba(59, 130, 246, 0.15)', borderColor: '#3b82f6', color: '#60a5fa' }}
        >
          💼 LinkedIn
        </a>
        <a 
          href="https://www.instagram.com/niharika_sh2305/" 
          target="_blank" 
          rel="noreferrer" 
          style={{ ...socialBtnStyle, background: 'rgba(236, 72, 153, 0.15)', borderColor: '#ec4899', color: '#f472b6' }}
        >
          📸 Instagram
        </a>
        <a 
          href="https://www.youtube.com/@Niharikasharma-p8f" 
          target="_blank" 
          rel="noreferrer" 
          style={{ ...socialBtnStyle, background: 'rgba(239, 68, 68, 0.15)', borderColor: '#ef4444', color: '#f87171' }}
        >
          📺 YouTube
        </a>
        <a 
          href="https://x.com/Niharikaa_2305" 
          target="_blank" 
          rel="noreferrer" 
          style={{ ...socialBtnStyle, background: 'rgba(255, 255, 255, 0.1)', borderColor: 'rgba(255,255,255,0.2)', color: '#ffffff' }}
        >
          ✖️ X (Twitter)
        </a>
      </div>
    </div>
  );
};

export default About;
