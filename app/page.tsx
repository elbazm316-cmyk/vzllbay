"use client";

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
      fontFamily: 'serif',
      padding: '20px',
      textAlign: 'center'
    }}>
      
      <h1 style={{ 
        fontSize: '4.5rem', 
        color: '#ffffff', 
        marginBottom: '10px', 
        textShadow: '2px 4px 10px rgba(0,0,0,0.2)',
        letterSpacing: '5px' 
      }}>
        VZLLBAY
      </h1>
      
      {/* العبارة بالإنجليزية بشكل جذاب */}
      <p style={{ 
        fontSize: '1.4rem', 
        color: '#fff', 
        marginBottom: '60px', 
        letterSpacing: '3px',
        textTransform: 'uppercase',
        fontWeight: '500'
      }}>
        THE ART OF SUMMER IS AT VZLLBAY
      </p>

      <a href="/products" style={{
        padding: '22px 60px',
        background: 'rgba(255, 255, 255, 0.95)',
        border: 'none',
        borderRadius: '50px',
        color: '#8e96bf',
        textDecoration: 'none',
        fontSize: '1.4rem',
        fontWeight: 'bold',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        transition: 'transform 0.3s ease',
        cursor: 'pointer'
      }}>
        ابحث عن المنتجات 🔍
      </a>
    </div>
  );
}