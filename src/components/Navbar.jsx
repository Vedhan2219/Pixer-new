import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/usecart'
import { useState, useEffect } from 'react'

function Navbar() {
  const { cart } = useCart()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (path) => location.pathname === path ? 'nav-link active-link' : 'nav-link'

  return (
    <nav className={`navbar navbar-expand-lg sticky-top ${scrolled ? 'navbar-scrolled' : 'navbar-top'}`}>
      <div className="container">
        <Link className="navbar-brand" to="/">
          <span className="brand-text">⚡ Pixer</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className={isActive('/')} to="/">Home</Link></li>
            <li className="nav-item"><Link className={isActive('/about')} to="/about">About</Link></li>
            <li className="nav-item"><Link className={isActive('/products')} to="/products">Products</Link></li>
            <li className="nav-item"><Link className={isActive('/contact')} to="/contact">Contact</Link></li>
            <li className="nav-item"><Link className={isActive('/user-dashboard')} to="/user-dashboard">User Dashboard</Link></li>
            <li className="nav-item"><Link className={isActive('/vendor-dashboard')} to="/vendor-dashboard">Vendor Dashboard</Link></li>
          </ul>

          <div className="ms-lg-3 d-flex align-items-center gap-2">
            <Link to="/cart" className="btn btn-cart position-relative">
              🛒
              {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
            </Link>
            <Link to="/login" className="btn btn-nav-outline">Login</Link>
            <Link to="/register" className="btn btn-nav-primary">Register</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar