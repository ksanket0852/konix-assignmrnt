"use client";
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-item best-deals">
          <div className="hero-content">
            <h2 className="serif">Best Deals</h2>
            <Link href="/best-deals" className="learn-more">LEARN MORE</Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-item explore">
            <div className="hero-content">
              <h2 className="serif">Explore</h2>
              <Link href="/explore" className="learn-more">LEARN MORE</Link>
            </div>
          </div>

          <div className="hero-item buy">
            <div className="hero-content">
              <h2 className="serif">Buy</h2>
              <Link href="/buy" className="learn-more">LEARN MORE</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          margin-top: 2rem;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 1.5rem;
          height: 600px;
        }
        .hero-right {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 1.5rem;
        }
        .hero-item {
          position: relative;
          background-color: #1a1a1a;
          overflow: hidden;
          background-size: cover;
          background-position: center;
        }
        /* Added dark overlay for better text readability and premium feel */
        .hero-item::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%);
          z-index: 1;
        }
        .best-deals {
          background-image: url('/images/best-deals-hero.jpg');
        }
        .explore {
          background-image: url('https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000');
        }
        .buy {
          background-image: url('https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=1000');
        }
        .hero-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          padding: 3rem;
          color: #fff;
          z-index: 10;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .hero-content h2 {
          font-size: 2.25rem;
          font-weight: 400;
          font-style: italic;
          margin: 0;
          text-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .learn-more {
          align-self: flex-start;
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          border-bottom: 1px solid #fff;
          padding-bottom: 0.3rem;
          text-transform: uppercase;
          font-weight: 500;
          color: #fff;
          transition: border-color 0.3s;
        }
        .learn-more:hover {
          border-color: rgba(255,255,255,0.5);
        }
        
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr;
            height: auto;
          }
          .hero-item {
            height: 400px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
