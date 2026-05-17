import { Link } from 'react-router-dom';
import { useState } from 'react';

function Register() {
  const [showPass, setShowPass] = useState(false);

  return (
    <section className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <h1>Join the <span className="gradient-text">Pixer</span> Community</h1>
          <p>Create your account and start buying or selling premium digital products today.</p>
          <div className="auth-features">
            <div className="auth-feature-item">✔ Free Account Setup</div>
            <div className="auth-feature-item">✔ Sell as Vendor or Buy as Customer</div>
            <div className="auth-feature-item">✔ Secure & Trusted Platform</div>
          </div>
          <div className="auth-floating-cards">
            <div className="auth-float-card one">🚀 5K+ Vendors</div>
            <div className="auth-float-card two">💰 ₹10Cr+ Revenue</div>
          </div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-wrapper">
          <h2>Create Account</h2>
          <p className="auth-subtitle">Fill in your details to get started</p>
          <form>
            <div className="auth-field">
              <label>Full Name</label>
              <input type="text" className="form-control" placeholder="John Doe" />
            </div>
            <div className="auth-field">
              <label>Email Address</label>
              <input type="email" className="form-control" placeholder="you@example.com" />
            </div>
            <div className="auth-field">
              <label>Password</label>
              <div className="position-relative">
                <input type={showPass ? "text" : "password"} className="form-control" placeholder="••••••••" />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
            </div>
            <div className="auth-field">
              <label>I want to</label>
              <select className="form-control">
                <option>Buy Products</option>
                <option>Sell as Vendor</option>
              </select>
            </div>
            <label className="form-check-label mb-3"><input type="checkbox" className="form-check-input me-2" />I agree to Terms & Conditions</label>
            <button type="button" className="btn btn-glow w-100 btn-lg">Create Account</button>
          </form>
          <p className="auth-switch mt-4">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </section>
  );
}

export default Register;