import { Link } from 'react-router-dom'
import { FaGithub, FaTwitter, FaLinkedin, FaHeart } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-gradient-line"></div>
      <div className="container">
        <div className="row g-4 py-5">
          <div className="col-lg-4">
            <h3 className="footer-brand">⚡ Pixer</h3>
            <p className="footer-desc">Premium digital marketplace where creators sell templates, UI kits, source code, and digital assets globally.</p>
            <div className="footer-socials">
              <a href="#"><FaGithub /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedin /></a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="col-6 col-lg-2">
            <h6 className="footer-heading">Categories</h6>
            <ul className="footer-links">
              <li><a href="#">UI Kits</a></li>
              <li><a href="#">Dashboards</a></li>
              <li><a href="#">Source Code</a></li>
              <li><a href="#">Templates</a></li>
            </ul>
          </div>
          <div className="col-lg-4">
            <h6 className="footer-heading">Newsletter</h6>
            <p className="footer-desc">Get updates on new digital products and marketplace features.</p>
            <div className="footer-newsletter">
              <input type="email" placeholder="your@email.com" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Pixer. Made with <FaHeart className="text-danger" /> in India</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer