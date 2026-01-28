"use client";
const FAQSection = () => {
  const faqs = [
    {
      question: "CAN I UPGRADE RAM OR STORAGE AFTER PURCHASE?",
      answer: "YES, IN MOST MODELS RAM AND STORAGE CAN BE UPGRADED. HOWEVER, UPGRADE OPTIONS DEPEND ON THE LAPTOP MODEL. PLEASE CHECK THE PRODUCT SPECIFICATIONS OR CONTACT SUPPORT BEFORE PURCHASING.",
      isOpen: true
    },
    {
      question: "WHICH LAPTOP IS BEST FOR MY NEEDS (WORK, STUDY, GAMING, OR DESIGN)?",
      answer: "",
      isOpen: false
    },
    {
      question: "DO THESE LAPTOPS COME WITH A WARRANTY?",
      answer: "",
      isOpen: false
    },
    {
      question: "HOW LONG DOES DELIVERY TAKE?",
      answer: "",
      isOpen: false
    },
  ];

  return (
    <section className="faq-section">
      <div className="container faq-container">
        <div className="faq-left">
          <h2 className="serif italic">FAQ</h2>
          <p className="faq-subtitle">GOT QUESTIONS? WE&apos;VE COVERED THE MOST COMMON ONES HERE.</p>
          <button className="ask-me-btn serif italic">ASK ME</button>
        </div>

        <div className="faq-right">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item ${faq.isOpen ? 'open' : ''}`}>
              <div className="faq-question">
                <span>{faq.question}</span>
                <span className="icon">{faq.isOpen ? 'v' : '^'}</span>
              </div>
              {faq.isOpen && <div className="faq-answer">{faq.answer}</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="container brand-logos">
        <div className="brand-logos-container">
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="brand-logo-img" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/18/Dell_logo_2016.svg" alt="Dell" className="brand-logo-img" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Lenovo_logo_2015.svg" alt="Lenovo" className="brand-logo-img" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg" alt="Asus" className="brand-logo-img" />
        </div>
      </div>

      <style jsx>{`
        .faq-section {
          padding: 8rem 0;
          background: #fff;
        }
        .brand-logos {
          margin-top: 8rem;
        }
        .brand-logos-container {
          display: flex;
          justify-content: space-around;
          align-items: center;
          opacity: 1;
        }
        .brand-logo-img {
          height: 40px;
          max-width: 150px;
          object-fit: contain;
        }
        .faq-container {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 6rem;
        }
        .faq-left h2 {
          font-size: 4rem;
          font-weight: 400;
          margin-bottom: 1rem;
        }
        .faq-subtitle {
          font-size: 0.875rem;
          letter-spacing: 0.1em;
          color: #333;
          margin-bottom: 3rem;
          max-width: 300px;
        }
        .ask-me-btn {
          background: #000;
          border: none;
          padding: 1.25rem 4rem;
          font-size: 1.75rem;
          border-radius: 100px;
          cursor: pointer;
          color: #fff;
          transition: transform 0.2s;
        }
        .ask-me-btn:hover {
          transform: scale(1.05);
        }
        .faq-right {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .faq-item {
          border: 1px solid #000;
          padding: 2rem;
        }
        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 500;
          font-size: 0.875rem;
          letter-spacing: 0.05em;
        }
        .faq-answer {
          margin-top: 1.5rem;
          font-size: 0.75rem;
          line-height: 1.6;
          color: #333;
          letter-spacing: 0.05em;
          max-width: 90%;
        }
        @media (max-width: 768px) {
          .faq-container {
            grid-template-columns: 1fr;
          }
          .brand-logos-container {
            flex-wrap: wrap;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default FAQSection;
