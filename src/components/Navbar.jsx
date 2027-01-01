
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shirt, Menu, X, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <div className="brand-icon">
          <Shirt size={24} />
        </div>

        <div className="brand-name">
          <span>SNOW</span>
          <small>LAUNDRY</small>
        </div>
      </Link>

      <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
        {navLinks.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={closeMenu}
            className={location.pathname === item.path ? 'active' : ''}
          >
            {item.name}
          </Link>
        ))}

        <div className="mobile-nav-actions">
          <Link to="/login" onClick={closeMenu} className="mobile-login">
            Login
          </Link>
          <Link to="/booking" onClick={closeMenu} className="mobile-book">
            Book Now <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/booking" className="nav-book-btn">
          Book Now <ArrowUpRight size={17} />
        </Link>
      </div>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </nav>
  );
}

export default Navbar;
