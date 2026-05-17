import { Link } from 'react-router-dom';

function Home() {
  const featuredProducts = [
    { title: 'React Admin Dashboard', category: 'Dashboard', price: '₹999', rating: '⭐ 4.9', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop' },
    { title: 'Ecommerce UI Kit', category: 'UI Kit', price: '₹799', rating: '⭐ 4.8', image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400&h=300&fit=crop' },
    { title: 'Portfolio Source Code', category: 'Code', price: '₹499', rating: '⭐ 4.7', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6 animate-fade-up">
              <span className="hero-badge">🚀 #1 Digital Marketplace Platform</span>
              <h1 className="hero-title">Empower Your Business With <span className="gradient-text">Premium Digital</span> Assets</h1>
              <p className="hero-text">Pixer is a modern multivendor marketplace where creators, developers, and businesses buy and sell templates, UI kits, source code, dashboards, and digital services.</p>
              <div className="d-flex gap-3 flex-wrap mt-4">
                <Link to="/products" className="btn btn-glow btn-lg">Explore Marketplace</Link>
                <Link to="/register" className="btn btn-outline-light btn-lg">Become Vendor</Link>
              </div>
              <div className="hero-trust mt-4">
                <div className="trust-avatars">
                  <span className="trust-avatar" style={{background:'#6366f1'}}>V</span>
                  <span className="trust-avatar" style={{background:'#06b6d4'}}>A</span>
                  <span className="trust-avatar" style={{background:'#8b5cf6'}}>R</span>
                </div>
                <span className="trust-text">Trusted by 25K+ developers worldwide</span>
              </div>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="hero-3d-wrapper animate-fade-up" style={{animationDelay:'0.3s'}}>
                <div className="floating-card card-one"><h4>⚡ React Dashboard</h4><p>Premium admin template</p><span className="card-price">₹999</span></div>
                <div className="floating-card card-two"><h4>🎨 UI Design Kit</h4><p>Modern SaaS components</p><span className="card-price">₹799</span></div>
                <div className="floating-card card-three"><h4>💻 Source Code</h4><p>Frontend project files</p><span className="card-price">₹499</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-4 text-center">
            {[['10K+','Digital Products','📦'],['5K+','Active Vendors','👨‍💻'],['25K+','Happy Customers','😊'],['99%','Success Rate','🏆']].map((s,i) => (
              <div className="col-md-3 col-6" key={i}>
                <div className="stat-card animate-fade-up" style={{animationDelay:`${i*0.1}s`}}>
                  <div className="stat-icon">{s[2]}</div>
                  <h2>{s[0]}</h2>
                  <p>{s[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding light-section">
        <div className="container text-center">
          <span className="section-badge">Popular Categories</span>
          <h2 className="section-title mt-3">Explore By Category</h2>
          <p className="section-subtitle">Find professional digital assets organized by type</p>
          <div className="row g-4 mt-4">
            {[['🎨','UI Kits','Modern design systems','120+ items'],['💻','Source Code','Frontend & backend projects','85+ items'],['📊','Dashboards','Admin & analytics templates','65+ items'],['📱','Mobile UI','App screens & mobile kits','45+ items']].map((item, i) => (
              <div className="col-md-3 col-6" key={i}>
                <div className="category-box animate-fade-up" style={{animationDelay:`${i*0.1}s`}}>
                  <div className="category-icon">{item[0]}</div>
                  <h5>{item[1]}</h5>
                  <p>{item[2]}</p>
                  <span className="category-count">{item[3]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products with Images */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-badge">Featured Products</span>
            <h2 className="section-title mt-3">Top Selling Digital Products</h2>
            <p className="section-subtitle">High-quality products trusted by developers and startups</p>
          </div>
          <div className="row g-4">
            {featuredProducts.map((item, i) => (
              <div className="col-md-4" key={i}>
                <div className="pixer-product-card animate-fade-up" style={{animationDelay:`${i*0.15}s`}}>
                  <div className="pixer-product-img">
                    <img src={item.image} alt={item.title} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                    <div className="pixer-product-overlay">
                      <Link to="/product-details" className="btn btn-light btn-sm">Quick View</Link>
                    </div>
                  </div>
                  <div className="pixer-product-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="pixer-category-tag">{item.category}</span>
                      <span className="pixer-rating">{item.rating}</span>
                    </div>
                    <h5 className="pixer-product-name">{item.title}</h5>
                    <p className="pixer-product-desc">Professional digital product for developers, designers, startups, and businesses.</p>
                    <div className="pixer-product-bottom">
                      <span className="pixer-price">{item.price}</span>
                      <Link to="/product-details" className="btn btn-primary btn-sm">View Details</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding light-section">
        <div className="container text-center">
          <span className="section-badge">How It Works</span>
          <h2 className="section-title mt-3">Simple Marketplace Flow</h2>
          <p className="section-subtitle">Get started in 3 easy steps</p>
          <div className="row g-4 mt-4">
            {[['1','Browse Products','Search and explore thousands of premium digital products.','🔍'],['2','Purchase Securely','Add products to cart and checkout with secure payment.','🛒'],['3','Download Instantly','Access your purchased products and start building.','📥']].map((step, i) => (
              <div className="col-md-4" key={i}>
                <div className="work-card animate-fade-up" style={{animationDelay:`${i*0.15}s`}}>
                  <div className="step-icon">{step[3]}</div>
                  <div className="step-number">{step[0]}</div>
                  <h5>{step[1]}</h5>
                  <p>{step[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="container text-center">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title mt-3">What Our Users Say</h2>
          <div className="row g-4 mt-4">
            {[['Rahul S.','Full Stack Developer','Pixer saved me 100+ hours with ready-made templates. Amazing quality!','⭐⭐⭐⭐⭐'],['Priya M.','UI Designer','Best marketplace for design assets. The vendor tools are incredible.','⭐⭐⭐⭐⭐'],['Arjun K.','Startup Founder','We built our MVP using Pixer products. Highly recommended!','⭐⭐⭐⭐⭐']].map((t,i) => (
              <div className="col-md-4" key={i}>
                <div className="testimonial-card animate-fade-up" style={{animationDelay:`${i*0.15}s`}}>
                  <div className="testimonial-stars">{t[3]}</div>
                  <p className="testimonial-text">"{t[2]}"</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t[0][0]}</div>
                    <div><h6>{t[0]}</h6><span>{t[1]}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vendor CTA */}
      <section className="vendor-cta">
        <div className="container text-center">
          <h2 className="animate-fade-up">Start Selling Your Digital Products Today</h2>
          <p className="animate-fade-up" style={{animationDelay:'0.2s'}}>Join Pixer as a vendor and grow your business with a professional marketplace platform.</p>
          <Link to="/register" className="btn btn-light btn-lg animate-fade-up" style={{animationDelay:'0.3s'}}>Register as Vendor →</Link>
        </div>
      </section>
    </>
  );
}

export default Home;