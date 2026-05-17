import { useState } from 'react';
import ProductCard from '../components/ProductCard';

const allProducts = [
  { id: 1, title: 'React Admin Dashboard', category: 'Dashboard', price: '₹999', rating: '4.9', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop' },
  { id: 2, title: 'Ecommerce UI Kit', category: 'UI Kit', price: '₹799', rating: '4.8', image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400&h=300&fit=crop' },
  { id: 3, title: 'Portfolio Source Code', category: 'Code', price: '₹499', rating: '4.7', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop' },
  { id: 4, title: 'SaaS Landing Page', category: 'Template', price: '₹599', rating: '4.8', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop' },
  { id: 5, title: 'Mobile App UI Kit', category: 'UI Kit', price: '₹899', rating: '4.9', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop' },
  { id: 6, title: 'Blog CMS Dashboard', category: 'Dashboard', price: '₹699', rating: '4.6', image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&h=300&fit=crop' },
  { id: 7, title: 'Social Media Template', category: 'Template', price: '₹399', rating: '4.5', image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=300&fit=crop' },
  { id: 8, title: 'API Starter Kit', category: 'Code', price: '₹549', rating: '4.7', image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&h=300&fit=crop' },
  { id: 9, title: 'Analytics Dashboard Pro', category: 'Dashboard', price: '₹1299', rating: '4.9', image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=400&h=300&fit=crop' },
];

const categories = ['All', 'Dashboard', 'UI Kit', 'Code', 'Template'];

function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = allProducts.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <section className="page-hero">
        <div className="container text-center">
          <span className="hero-badge">🛍 Digital Marketplace</span>
          <h1 className="page-hero-title">Product Marketplace</h1>
          <p className="page-hero-text">Discover premium digital products for your next project</p>
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <div className="products-toolbar">
            <div className="filter-pills">
              {categories.map(cat => (
                <button key={cat} className={`filter-pill ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>{cat}</button>
              ))}
            </div>
            <div className="search-box">
              <input type="text" placeholder="🔍 Search products..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>

          <div className="row g-4 mt-3">
            {filtered.map((product) => (
              <div className="col-md-4" key={product.id}>
                <ProductCard {...product} />
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-5">
                <h3>No products found</h3>
                <p className="text-muted">Try a different search or category</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Products;