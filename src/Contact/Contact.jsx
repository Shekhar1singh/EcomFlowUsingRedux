import React from "react";

const Contact = () => {
  return (
    <>
      <section class="contact-hero">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Get in touch with us!</p>
      </section>

      <section class="contact-section">
        <div class="contact-container">
          <div class="contact-info">
            <h2>Get In Touch</h2>
            <p>
              Have questions about your order or our products? Reach out
              anytime.
            </p>

            <div class="info-box">
              <span>📍</span>
              <p>123 Market Street, New Delhi, India</p>
            </div>

            <div class="info-box">
              <span>📧</span>
              <p>support@yourstore.com</p>
            </div>

            <div class="info-box">
              <span>📞</span>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div class="contact-form">
            <h2>Send Message</h2>
            <form>
              <div class="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>

              <div class="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>

              <div class="form-group">
                <input type="text" placeholder="Subject" />
              </div>

              <div class="form-group">
                <textarea
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
