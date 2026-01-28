"use client";
const ProductCard = ({ product }: { product: any }) => {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <span className="discount-badge">-{product.discount}%</span>
        {product.isNew && <span className="new-badge">New launch</span>}
        {product.isSpecial && <span className="special-badge">Special Edition</span>}
        <img src={product.image} alt={product.name} />
        {product.isAIPC && <div className="ai-pc-icon">AI PC</div>}
      </div>
      <div className="product-details">
        <div className="product-info">
          <h4 className="brand-name">{product.brand}</h4>
          <h3 className="product-name">{product.name}</h3>
          <div className="price-info">
            <span className="old-price" suppressHydrationWarning>₹{product.oldPrice.toLocaleString()}</span>
            <span className="current-price" suppressHydrationWarning>₹{product.currentPrice.toLocaleString()}</span>
          </div>
        </div>
        <div className="cart-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        </div>
      </div>

      <style jsx>{`
        .product-card {
          position: relative;
          padding: 1rem;
          transition: transform 0.2s;
        }
        .product-card:hover {
          transform: translateY(-5px);
        }
        .product-image-wrapper {
          position: relative;
          background: #fdfdfd;
          padding: 2rem;
          margin-bottom: 1.5rem;
          aspect-ratio: 1/1;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .product-image-wrapper img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .discount-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: #000;
          color: #fff;
          font-size: 0.6rem;
          padding: 0.25rem 0.5rem;
          border-radius: 50px;
        }
        .new-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: #ff4d4f;
          color: #fff;
          font-size: 0.6rem;
          padding: 0.25rem 0.5rem;
          border-radius: 2px;
        }
        .special-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: #ff8c00;
          color: #fff;
          font-size: 0.6rem;
          padding: 0.25rem 0.5rem;
          border-radius: 2px;
          margin-left: 2.5rem;
        }
        .ai-pc-icon {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
          background: #003333;
          color: #4ed3c7;
          font-size: 0.75rem;
          font-weight: bold;
          padding: 0.5rem;
          border-radius: 50%;
        }
        .product-details {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }
        .brand-name {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #333;
          margin-bottom: 0.25rem;
          font-family: var(--font-sans);
        }
        .product-name {
          font-size: 0.875rem;
          font-weight: 400;
          color: #666;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          font-family: var(--font-sans);
        }
        .price-info {
          display: flex;
          gap: 1rem;
          font-size: 0.75rem;
        }
        .old-price {
          text-decoration: line-through;
          color: #999;
          letter-spacing: 0.05em;
        }
        .current-price {
          color: #000;
          letter-spacing: 0.05em;
        }
        .cart-icon {
          color: #999;
          border: 1px solid #eee;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .cart-icon:hover {
          color: #000;
          border-color: #000;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
