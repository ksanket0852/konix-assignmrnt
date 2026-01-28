"use client";
import ProductCard from '../product/ProductCard';

const ProductSection = ({ title, subtitle, description, products, showViewMore = false }: any) => {
  return (
    <section className="product-section">
      <div className="container">
        <div className="section-header">
          <div className="header-text">
            <h2 className="serif">{title}</h2>
            {subtitle && <p className="subtitle">{subtitle}</p>}
            {description && <p className="description">{description}</p>}
          </div>
          {showViewMore && (
            <button className="view-more-btn">
              VIEW MORE &gt;
            </button>
          )}
        </div>

        <div className="product-grid">
          {products.map((product: any, index: number) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .product-section {
          padding: 5rem 0;
        }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 3rem;
        }
        .header-text h2 {
          font-size: 3rem;
          font-weight: 400;
          font-style: italic;
          margin-bottom: 1.5rem;
        }
        .subtitle {
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          margin-bottom: 0.5rem;
          color: #333;
        }
        .description {
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          color: #666;
        }
        .view-more-btn {
          background: #333;
          color: #fff;
          border: none;
          padding: 1rem 2rem;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          border-radius: 50px;
          cursor: pointer;
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
        @media (max-width: 1024px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .product-grid {
            grid-template-columns: 1fr;
          }
          .section-header {
            flex-direction: column;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductSection;
