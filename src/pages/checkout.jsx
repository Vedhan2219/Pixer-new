import { useState } from 'react';
import { useCart } from '../context/usecart';

function Checkout() {
  const { cart } = useCart();
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState('card');

  const getNumericPrice = (price) => parseFloat(String(price).replace(/[^0-9.]/g, '')) || 0;
  const subtotal = cart.reduce((sum, item) => sum + getNumericPrice(item.price), 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const steps = [{ num: 1, label: 'Shipping' }, { num: 2, label: 'Payment' }, { num: 3, label: 'Confirm' }];

  return (
    <>
      <section className="page-hero" style={{padding:'60px 0'}}>
        <div className="container text-center">
          <h1 className="page-hero-title">Checkout</h1>
          <div className="checkout-steps mt-4">
            {steps.map(s => (
              <div key={s.num} className={`checkout-step ${step >= s.num ? 'active' : ''}`}>
                <div className="step-circle">{step > s.num ? '✓' : s.num}</div>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding light-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="checkout-card animate-fade-up">
                {step === 1 && (
                  <>
                    <h3>Shipping Information</h3>
                    <div className="row g-3 mt-3">
                      <div className="col-md-6"><label>Full Name</label><input className="form-control" placeholder="John Doe" /></div>
                      <div className="col-md-6"><label>Phone</label><input className="form-control" placeholder="+91 98765 43210" /></div>
                      <div className="col-12"><label>Email</label><input className="form-control" placeholder="you@example.com" /></div>
                      <div className="col-12"><label>Address</label><input className="form-control" placeholder="Street address" /></div>
                      <div className="col-md-4"><label>City</label><input className="form-control" placeholder="Hyderabad" /></div>
                      <div className="col-md-4"><label>State</label><input className="form-control" placeholder="Telangana" /></div>
                      <div className="col-md-4"><label>PIN Code</label><input className="form-control" placeholder="500001" /></div>
                    </div>
                    <button className="btn btn-glow btn-lg mt-4" onClick={() => setStep(2)}>Continue to Payment →</button>
                  </>
                )}
                {step === 2 && (
                  <>
                    <h3>Payment Method</h3>
                    <div className="payment-methods mt-3">
                      {[['card','💳','Credit / Debit Card'],['upi','📱','UPI Payment'],['cod','🏠','Cash on Delivery']].map(m => (
                        <div key={m[0]} className={`payment-option ${payMethod === m[0] ? 'active' : ''}`} onClick={() => setPayMethod(m[0])}>
                          <span className="pay-icon">{m[1]}</span>
                          <span>{m[2]}</span>
                        </div>
                      ))}
                    </div>
                    {payMethod === 'card' && (
                      <div className="row g-3 mt-3">
                        <div className="col-12"><label>Card Number</label><input className="form-control" placeholder="1234 5678 9012 3456" /></div>
                        <div className="col-md-6"><label>Expiry</label><input className="form-control" placeholder="MM/YY" /></div>
                        <div className="col-md-6"><label>CVV</label><input className="form-control" placeholder="•••" /></div>
                      </div>
                    )}
                    <div className="d-flex gap-3 mt-4">
                      <button className="btn btn-outline-secondary btn-lg" onClick={() => setStep(1)}>← Back</button>
                      <button className="btn btn-glow btn-lg" onClick={() => setStep(3)}>Review Order →</button>
                    </div>
                  </>
                )}
                {step === 3 && (
                  <>
                    <h3>Order Confirmation</h3>
                    <div className="order-review mt-3">
                      {cart.map((item, i) => (
                        <div className="order-review-item" key={i}>
                          <span>{item.title}</span><span>{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <div className="d-flex gap-3 mt-4">
                      <button className="btn btn-outline-secondary btn-lg" onClick={() => setStep(2)}>← Back</button>
                      <button className="btn btn-glow btn-lg" onClick={() => alert('🎉 Order placed successfully!')}>Place Order ₹{total}</button>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="cart-summary">
                <h4>Order Summary</h4>
                <div className="summary-row"><span>Items ({cart.length})</span><span>₹{subtotal}</span></div>
                <div className="summary-row"><span>Tax (18%)</span><span>₹{tax}</span></div>
                <div className="summary-row total"><span>Total</span><span>₹{total}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Checkout;
