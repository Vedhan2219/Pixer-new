function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container text-center">

          <span className="contact-badge">
            📩 Get In Touch
          </span>

          <h1 className="contact-title">
            Let’s Build The Future Of Digital Commerce Together
          </h1>

          <p className="contact-description">
            Contact Pixer for marketplace support, partnerships,
            vendor onboarding, product inquiries, and professional
            digital solutions for your business.
          </p>

        </div>
      </section>

      {/* Contact Info */}
      <section className="contact-info-section">
        <div className="container">

          <div className="row g-4">

            <div className="col-md-4">
              <div className="contact-info-card">

                <div className="contact-icon">
                  📍
                </div>

                <h4>Office Location</h4>

                <p>
                  Hyderabad, Telangana, India
                </p>

              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-info-card">

                <div className="contact-icon">
                  📧
                </div>

                <h4>Email Address</h4>

                <p>
                  support@pixer.com
                </p>

              </div>
            </div>

            <div className="col-md-4">
              <div className="contact-info-card">

                <div className="contact-icon">
                  📞
                </div>

                <h4>Phone Number</h4>

                <p>
                  +91 98765 43210
                </p>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <div className="container">

          <div className="contact-form-wrapper">

            <div className="row align-items-center">

              {/* Left */}
              <div className="col-lg-5">

                <span className="small-contact-title">
                  CONTACT OUR TEAM
                </span>

                <h2 className="form-main-title">
                  Send Us Your Message
                </h2>

                <p className="form-description">
                  Our professional support team is ready to help you
                  with marketplace solutions, vendor registration,
                  technical support, and business partnerships.
                </p>

                <div className="contact-features">

                  <div className="feature-item">
                    ✔ Professional Marketplace Support
                  </div>

                  <div className="feature-item">
                    ✔ Fast Response System
                  </div>

                  <div className="feature-item">
                    ✔ Vendor & Business Assistance
                  </div>

                  <div className="feature-item">
                    ✔ 24/7 Customer Guidance
                  </div>

                </div>

              </div>

              {/* Right */}
              <div className="col-lg-7">

                <form className="professional-contact-form">

                  <div className="row">

                    <div className="col-md-6 mb-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Full Name"
                      />
                    </div>

                    <div className="col-md-6 mb-4">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email Address"
                      />
                    </div>

                  </div>

                  <div className="mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                    />
                  </div>

                  <div className="mb-4">
                    <textarea
                      rows="6"
                      className="form-control"
                      placeholder="Write your message..."
                    ></textarea>
                  </div>

                  <button className="btn btn-primary btn-lg submit-btn">
                    Send Message
                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;