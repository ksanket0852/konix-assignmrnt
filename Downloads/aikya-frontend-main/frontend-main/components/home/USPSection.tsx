"use client";

const USPSection = () => {
  return (
    <section className="usp-section">
      <div className="section-bg"></div>
      <div className="container usp-container">
        <div className="usp-content">
          <h2 className="serif italic">Have a look at our<br />unique selling propositions</h2>
          <button className="read-more-btn">READ MORE &gt;</button>
        </div>

        <div className="usp-stats">
          <div className="stat-item">
            <div className="stat-value serif italic">99%</div>
            <div className="stat-label">CUSTOMER-APPROVED PRODUCTS</div>
          </div>
          <div className="stat-item">
            <div className="stat-value serif italic">100%</div>
            <div className="stat-label">THOROUGHLY QUALITY CHECKED</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .usp-section {
          position: relative;
          width: 100%;
          height: 679px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #000;
        }
        .section-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600');
          background-size: cover;
          background-position: center;
          opacity: 0.8;
          z-index: 1;
        }
        .usp-container {
          width: 1440px;
          max-width: 95%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 2;
          padding: 0 4rem;
        }
        .usp-content h2 {
          font-size: 3rem;
          font-weight: 400;
          line-height: 1.2;
          margin-bottom: 2.5rem;
          color: #fff;
          text-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .read-more-btn {
          background: rgba(255, 255, 255, 0.15);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.3);
          padding: 1rem 3rem;
          border-radius: 50px;
          font-size: 12px;
          letter-spacing: 0.15em;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          text-transform: uppercase;
        }
        .read-more-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }
        .usp-stats {
          display: flex;
          gap: 8rem;
          align-items: center;
        }
        .stat-item {
          text-align: center;
          color: #fff;
        }
        .stat-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          filter: drop-shadow(0 0 10px rgba(255,255,255,0.3));
        }
        .stat-value {
          font-size: 4rem;
          font-weight: 400;
          margin-bottom: 0.75rem;
        }
        .stat-label {
          font-size: 11px;
          letter-spacing: 0.2em;
          font-weight: 600;
          opacity: 0.9;
          max-width: 180px;
          margin: 0 auto;
        }
        @media (max-width: 1200px) {
           .usp-stats { gap: 4rem; }
           .usp-content h2 { font-size: 2.5rem; }
        }
        @media (max-width: 1024px) {
          .usp-container {
            flex-direction: column;
            text-align: center;
            gap: 5rem;
            padding: 2rem;
          }
          .usp-section { height: auto; padding: 6rem 0; }
        }
      `}</style>
    </section>
  );
};

export default USPSection;
