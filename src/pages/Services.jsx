
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Shirt,
  Wind,
  Sparkles,
  BriefcaseBusiness,
  ArrowUpRight
} from 'lucide-react';
import './Services.css';

const services = [
  {
    id: 'wash',
    number: '01',
    icon: Shirt,
    title: 'Wash & Fold',
    description: 'Everyday laundry washed, dried and neatly folded with care.',
    price: '₹79',
    unit: '/ kg',
    color: 'blue'
  },
  {
    id: 'dry',
    number: '02',
    icon: Wind,
    title: 'Dry Cleaning',
    description: 'Specialist cleaning for delicate fabrics and premium outfits.',
    price: '₹149',
    unit: '/ item',
    color: 'purple'
  },
  {
    id: 'iron',
    number: '03',
    icon: Sparkles,
    title: 'Steam Ironing',
    description: 'Wrinkle-free finishing for a fresh and polished look.',
    price: '₹20',
    unit: '/ item',
    color: 'orange'
  },
  {
    id: 'premium',
    number: '04',
    icon: BriefcaseBusiness,
    title: 'Premium Care',
    description: 'Extra attention and gentle treatment for your favourite clothes.',
    price: '₹199',
    unit: '/ item',
    color: 'green'
  }
];

function Services() {
  const navigate = useNavigate();

  const handleBooking = (service) => {
    navigate('/booking', {
      state: {
        selectedService: service.id
      }
    });
  };

  return (
    <section className="services-section" id="services">

      <div className="services-heading">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          WHAT WE OFFER
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Laundry care made
          <br />
          <span>simple & effortless.</span>
        </motion.h2>

        <p>
          From everyday washing to premium garment care,
          we've got your wardrobe covered.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="service-top">

                <motion.div
                  className={`service-icon ${service.color}`}
                  animate={{
                    y: [0, -6, 0],
                    rotate: [0, -5, 5, 0]
                  }}
                  transition={{
                    duration: 3 + index * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.3
                  }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 15,
                    transition: { duration: 0.25 }
                  }}
                >
                  <Icon size={30} strokeWidth={1.8} />
                </motion.div>

                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <div className="service-bottom">
                <div className="service-price">
                  <strong>{service.price}</strong>
                  <span>{service.unit}</span>
                </div>

                <motion.button
                  type="button"
                  className="service-arrow"
                  whileHover={{ scale: 1.15, rotate: 45 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleBooking(service)}
                  aria-label={`Book ${service.title}`}
                  title={`Book ${service.title}`}
                >
                  <ArrowUpRight size={21} />
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="services-note"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <motion.span
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles size={18} />
        </motion.span>

        <span>
          Pickup and delivery available at your doorstep.
        </span>
      </motion.div>

    </section>
  );
}

export default Services;
