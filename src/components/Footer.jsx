
import { MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="snow-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>SNOW<span>.</span></h2>
          <p>
            Freshness you can feel. Premium laundry care
            designed to make your everyday life easier.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Details</h3>
          <p><strong>Name:</strong> MAHENDRAN G</p>
          <p><Phone size={17} /> 7010672724</p>
          <p><MapPin size={17} /> Tirunelveli, Tamil Nadu</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2027 SNOW Laundry. All Rights Reserved.</p>
        <Link to="/privacy-policy">Privacy Policy</Link>
      </div>
    </footer>
  );
}

export default Footer;
