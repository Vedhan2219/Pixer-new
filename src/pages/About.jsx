function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container text-center">
          <span className="about-badge">
            🚀 About Pixer Marketplace
          </span>

          <h1 className="about-title">
            The Future Of Digital Commerce Starts Here
          </h1>

          <p className="about-text">
            Pixer is a modern multivendor digital marketplace platform
            where developers, designers, startups, and businesses can
            buy and sell premium digital products globally.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <div className="about-image-card">
                <div className="about-glow"></div>

                <div className="about-floating-card one">
                  <h5>10K+</h5>
                  <p>Digital Products</p>
                </div>

                <div className="about-floating-card two">
                  <h5>5K+</h5>
                  <p>Active Vendors</p>
                </div>

                <div className="about-floating-card three">
                  <h5>99%</h5>
                  <p>Customer Satisfaction</p>
                </div>
              </div>
            </div>

            <div className="col-lg-6 mt-5 mt-lg-0">
              <span className="section-small-title">
                OUR MISSION
              </span>

              <h2 className="section-main-title">
                Empowering Creators Through A Professional Marketplace
              </h2>

              <p className="section-description">
                We help creators, developers, and digital businesses
                showcase their products to a global audience through
                a secure, scalable, and modern ecommerce platform.
              </p>

              <div className="feature-list">

                <div className="feature-item">
                  <span>✔</span>
                  <p>Premium UI & UX Experience</p>
                </div>

                <div className="feature-item">
                  <span>✔</span>
                  <p>Modern React Marketplace Architecture</p>
                </div>

                <div className="feature-item">
                  <span>✔</span>
                  <p>Secure Digital Product Delivery</p>
                </div>

                <div className="feature-item">
                  <span>✔</span>
                  <p>Responsive SaaS-Style Interface</p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container text-center">

          <h2 className="section-main-title">
            What Pixer Provides
          </h2>

          <p className="section-description mx-auto">
            A complete digital marketplace ecosystem for creators,
            developers, agencies, startups, and businesses.
          </p>

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <div className="service-card">
                <div className="service-icon">💻</div>
                <h4>Source Code Marketplace</h4>
                <p>
                  Buy and sell frontend, backend, and full-stack
                  development projects.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <div className="service-icon">🎨</div>
                <h4>UI & Design Assets</h4>
                <p>
                  Premium UI kits, templates, dashboards,
                  icons, and design systems.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <div className="service-icon">🚀</div>
                <h4>Vendor Growth Platform</h4>
                <p>
                  Powerful dashboards and analytics tools
                  for digital product vendors.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container text-center">

          <h2>
            Start Building & Selling Digital Products Today
          </h2>

          <p>
            Join thousands of developers and creators using
            Pixer to grow their digital business worldwide.
          </p>

          <button className="btn btn-light btn-lg">
            Explore Marketplace
          </button>

        </div>
      </section>
    </>
  );
}

export default About;