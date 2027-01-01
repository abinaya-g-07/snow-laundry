
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock3, Truck } from 'lucide-react';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <motion.div
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="tag-dot"></span>
          YOUR PREMIUM LAUNDRY PARTNER
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Fresh Clothes.
          <br />
          <span>Fresh Feeling.</span>
          <br />
          Every Day.
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Experience effortless laundry care with SNOW.
          We pick up, clean and deliver your clothes
          right to your doorstep.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <button
            className="primary-btn"
            onClick={() => navigate('/booking')}
          >
            Book Your Laundry <ArrowUpRight size={19} />
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate('/services')}
          >
            Explore Services
          </button>
        </motion.div>

        <div className="hero-benefits">
          <div><CheckCircle2 /> Premium Care</div>
          <div><Truck /> Doorstep Pickup</div>
          <div><Clock3 /> On-time Delivery</div>
        </div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1000"
            alt="Freshly washed laundry"
          />
        </div>

        <motion.div
          className="floating-card"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="floating-icon">✨</span>
          <div>
            <strong>Fresh & Clean</strong>
            <p>Care in every wash</p>
          </div>
        </motion.div>

        <div className="hero-circle"></div>
      </motion.div>
    </section>
  );
}

export default Home;
