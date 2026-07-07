"use client";

export default function CategoriesPage() {
  return (
    <div style={{ padding: '60px 20px', backgroundColor: '#2c3e50', minHeight: '100vh', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#d4af37', marginBottom: '40px' }}>اختاري تصنيف العطور</h1>
      <div style={{ display: 'grid', gap: '20px', maxWidth: '400px', margin: '0 auto' }}>
        <a href="/products" style={{ padding: '20px', backgroundColor: '#fff', color: '#2c3e50', borderRadius: '50px', textDecoration: 'none', fontWeight: 'bold' }}>عطور شبابية</a>
        <a href="/products" style={{ padding: '20px', backgroundColor: '#fff', color: '#2c3e50', borderRadius: '50px', textDecoration: 'none', fontWeight: 'bold' }}>عطور نسائية</a>
        <a href="/products" style={{ padding: '20px', backgroundColor: '#fff', color: '#2c3e50', borderRadius: '50px', textDecoration: 'none', fontWeight: 'bold' }}>عطور العشاق والجدب</a>
        <a href="/products" style={{ padding: '20px', backgroundColor: '#fff', color: '#2c3e50', borderRadius: '50px', textDecoration: 'none', fontWeight: 'bold' }}>عطور المناسبات</a>
      </div>
    </div>
  );
}