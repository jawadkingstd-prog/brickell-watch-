import React, { useState } from 'react';
import { ChevronDown, Search, Layout, List, Check } from 'lucide-react';
import './App.css';

export default function BrickellWatches() {
  const [viewMode, setViewMode] = useState('grid');
  const [availability, setAvailability] = useState('available');
  const [searchTerm, setSearchTerm] = useState('');

  const products = [
    { 
      id: 1, 
      brand: 'Rolex', 
      model: 'Submariner', 
      price: '$12,500', 
      condition: 'Excellent',
      image: 'https://i.pinimg.com/736x/97/ca/fe/97cafe793181df23bc758fbfe4b2e1b0.jpg'
    },
    { 
      id: 2, 
      brand: 'Omega', 
      model: 'Seamaster', 
      price: '$8,900', 
      condition: 'Very Good',
      image: 'https://i.pinimg.com/1200x/ae/b0/30/aeb030837345ba10ccd57ef83c791bda.jpg'
    },
    { 
      id: 3, 
      brand: 'Cartier', 
      model: 'Calibre', 
      price: '$15,200', 
      condition: 'Mint',
      image: 'https://i.pinimg.com/736x/21/b7/40/21b74016f75661527c176c5696514887.jpg'
    },
    { 
      id: 4, 
      brand: 'Patek Philippe', 
      model: 'Nautilus', 
      price: '$28,500', 
      condition: 'Excellent',
      image: 'https://i.pinimg.com/1200x/1e/2e/f0/1e2ef0f44e7f254b2fc82e20304e1049.jpg'
    },
    { 
      id: 5, 
      brand: 'TAG Heuer', 
      model: 'Carrera', 
      price: '$6,800', 
      condition: 'Good',
      image: 'https://i.pinimg.com/1200x/a4/77/4d/a4774d9af55781ec83fc111e89edeb37.jpg'
    },
    { 
      id: 6, 
      brand: 'IWC', 
      model: 'Portugieser', 
      price: '$11,200', 
      condition: 'Excellent',
      image: 'https://i.pinimg.com/1200x/c0/57/d1/c057d1b838ee2d42740a1ce9b0e55e08.jpg'
    },
    { 
      id: 7, 
      brand: 'Breitling', 
      model: 'Navitimer', 
      price: '$9,500', 
      condition: 'Very Good',
      image: 'https://i.pinimg.com/736x/5c/2c/9a/5c2c9ae1095afcadae419669c5cc6b14.jpg'
    },
    { 
      id: 8, 
      brand: 'Tudor', 
      model: 'Black Bay', 
      price: '$5,600', 
      condition: 'Excellent',
      image: 'https://i.pinimg.com/736x/82/13/21/821321687f91076cf44cc8b634e2a810.jpg'
    },
  ];

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh', fontFamily: 'system-ui, -apple-system' }}>
      <div style={{ background: '#133636', padding: '12px', textAlign: 'center', color: '#f8eddf', fontSize: '14px' }}>
        Have you tried Brickell Watches App? <span style={{ textDecoration: 'underline', cursor: 'pointer', marginLeft: '8px', color: '#ffd700' }}>Discover now!</span>
      </div>

      <div style={{ background: '#133636', padding: '20px 40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', margin: '0', letterSpacing: '2px' }}>Brickell Watches</h1>
          
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', margin: '0 40px' }}>
            <input
              type="text"
              placeholder="Search Through Brands Name or Reference No"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                maxWidth: '500px',
                padding: '12px 16px',
                borderRadius: '4px',
                border: 'none',
                fontSize: '14px',
                color: '#333'
              }}
            />
            <button style={{ marginLeft: '8px', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '20px' }}>
              <Search size={20} />
            </button>
          </div>

          <div style={{ color: '#ffd700', cursor: 'pointer', fontSize: '14px', fontWeight: '600' }}>Sign in or Register</div>
        </div>

        <div style={{ display: 'flex', gap: '40px', marginTop: '30px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
          <div style={{ color: '#ffd700', paddingBottom: '8px', borderBottom: '3px solid #ffd700', cursor: 'pointer', fontSize: '16px' }}>Watch Collection</div>
          <div style={{ cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '4px' }}>Want To Buy <ChevronDown size={16} /></div>
          <div style={{ cursor: 'pointer', fontSize: '16px' }}>Sell a Watch</div>
          <div style={{ cursor: 'pointer', fontSize: '16px' }}>Contact Us</div>
          <div style={{ cursor: 'pointer', fontSize: '16px' }}>FAQs</div>
        </div>
      </div>

      <div style={{ background: '#fff', padding: '12px 40px', fontSize: '14px', color: '#666', maxWidth: '1400px', margin: '0 auto' }}>Home</div>

      <div style={{ display: 'flex', gap: '20px', padding: '20px 40px', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ width: '280px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '4px', border: '1px solid #ddd', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: '600', color: '#1a5f5f', marginBottom: '8px' }}>
              ⚙️ Filters
            </div>
            <div style={{ color: '#666', fontSize: '14px' }}>84 brands</div>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '4px', border: '1px solid #ddd', marginBottom: '16px' }}>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1a5f5f', marginBottom: '16px' }}>View Options</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: viewMode === 'list' ? '2px solid #1a5f5f' : '1px solid #ddd',
                  background: viewMode === 'list' ? '#f0f0f0' : '#fff',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  fontSize: '14px'
                }}
              >
                <List size={16} /> List
              </button>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: viewMode === 'grid' ? '2px solid #1a5f5f' : '1px solid #ddd',
                  background: viewMode === 'grid' ? '#f0f0f0' : '#fff',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  fontSize: '14px'
                }}
              >
                <Layout size={16} /> Grid
              </button>
            </div>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '4px', border: '1px solid #ddd' }}>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1a5f5f', marginBottom: '12px' }}>Availability</div>
            <div style={{ cursor: 'pointer', marginBottom: '12px' }}>
              <button
                onClick={() => setAvailability('available')}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: availability === 'available' ? '#1a5f5f' : '#fff',
                  color: availability === 'available' ? '#fff' : '#333',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                ◉ Available
                {availability === 'available' && <Check size={16} />}
              </button>
            </div>
            <div style={{ cursor: 'pointer' }}>
              <button
                onClick={() => setAvailability('sold')}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: availability === 'sold' ? '#1a5f5f' : '#fff',
                  color: availability === 'sold' ? '#fff' : '#333',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                📦 Sold
              </button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '4px', border: '1px solid #ddd', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600', color: '#1a5f5f' }}>All Products</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666', fontSize: '14px' }}>
                📦 Products
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ padding: '8px 12px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}>≡</button>
              <button style={{ padding: '8px 12px', background: '#1a5f5f', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}>☰</button>
            </div>
          </div>

          <div style={{ background: '#ffe8e8', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px', fontSize: '14px', color: '#333' }}>
            <strong>Filters:</strong> <span style={{ color: '#1a5f5f' }}>Date: New to Old</span>
          </div>

          <div style={{
            display: viewMode === 'grid' ? 'grid' : 'flex',
            gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(240px, 1fr))' : 'column',
            gap: '16px'
          }}>
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  background: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  display: viewMode === 'list' ? 'flex' : 'block',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  ':hover': {
                    boxShadow: '0 8px 16px rgba(0,0,0,0.15)'
                  }
                }}
              >
                <img
                  src={product.image}
                  alt={product.model}
                  style={{
                    height: viewMode === 'list' ? '150px' : '200px',
                    width: viewMode === 'list' ? '200px' : '100%',
                    minHeight: '150px',
                    objectFit: 'cover',
                    background: '#f0f0f0'
                  }}
                />
                <div style={{ padding: '16px', flex: 1 }}>
                  <div style={{ color: '#1a5f5f', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '4px' }}>{product.brand}</div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>{product.model}</div>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#d4af37', marginBottom: '4px' }}>{product.price}</div>
                  <div style={{ fontSize: '12px', color: '#999' }}>{product.condition}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}