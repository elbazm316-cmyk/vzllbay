"use client";
import { useState } from 'react';

export default function EssenceRoyale() {
  const [view, setView] = useState('home');

  const backgroundStyle = {
    background: 'linear-gradient(135deg, #1a1a1a 0%, #434343 100%)',
    minHeight: '100vh',
    padding: '20px',
    color: '#fff',
    fontFamily: 'serif',
    textAlign: 'center'
  };

  const backButtonStyle = {
    marginTop: '30px', 
    padding: '10px 30px', 
    backgroundColor: 'transparent', 
    border: '1px solid #d4af37', 
    color: '#d4af37', 
    borderRadius: '20px', 
    cursor: 'pointer'
  };

  return (
    <div style={backgroundStyle}>
      
      {/* 1. الصفحة الرئيسية */}
      {view === 'home' && (
        <div style={{ marginTop: '20vh' }}>
          <h1 style={{ fontSize: '3.5rem', color: '#d4af37', textShadow: '2px 2px 4px #000' }}>VZLLBAY</h1>
          <p style={{ marginBottom: '30px', fontSize: '1.2rem', letterSpacing: '2px' }}>THE ART OF SUMMER</p>
          <button onClick={() => setView('categories')} 
            style={{ padding: '15px 40px', backgroundColor: 'transparent', border: '2px solid #d4af37', color: '#d4af37', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}>
            استكشاف المنتجات 🔍
          </button>
        </div>
      )}

      {/* 2. صفحة التصنيفات */}
      {view === 'categories' && (
        <div>
          <h1 style={{ color: '#d4af37', marginBottom: '40px' }}>اختاري تصنيف العطور</h1>
          <div style={{ display: 'grid', gap: '20px', maxWidth: '400px', margin: '0 auto' }}>
            {["عطور شبابية", "عطور نسائية", "عطور العشاق والجدب", "عطور المناسبات"].map((cat) => (
              <button key={cat} onClick={() => setView('products')} 
                style={{ padding: '20px', backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff', borderRadius: '50px', border: '1px solid #d4af37', fontWeight: 'bold', cursor: 'pointer' }}>
                {cat}
              </button>
            ))}
          </div>
          {/* زر الرجوع للأسفل */}
          <button onClick={() => setView('home')} style={backButtonStyle}>← رجوع للرئيسية</button>
        </div>
      )}

      {/* 3. صفحة المنتجات */}
      {view === 'products' && (
        <div>
          <h2 style={{ color: '#d4af37', marginBottom: '30px' }}>منتجات مميزة</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '20px', borderRadius: '20px', border: '1px solid rgba(212,175,55,0.3)' }}>
                <h3>عطر رويال {i}</h3>
                <p style={{ fontWeight: 'bold', color: '#d4af37' }}>250 درهم</p>
                <a href="https://wa.me/212605147381" style={{ display: 'block', background: '#25D366', color: '#fff', padding: '8px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.8rem', marginTop: '10px' }}>اطلب عبر واتساب</a>
              </div>
            ))}
          </div>
          {/* زر الرجوع للأسفل */}
          <button onClick={() => setView('categories')} style={backButtonStyle}>← رجوع للتصنيفات</button>
        </div>
      )}
    </div>
  );
}