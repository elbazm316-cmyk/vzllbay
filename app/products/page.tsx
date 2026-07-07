"use client";
import { useState } from 'react';

export default function EssenceRoyale() {
  const [view, setView] = useState('home'); // home, categories, products

  return (
    <div style={{ backgroundColor: '#2c3e50', minHeight: '100vh', padding: '20px', color: '#fff', fontFamily: 'sans-serif', textAlign: 'center' }}>
      
      {/* 1. الصفحة الرئيسية */}
      {view === 'home' && (
        <div style={{ marginTop: '20vh' }}>
          <h1 style={{ fontSize: '3rem', color: '#d4af37' }}>VZLLBAY</h1>
          <p style={{ marginBottom: '30px' }}>THE ART OF SUMMER IS AT VZLLBAY</p>
          <button onClick={() => setView('categories')} style={{ padding: '15px 40px', backgroundColor: '#d4af37', border: 'none', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}>
            ابحث عن المنتجات 🔍
          </button>
        </div>
      )}

      {/* 2. صفحة التصنيفات */}
      {view === 'categories' && (
        <div>
          <button onClick={() => setView('home')} style={{ marginBottom: '20px', color: '#d4af37', background: 'none', border: 'none', cursor: 'pointer' }}>الرجوع للرئيسية</button>
          <h1 style={{ color: '#d4af37', marginBottom: '40px' }}>اختاري تصنيف العطور</h1>
          <div style={{ display: 'grid', gap: '20px', maxWidth: '400px', margin: '0 auto' }}>
            {["عطور شبابية", "عطور نسائية", "عطور العشاق والجدب", "عطور المناسبات"].map((cat) => (
              <button key={cat} onClick={() => setView('products')} style={{ padding: '20px', backgroundColor: '#fff', color: '#2c3e50', borderRadius: '50px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. صفحة المنتجات */}
      {view === 'products' && (
        <div>
          <button onClick={() => setView('categories')} style={{ marginBottom: '20px', color: '#d4af37', background: 'none', border: 'none', cursor: 'pointer' }}>رجوع للتصنيفات</button>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ backgroundColor: '#fff', color: '#2c3e50', padding: '20px', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}>
                <div style={{ height: '100px', backgroundColor: '#f0f0f0', marginBottom: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>صورة العطر</div>
                <h3>عطر رويال {i}</h3>
                <p style={{ fontWeight: 'bold', color: '#d4af37' }}>250 درهم</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', marginTop: '10px' }}>
                  <a href="https://wa.me/212605147381" style={{ background: '#25D366', color: '#fff', padding: '8px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 1</a>
                  <a href="https://wa.me/212714356574" style={{ background: '#25D366', color: '#fff', padding: '8px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 2</a>
                  <a href="https://wa.me/212728870731" style={{ background: '#25D366', color: '#fff', padding: '8px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 3</a>
                  <a href="https://wa.me/212721087709" style={{ background: '#25D366', color: '#fff', padding: '8px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 4</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}