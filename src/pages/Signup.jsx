
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserRound, Mail, Phone, LockKeyhole, Eye, EyeOff, ArrowRight, Shirt } from 'lucide-react';
import './Auth.css';

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState('');

  const updateField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage('Passwords do not match. Please check again.');
      return;
    }

    setMessage('Your registration form is ready. Account creation will be enabled after secure backend integration.');
  };

  return (
    <main className="auth-page">
      <section className="auth-visual signup-visual">
        <div className="auth-visual-overlay" />
        <Link to="/" className="auth-brand">
          <span><Shirt size={24} /></span>
          SNOW<span>.</span>
        </Link>

        <div className="auth-visual-copy">
          <span>JOIN THE SNOW EXPERIENCE</span>
          <h1>A little more convenience in every day.</h1>
          <p>Create your account and get ready for an easier way to care for your clothes.</p>
        </div>

        <div className="auth-visual-bottom">
          <span>CARE IN EVERY DETAIL.</span>
          <span>© SNOW LAUNDRY</span>
        </div>
      </section>

      <section className="auth-form-side">
        <motion.div
          className="auth-card signup-card"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="auth-mobile-brand">
            <Shirt size={22} /> SNOW<span>.</span>
          </Link>

          <span className="auth-eyebrow">CREATE CUSTOMER ACCOUNT</span>
          <h2>Join SNOW.</h2>
          <p className="auth-subtitle">Enter your details to get started.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="signup-name">Full name</label>
            <div className="auth-input-wrap">
              <UserRound size={18} />
              <input
                id="signup-name"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Your full name"
                autoComplete="name"
                minLength="2"
                required
              />
            </div>

            <label htmlFor="signup-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="signup-email"
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="signup-phone">Mobile number</label>
            <div className="auth-input-wrap">
              <Phone size={18} />
              <input
                id="signup-phone"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={updateField}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                title="Enter a 10-digit mobile number"
                autoComplete="tel"
                required
              />
            </div>

            <label htmlFor="signup-password">Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="At least 8 characters"
                minLength="8"
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <label htmlFor="signup-confirm">Confirm password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="signup-confirm"
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={updateField}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
              />
            </div>

            <button className="auth-submit-btn" type="submit">
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          {message && <div className="auth-message" role="status">{message}</div>}

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          <Link to="/" className="auth-back-link">← Back to website</Link>
        </motion.div>
      </section>
    </main>
  );
}

export default Signup;
