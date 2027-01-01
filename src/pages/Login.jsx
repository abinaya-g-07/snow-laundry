
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight, Shirt } from 'lucide-react';
import './Auth.css';

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Authentication will be connected to the secure backend next.
    setError('Your login form is ready. Secure account authentication will be enabled when the backend is connected.');
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-overlay" />
        <Link to="/" className="auth-brand">
          <span><Shirt size={24} /></span>
          SNOW<span>.</span>
        </Link>

        <div className="auth-visual-copy">
          <span>WELCOME BACK</span>
          <h1>Your laundry care, all in one place.</h1>
          <p>Manage your bookings, follow your orders and enjoy a simpler laundry experience.</p>
        </div>

        <div className="auth-visual-bottom">
          <span>FRESHNESS, MADE EFFORTLESS.</span>
          <span>© SNOW LAUNDRY</span>
        </div>
      </section>

      <section className="auth-form-side">
        <motion.div
          className="auth-card"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="auth-mobile-brand">
            <Shirt size={22} /> SNOW<span>.</span>
          </Link>

          <span className="auth-eyebrow">CUSTOMER ACCOUNT</span>
          <h2>Welcome back!</h2>
          <p className="auth-subtitle">Sign in to continue to your account.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button className="auth-submit-btn" type="submit">
              Sign In <ArrowRight size={18} />
            </button>
          </form>

          {error && <div className="auth-message" role="alert">{error}</div>}

          <p className="auth-switch">
            Don't have an account? <Link to="/signup">Create account</Link>
          </p>

          <Link to="/" className="auth-back-link">← Back to website</Link>
        </motion.div>
      </section>
    </main>
  );
}

export default Login;
