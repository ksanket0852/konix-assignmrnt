"use client";

const CategorySection = () => {
  return (
    <section className="category-section">
      <div className="container">
        <div className="section-header">
          <h2 className="serif">View our range of categories</h2>
          <p className="description">EXPLORE LAPTOPS ACROSS EVERY CATEGORY – FROM EVERYDAY USE TO HIGH-PERFORMANCE NEEDS.</p>
        </div>

        <div className="category-grid">
          <div className="category-item large">
            <img src="/images/cat-1.jpg" alt="Work Laptops" />
          </div>
          <div className="category-right">
            <div className="category-item">
              <img src="/images/cat-2.jpg" alt="Gaming Laptops" />
            </div>
            <div className="category-item">
              <img src="/images/cat-3.jpg" alt="Ultra Books" />
            </div>
          </div>
          <div className="category-item last">
            <img src="/images/cat-4.jpg" alt="Accessories" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .category-section {
          padding: 5rem 0;
          text-align: center;
        }
        .section-header {
          margin-bottom: 4rem;
        }
        .section-header h2 {
          font-size: 2.5rem;
          font-weight: 400;
          font-style: italic;
          margin-bottom: 1rem;
        }
        .description {
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          color: #666;
        }
        .category-grid {
          display: grid;
          grid-template-columns: 1.2fr 1.5fr 1fr;
          gap: 1.5rem;
          height: 800px;
        }
        .category-right {
           display: grid;
           grid-template-rows: 1fr 1fr;
           gap: 1.5rem;
        }
        .category-item {
          position: relative;
          background: #eee;
          overflow: hidden;
          border-radius: 12px;
        }
        .category-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        .category-item:hover img {
          transform: scale(1.05);
        }
        @media (max-width: 1024px) {
           .category-grid {
             grid-template-columns: 1fr;
             height: auto;
           }
           .category-item {
             height: 400px;
           }
        }
      `}</style>
    </section>
  );
};

export default CategorySection;
