"use client";
import Link from 'next/link';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="top-bar">
          <div className="faq-link">
            <Link href="/faq">FAQ</Link>
          </div>
          <div className="logo">
            <Link href="/">AIKYA VENTURES</Link>
          </div>
          <div className="auth-cart">
            <Link href="/signup">SIGN UP</Link>
            <Link href="/cart">MY CART</Link>
          </div>
        </div>

        <div className="search-section">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="" />
          </div>
        </div>

        <nav className="main-nav">
          <ul>
            <li><Link href="/">HOME</Link></li>
            <li><Link href="/products">PRODUCTS</Link></li>
            <li><Link href="/bulk-orders">BULK ORDERS</Link></li>
            <li><Link href="/categories">CATEGORIES</Link></li>
            <li><Link href="/about">ABOUT</Link></li>
            <li><Link href="/review">REVIEW</Link></li>
            <li><Link href="/stores">STORES</Link></li>
            <li><Link href="/contact">CONTACT</Link></li>
          </ul>
        </nav>
      </div>

      <style jsx>{`
        .header {
          width: 100%;
          padding-top: 50px;
          display: flex;
          justify-content: center;
          background: #fff;
        }
        .header-content {
          width: 1169px;
          height: 124px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-bottom: 8px;
        }
        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 40px;
        }
        .faq-link, .auth-cart {
          flex: 1;
          font-size: 11px;
          letter-spacing: 0.08em;
          color: #333;
          text-transform: uppercase;
          font-weight: 500;
        }
        .auth-cart {
          display: flex;
          justify-content: flex-end;
          gap: 25px;
        }
        .logo {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 400;
          font-style: italic;
          line-height: 1;
          letter-spacing: 0.02em;
          text-align: center;
          color: #1a1a1a;
          margin: 0 auto;
        }
        .search-section {
          width: 100%;
          display: flex;
          justify-content: center;
        }
        .search-bar {
          width: 100%;
          border: 1px solid #000;
          border-radius: 50px;
          height: 34px;
          display: flex;
          align-items: center;
          padding: 0 15px;
        }
        .search-icon {
          font-size: 14px;
          margin-right: 10px;
          color: #333;
        }
        .search-bar input {
          border: none;
          outline: none;
          width: 100%;
          font-size: 12px;
          background: transparent;
        }
        .main-nav {
          width: 100%;
        }
        .main-nav ul {
          display: flex;
          justify-content: space-between;
          padding: 0;
        }
        .main-nav li {
          font-size: 11px;
          letter-spacing: 0.1em;
          font-weight: 600;
          color: #333;
          text-transform: uppercase;
        }
        @media (max-width: 1200px) {
          .header-content {
            width: 95%;
          }
        }
        @media (max-width: 768px) {
          .header-content {
            height: auto;
          }
          .top-bar {
            flex-direction: column;
            height: auto;
            gap: 10px;
          }
          .main-nav ul {
            flex-wrap: wrap;
            justify-content: center;
            gap: 15px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
