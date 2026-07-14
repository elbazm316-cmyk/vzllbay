"use client";
import { useState } from 'react';

export default function VzllbayStore() {
  const [view, setView] = useState('home');

  // ستايل جديد تماماً (أنيق وعصري)
  const styles = {
    container: {
      backgroundColor: '#0a0a0a',
      minHeight: '100vh',
      color: '#ffffff',
      fontFamily: 'system-ui, sans-serif',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    title: {
      fontSize: '3rem',
      fontWeight: '800',
      color: '#f5f5f5',
      marginTop: '20vh',
      marginBottom: '10px'
    },
    button: {
      backgroundColor: '#ffffff',
      color: '#000000',
      padding: '16px 40px',
      borderRadius: '30px',
      border: 'none',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '20px'
    },
    card: {
      backgroundColor: '#1a1a1a',
      padding: '30px',
      borderRadius: '20px',
      width: '90%',
      maxWidth: '400px',
      textAlign: 'center',
      border: '1px solid #333'
    }
  };

  return (
    <div style={styles.container}>
      {view === 'home' && (
        <>
          <h1 style={styles.title}>VZLLBAY</h1>
          <p style={{ color: '#888' }}>عناية طبيعية، جمال دائم.</p>
          <button style={styles.button} onClick={() => setView('shop')}>اكتشف المجموعة</button>
        </>
      )}

      {view === 'shop' && (
        <div style={{ marginTop: '50px' }}>
          <div style={styles.card}>
            <h2 style={{ fontSize: '1.5rem' }}>مجموعة الشامبو والزيت</h2>
            <p style={{ color: '#d4af37', fontSize: '1.2rem', margin: '20px 0' }}>180 درهم</p>
            <a href="https://wa.me/212605147381" 
               style={{ textDecoration: 'none', backgroundColor: '#25D366', color: '#fff', padding: '12px 25px', borderRadius: '25px', display: 'inline-block', fontWeight: 'bold' }}>
              طلب عبر الواتساب
            </a>
          </div>
          <button style={{ background: 'none', border: 'none', color: '#666', marginTop: '30px', cursor: 'pointer' }} onClick={() => setView('home')}>
            ← رجوع
          </button>
        </div>
      )}
    </div>
  );
}