"use client";
import Link from 'next/link';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="container about-container">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="about-content">
          <h2 className="serif">About Aikya Website</h2>
          <div className="learn-more-wrapper">
            <Link href="/about" className="learn-more">LEARN MORE</Link>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-image">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" alt="John Doe" />
          </div>
          <div className="profile-info">
            <h3 className="serif">John Doe</h3>
            <p>
              Everyone realizes why a new common language would be desirable: one could
              refuse to pay expensive translators. To achieve this, it would be necessary to
              have uniform grammar, pronunciation.
            </p>
            <Link href="/john-doe" className="more-about">MORE ABOUT JOHN</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          padding: 80px 0;
          background-color: #ffffff;
          display: flex;
          justify-content: center;
          width: 100%;
        }
        .about-container {
          width: 1169px;
          height: 480px;
          display: flex;
          justify-content: space-between;
          align-items: stretch;
          background-color: #b8d8be;
          padding: 60px;
          border-radius: 4px;
          position: relative;
          overflow: hidden;
          /* Abstract background design */
        }
        .about-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(0,0,0,0) 100%);
          z-index: 1;
        }
        /* Decorative wavy shapes */
        .shape {
          position: absolute;
          background: rgba(255,255,255,0.15);
          border-radius: 50%;
          z-index: 1;
        }
        .shape-1 { width: 800px; height: 800px; top: -400px; left: -200px; transform: rotate(-20deg); border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        .shape-2 { width: 600px; height: 600px; bottom: -300px; right: -100px; background: rgba(255,255,255,0.1); border-radius: 60% 40% 30% 70% / 50% 60% 40% 50%; }

        .about-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          z-index: 2;
          flex: 1;
        }
        .about-content h2 {
          font-size: 3.2rem;
          font-weight: 400;
          font-style: italic;
          color: #556b5e;
          line-height: 1.1;
          margin: 0;
          letter-spacing: -0.01em;
          opacity: 0.8;
        }
        .learn-more {
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          padding-bottom: 0.4rem;
          text-transform: uppercase;
          font-weight: 600;
          color: #556b5e;
          width: fit-content;
          transition: opacity 0.3s;
        }
        .learn-more:hover {
          opacity: 0.6;
        }
        .profile-card {
          background: white;
          padding: 3.5rem 3rem;
          width: 400px;
          text-align: center;
          position: relative;
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: -20px 0; /* Aligning center but allowing height flow */
          align-self: center;
        }
        .profile-image {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          overflow: hidden;
          margin: -100px auto 2rem;
          border: 1px solid #eee;
          background: #fff;
        }
        .profile-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .profile-info h3 {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          font-style: italic;
          color: #444;
          font-weight: 400;
        }
        .profile-info p {
          font-size: 0.85rem;
          line-height: 1.8;
          color: #777;
          margin-bottom: 2.5rem;
          font-weight: 400;
          max-width: 300px;
        }
        .more-about {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          font-weight: 600;
          color: #333;
        }
        @media (max-width: 1200px) {
          .about-container {
            width: 95%;
          }
        }
        @media (max-width: 1000px) {
          .about-container {
            height: auto;
            flex-direction: column;
            text-align: center;
            gap: 10rem;
            padding: 60px 40px;
          }
          .about-content {
            height: 200px;
          }
          .profile-image {
             margin-top: 0;
          }
          .profile-card {
            width: 100%;
            margin-top: 40px;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
