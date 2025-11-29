import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Products from './Script.js';
import './index.css';

// Owner Details Component
function OwnerDetailsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>You can Order By Contacting these</h3>
        <div className="owner-details">
          <p><strong>Name:</strong> Marri Pavan Kumar</p>
          <p><strong>Mobile:</strong> <a href="tel:+918639305704">8639305704</a></p>
          <p><strong>Email:</strong> <a href="mailto:owner@example.com">lovelypavan242@gmail.com</a></p>
        </div>
        <button className="close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function Header() {
  const [showOwnerDetails, setShowOwnerDetails] = useState(false);

  const handleOrderSubmit = () => {
    setShowOwnerDetails(true);
  };

  const closeModal = () => {
    setShowOwnerDetails(false);
  };
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span>🍹</span> Geetha Juice Box
        </div>
<div className="order-button-container">
          <button 
            className="order-button" 
            onClick={handleOrderSubmit}
          >
            Order Now
          </button>
          <OwnerDetailsModal 
            isOpen={showOwnerDetails} 
            onClose={closeModal} 
          />
        </div>
      </div>
    </header>
  );
}

export default function Menu() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = Products.filter(product => {
    if (!searchTerm) return true;
    return (
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  const categories = [...new Set(Products.map(product => product.category))];

  return (
    <div className="container">
      <Header />
      <div className="search-container">
        <input
          type="text"
          placeholder="Search products by name, category, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      {categories.map(category => {
        const categoryProducts = filteredProducts.filter(
          product => product.category === category
        );
        
        if (categoryProducts.length === 0) return null;
        
        return (
          <React.Fragment key={category}>
            <h2 className="category-title">{category}</h2>
            <div className="products-grid">
              {categoryProducts.map((product) => (
                <App key={product.id} items={product} />
              ))}
            </div>
          </React.Fragment>
        );
      })}
      
      {filteredProducts.length === 0 && (
        <div className="no-results">
          <p>No products found matching "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
}

// Create root and render the app
const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <Menu />
  </React.StrictMode>
);