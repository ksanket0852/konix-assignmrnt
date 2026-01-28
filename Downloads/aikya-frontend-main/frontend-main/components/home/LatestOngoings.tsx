"use client";
import Link from 'next/link';

const LatestOngoings = () => {
  const ongoingProducts = [
    {
      name: "ASUS VIVOBOOK 14 OLED",
      iconColor: "#4f46e5",
      type: "dot",
      specs: "INTEL I5 . 16GB RAM . 512GB SSD",
      price: "₹74,999 . NO-COST EMI AVAILABLE",
      image: "/images/asus-vivobook-14.jpg",
      badge: null
    },
    {
      name: "HP VICTUS GAMING 15",
      icon: "🔥",
      type: "emoji",
      specs: "RYZEN 7 . RTX 3050 . 144HZ",
      price: "₹94,999 . 10% OFF TODAY",
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=500",
      badge: "HP Special Edition",
      badgeType: "orange"
    },
    {
      name: "MACBOOK AIR M2",
      icon: "⭐",
      type: "emoji",
      specs: "APPLE M2 . 18HR BATTERY",
      price: "₹1,14,900 . FREE AIRPODS",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=500",
      badge: "New launch",
      badgeType: "red"
    }
  ];

  return (
    <section className="latest-ongoings">
      <div className="container">
        <div className="section-header">
          <div className="header-text">
            <h2 className="serif italic">Latest ongoings</h2>
            <p className="subtitle">STAY UPDATED WITH OUR NEWEST PRODUCTS AND ONGOING OFFERS.</p>
          </div>
          <button className="view-more-btn">VIEW MORE &gt;</button>
        </div>

        <div className="ongoings-grid">
          {ongoingProducts.map((p, i) => (
            <div key={i} className="ongoing-item">
              <div className="image-wrapper">
                <img src={p.image} alt={p.name} />
                {p.badge && (
                  <span className={`badge ${p.badgeType}`}>
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="item-details">
                <div className="name-row">
                  {p.type === 'dot' ? (
                    <span className="dot" style={{ background: p.iconColor }}></span>
                  ) : (
                    <span className="emoji-icon">{p.icon}</span>
                  )}
                  <h4 className="item-name">{p.name}</h4>
                </div>
                <p className="item-specs">{p.specs}</p>
                <p className="item-price">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .latest-ongoings {
          padding: 8rem 0 4rem;
          background: #fff;
        }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 5rem;
        }
        .header-text h2 {
          font-size: 2.5rem;
          font-weight: 400;
          margin-bottom: 0.75rem;
          color: #1a1a1a;
        }
        .subtitle {
          font-size: 11px;
          letter-spacing: 0.15em;
          color: #333;
          font-weight: 500;
        }
        .view-more-btn {
          background: #333;
          color: #fff;
          border: none;
          padding: 0.8rem 2.5rem;
          border-radius: 50px;
          font-size: 11px;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: background 0.2s;
        }
        .view-more-btn:hover {
          background: #000;
        }
        .ongoings-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 5rem;
        }
        .image-wrapper {
          position: relative;
          width: 100%;
          height: 280px;
          margin-bottom: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .image-wrapper img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .badge {
          position: absolute;
          top: 0;
          right: 0;
          font-size: 9px;
          padding: 4px 10px;
          border-radius: 4px;
          color: white;
          font-weight: 600;
          text-transform: uppercase;
        }
        .badge.orange { background: #ff7043; }
        .badge.red { background: #ef5350; }
        
        .name-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        .dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
        }
        .emoji-icon {
          font-size: 16px;
        }
        .item-name {
          font-size: 13px;
          letter-spacing: 0.1em;
          font-weight: 600;
          color: #1a1a1a;
        }
        .item-specs {
          font-size: 11.5px;
          letter-spacing: 0.08em;
          color: #666;
          margin-bottom: 0.4rem;
          text-transform: uppercase;
        }
        .item-price {
          font-size: 11.5px;
          letter-spacing: 0.08em;
          color: #1a1a1a;
          font-weight: 600;
          text-transform: uppercase;
        }
        @media (max-width: 1024px) {
          .ongoings-grid {
            gap: 2rem;
          }
        }
        @media (max-width: 768px) {
          .ongoings-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default LatestOngoings;
