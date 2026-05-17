import { Link } from 'react-router-dom';
import { useState } from 'react';

function Login() {
  const [showPass, setShowPass] = useState(false);

  return (
    <section className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <h1>Welcome Back to <span className="gradient-text">Pixer</span></h1>
          <p>Access your dashboard, manage orders, and explore premium digital products.</p>
          <div className="auth-features">
            <div className="auth-feature-item">✔ Access 10K+ Digital Products</div>
            <div className="auth-feature-item">✔ Secure Payment Gateway</div>
            <div className="auth-feature-item">✔ Instant Downloads</div>
          </div>
          <div className="auth-floating-cards">
            <div className="auth-float-card one">⚡ 25K+ Users</div>
            <div className="auth-float-card two">🏆 99% Satisfaction</div>
          </div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-wrapper">
          <h2>Sign In</h2>
          <p className="auth-subtitle">Enter your credentials to continue</p>
          <form>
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
            <div className="d-flex justify-content-between align-items-center mb-4">
              <label className="form-check-label"><input type="checkbox" className="form-check-input me-2" />Remember me</label>
              <a href="#" className="auth-link">Forgot password?</a>
            </div>
            <button type="button" className="btn btn-glow w-100 btn-lg">Sign In</button>
          </form>
          <p className="auth-switch mt-4">Don't have an account? <Link to="/register">Create one</Link></p>
        </div>
      </div>
    </section>
  );
}

export default Login;