import { useCart } from '../context/usecart';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function ProductDetails() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('description');
  const product = { id: 1, title: 'React Admin Dashboard', category: 'Dashboard', price: '₹999', rating: '4.9', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop' };

  return (
    <>
      <section className="page-hero" style={{padding:'80px 0'}}>
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 animate-fade-up">
              <div className="detail-image-box">
                <img src={product.image} alt={product.title} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                <div className="detail-badge-overlay">Preview</div>
              </div>
            </div>
            <div className="col-lg-6 animate-fade-up" style={{animationDelay:'0.2s'}}>
              <span className="pixer-category-tag mb-3 d-inline-block">{product.category}</span>
              <h1 className="detail-title">{product.title}</h1>
              <div className="detail-rating mb-3">⭐⭐⭐⭐⭐ <span>{product.rating} (128 reviews)</span></div>
              <p className="detail-desc">A professional admin dashboard template built with React, featuring clean UI, responsive layout, reusable components, charts, tables, and modern design patterns. Perfect for SaaS, CRM, and admin applications.</p>
              <h2 className="detail-price">{product.price}</h2>
              <div className="d-flex gap-3 mt-4 flex-wrap">
                <button className="btn btn-glow btn-lg" onClick={() => addToCart(product)}>🛒 Add to Cart</button>
                <button className="btn btn-outline-light btn-lg">👁 Live Preview</button>
              </div>
              <div className="detail-features mt-4">
                <div className="detail-feat">✔ React 19 + Vite</div>
                <div className="detail-feat">✔ Responsive Design</div>
                <div className="detail-feat">✔ 50+ Components</div>
                <div className="detail-feat">✔ Free Updates</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <div className="detail-tabs">
            {['description','reviews','faq'].map(tab => (
              <button key={tab} className={`detail-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="detail-tab-content mt-4">
            {activeTab === 'description' && (
              <div>
                <h4>Product Description</h4>
                <p>This premium React Admin Dashboard includes 50+ reusable components, 10+ page templates, chart integrations, authentication flows, and a complete design system built with modern React best practices.</p>
                <h5 className="mt-4">What's Included:</h5>
                <ul><li>Dashboard analytics pages</li><li>User management system</li><li>E-commerce product pages</li><li>Form components & validation</li><li>Chart & data visualization</li></ul>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div>
                {[['Rahul S.','Amazing dashboard! Clean code and great documentation.','⭐⭐⭐⭐⭐'],['Priya M.','Best admin template I have used. Worth every rupee.','⭐⭐⭐⭐⭐'],['Arjun K.','Good quality but would love more chart options.','⭐⭐⭐⭐']].map((r,i) => (
                  <div className="review-item" key={i}>
                    <div className="review-header"><strong>{r[0]}</strong><span>{r[2]}</span></div>
                    <p>{r[1]}</p>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'faq' && (
              <div>
                {[['Is this a one-time purchase?','Yes, pay once and get lifetime access with free updates.'],['Can I use it for commercial projects?','Absolutely! The license covers commercial use.'],['Do you provide support?','Yes, we offer 6 months of support via email.']].map((f,i) => (
                  <div className="faq-item" key={i}><h5>{f[0]}</h5><p>{f[1]}</p></div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;