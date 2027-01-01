
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Clock, Sparkles } from 'lucide-react';
import './About.css';

const benefits = [
  {
    icon: <ShieldCheck />,
    title: 'Quality First',
    description: 'Careful cleaning and quality-focused laundry services.'
  },
  {
    icon: <Heart />,
    title: 'Care for Every Fabric',
    description: 'Thoughtful garment care for your everyday favourites.'
  },
  {
    icon: <Clock />,
    title: 'Convenient Service',
    description: 'Simple booking and doorstep pickup and delivery.'
  },
  {
    icon: <Sparkles />,
    title: 'Fresh Every Time',
    description: 'A clean, fresh finish with attention to every detail.'
  }
];

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-label">GET TO KNOW US</span>
          <h1>We care for your clothes, <span>like you do.</span></h1>
          <p>
            Making laundry simpler, fresher and more convenient
            with thoughtful garment care and doorstep service.
          </p>
        </motion.div>
      </section>

      <section className="about-story">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1000"
            alt="Fresh laundry care"
          />
        </div>

        <div className="about-story-content">
          <span className="about-label">OUR STORY</span>
          <h2>A better way to care for your everyday wear.</h2>
          <p>
            SNOW LAUNDRY is built around one simple idea:
            laundry should be convenient, reliable and stress-free.
          </p>
          <p>
            From everyday washing to specialised garment care,
            our goal is to make looking after your clothes easier.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-section-heading">
          <span className="about-label">WHY SNOW</span>
          <h2>Care in every detail.</h2>
        </div>

        <div className="about-benefit-grid">
          {benefits.map((item, index) => (
            <motion.div
              className="about-benefit"
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -7 }}
            >
              <div className="about-benefit-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default About;
