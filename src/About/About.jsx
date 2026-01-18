import React from "react";

const About = () => {
  return (
    <>
      <section className="about-hero">
        <div className="hero-content">
          <h1>About Our Store</h1>
          <p>
            Your one-stop destination for quality products at the best prices.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <div className="about-text">
            <h2>Who We Are</h2>
            <p>
              We are a modern e-commerce platform committed to delivering
              premium products with a seamless shopping experience. From fashion
              to electronics, we carefully curate items that add value to your
              life.
            </p>
            <p>
              Our mission is to make online shopping simple, affordable, and
              trustworthy for everyone.
            </p>
          </div>

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              alt="About us"
            />
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Us</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>✔ Quality Products</h3>
            <p>Only the best products tested and approved for our customers.</p>
          </div>

          <div className="feature-card">
            <h3>🚚 Fast Delivery</h3>
            <p>Quick and reliable delivery right to your doorstep.</p>
          </div>

          <div className="feature-card">
            <h3>💳 Secure Payments</h3>
            <p>Your transactions are protected with top-grade security.</p>
          </div>

          <div className="feature-card">
            <h3>📞 24/7 Support</h3>
            <p>Our support team is always ready to help you.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
