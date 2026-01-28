"use client";
const Footer = () => {
  const footerLinks = [
    { title: "PRODUCTS", links: ["PRODUCTS", "PRODUCTS", "PRODUCTS", "PRODUCTS"] },
    { title: "BRANDS", links: ["BRANDS", "BRANDS", "BRANDS", "BRANDS", "BRANDS", "BRANDS"] },
    { title: "SUPPPORT", links: ["SUPPPORT", "SUPPPORT", "SUPPPORT", "SUPPPORT", "SUPPPORT"] },
    { title: "COMPANY", links: ["COMPANY", "COMPANY", "COMPANY", "COMPANY"] },
    { title: "LEGAL", links: ["LEGAL", "LEGAL", "LEGAL", "LEGAL", "LEGAL", "LEGAL", "LEGAL"] },
  ];

  return (
    <footer className="footer">
      <div className="container logo-footer-top">
        <div className="brand-logo">Logo</div>
      </div>

      <div className="newsletter-section">
        <div className="container newsletter-content">
          <h2 className="serif italic">Subscribe to our newsletter</h2>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">SUBSCRIBE</button>
          </div>
        </div>
      </div>

      <div className="container footer-links">
        {footerLinks.map((column, i) => (
          <div key={i} className="link-column">
            <h4 className="column-title">{column.title}</h4>
            {column.links.map((link, j) => (
              <a key={j} href="#" className="footer-link">{link}</a>
            ))}
          </div>
        ))}
      </div>

      <div className="container copyright">
        <p>2017 Copyright information goes here.</p>
      </div>

      <style jsx>{`
        .footer {
          padding-top: 5rem;
          padding-bottom: 2rem;
          border-top: 1px solid var(--border);
        }
        .logo-footer-top {
          display: flex;
          justify-content: center;
          margin-bottom: 2rem;
        }
        .brand-logo {
          background: #d9d9d9;
          padding: 0.5rem 1.5rem;
          font-size: 0.75rem;
          color: #333;
        }
        .newsletter-section {
          background-color: #f9f9f9;
          padding: 3rem 0;
          margin-bottom: 8rem;
          border-bottom: 1px solid #eee;
        }
        .newsletter-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .newsletter-content h2 {
          font-size: 2.5rem;
          font-weight: 400;
        }
        .newsletter-form {
          display: flex;
          width: 50%;
          border: 1px solid #333;
        }
        .newsletter-form input {
          flex: 1;
          padding: 1rem 1.5rem;
          border: none;
          background: #fff;
          font-size: 0.875rem;
        }
        .newsletter-form button {
          padding: 1rem 2.5rem;
          border: none;
          background: #333;
          color: #fff;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          cursor: pointer;
        }
        .footer-links {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6rem;
        }
        .link-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .column-title {
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          margin-bottom: 1rem;
          color: #333;
        }
        .footer-link {
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          color: #666;
          text-decoration: none;
        }
        .copyright {
          text-align: center;
          font-size: 0.75rem;
          color: #999;
          margin-top: 4rem;
        }
        @media (max-width: 900px) {
          .newsletter-content {
            flex-direction: column;
            gap: 2rem;
            text-align: center;
          }
          .newsletter-form {
            width: 100%;
          }
          .footer-links {
            flex-wrap: wrap;
            gap: 3rem;
            justify-content: center;
          }
          .link-column {
            min-width: 150px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
