"use client";

const FeatureShowcase = () => {
  return (
    <section className="feature-showcase">
      <div className="container showcase-container">
        <img src="/images/laptop-showcase.png" alt="Laptop Features" className="showcase-img" />
      </div>

      <style jsx>{`
        .feature-showcase {
          width: 100%;
          height: 869px;
          background: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }
        .showcase-container {
          width: 1440px;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .showcase-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          opacity: 1;
        }
        @media (max-width: 1440px) {
          .feature-showcase {
            height: auto;
            aspect-ratio: 1440 / 869;
          }
        }
      `}</style>
    </section>
  );
};

export default FeatureShowcase;
