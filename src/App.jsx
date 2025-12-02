export default function App({ items }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={items.image} 
          alt={items.name} 
          className="product-image" 
        />
      </div>
      <div className="product-details">
        <p className="product-name">{items.name}</p>
        <p className="product-category">{items.category}</p>
        <p className="product-description">{items.description}</p>
        <div className="price-container">
          <span className="product-price">₹{items.price}</span>
        </div>
        <div className="product-rating">
          {Array(Math.floor(items.rating)).fill('⭐').join('')} ({items.rating})
        </div>

      </div>
    </div>
  );
}