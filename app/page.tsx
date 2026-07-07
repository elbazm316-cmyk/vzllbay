"use client";
import { useState } from 'react';

export default function EssenceRoyale() {
  const [view, setView] = useState('home'); // home, categories, products

  return (
    <div style={{ backgroundColor: '#2c3e50', minHeight: '100vh', fontFamily: 'sans-serif', padding: '20px', color: '#fff' }}>
      
      {/* الصفحة الرئيسية */}
      {view === 'home' && (
        <div style={{ textAlign: 'center', marginTop: '20vh' }}>
          <h1 style={{ fontSize: '3rem', color: '#d4af37' }}>VZLLBAY</h1>
          <p>THE ART OF SUMMER IS AT VZLLBAY</p>
          <button onClick={() => setView('categories')} style={{ marginTop: '30px', padding: '15px 40px', backgroundColor: '#d4af37', border: 'none', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}>
            ابحث عن المنتجات 🔍
          </button>
        </div>
      )}

      {/* صفحة التصنيفات */}
      {view === 'categories' && (
        <div style={{ textAlign: 'center' }}>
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

      {/* صفحة المنتجات */}
      {view === 'products' && (
        <div style={{ textAlign: 'center' }}>
          <button onClick={() => setView('categories')} style={{ marginBottom: '20px', background: 'none', border: '1px solid #d4af37', color: '#d4af37', padding: '5px 15px', borderRadius: '20px', cursor: 'pointer' }}>رجوع للتصنيفات</button>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {[1,2,3,4].map((i) => (
              <div key={i} style={{ backgroundColor: '#fff', color: '#2c3e50', padding: '20px', borderRadius: '20px' }}>
                <div style={{ height: '100px', backgroundColor: '#eee', marginBottom: '10px' }}>صورة</div>
                <h3>عطر رويال {i}</h3>
                <p style={{ fontWeight: 'bold', color: '#d4af37' }}>250 درهم</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', marginTop: '10px' }}>
                  <a href="https://wa.me/212605147381" style={{ background: '#d4af37', color: '#fff', padding: '5px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 1</a>
                  <a href="https://wa.me/212714356574" style={{ background: '#d4af37', color: '#fff', padding: '5px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 2</a>
                  <a href="https://wa.me/212728870731" style={{ background: '#d4af37', color: '#fff', padding: '5px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 3</a>
                  <a href="https://wa.me/212721087709" style={{ background: '#d4af37', color: '#fff', padding: '5px', borderRadius: '10px', textDecoration: 'none', fontSize: '0.7rem' }}>واتساب 4</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}