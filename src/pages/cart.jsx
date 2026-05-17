import { useCart } from '../context/usecart';
import { Link } from 'react-router-dom';

function Cart() {
  const { cart, removeFromCart } = useCart();

  const getNumericPrice = (price) => {
    const num = String(price).replace(/[^0-9.]/g, '');
    return parseFloat(num) || 0;
  };

  const subtotal = cart.reduce((sum, item) => sum + getNumericPrice(item.price), 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  if (cart.length === 0) {
    return (
      <section className="section-padding text-center" style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div>
          <div style={{fontSize:'80px',marginBottom:'20px'}}>🛒</div>
          <h2>Your Cart is Empty</h2>
          <p className="text-muted mb-4">Looks like you haven't added any products yet.</p>
          <Link to="/products" className="btn btn-glow btn-lg">Browse Products</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero" style={{padding:'60px 0'}}>
        <div className="container text-center">
          <h1 className="page-hero-title">Shopping Cart</h1>
          <p className="page-hero-text">{cart.length} item(s) in your cart</p>
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-8">
              {cart.map((item, i) => (
                <div className="cart-item animate-fade-up" key={i} style={{animationDelay:`${i*0.1}s`}}>
                  <div className="cart-item-img"><span>{item.category || '📦'}</span></div>
                  <div className="cart-item-info">
                    <h5>{item.title}</h5>
                    <span className="pixer-category-tag">{item.category}</span>
                  </div>
                  <div className="cart-item-price">{item.price}</div>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              ))}
            </div>
            <div className="col-lg-4">
              <div className="cart-summary">
                <h4>Order Summary</h4>
                <div className="summary-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="summary-row"><span>Tax (18% GST)</span><span>₹{tax}</span></div>
                <div className="summary-row total"><span>Total</span><span>₹{total}</span></div>
                <Link to="/checkout" className="btn btn-glow w-100 btn-lg mt-3">Proceed to Checkout</Link>
                <Link to="/products" className="btn btn-outline-secondary w-100 mt-2">Continue Shopping</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cart;
