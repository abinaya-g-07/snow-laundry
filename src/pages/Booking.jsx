
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  MapPin,
  Clock,
  ShoppingBag,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import './Booking.css';

const services = [
  {
    id: 'wash',
    name: 'Wash & Fold',
    detail: 'Everyday laundry care',
    unit: 'kg',
    price: 79
  },
  {
    id: 'dry',
    name: 'Dry Cleaning',
    detail: 'Special care for delicate clothes',
    unit: 'items',
    price: 149
  },
  {
    id: 'iron',
    name: 'Steam Ironing',
    detail: 'Wrinkle-free finishing',
    unit: 'items',
    price: 20
  },
  {
    id: 'premium',
    name: 'Premium Care',
    detail: 'Extra gentle garment treatment',
    unit: 'items',
    price: 199
  }
];

function Booking() {
  const location = useLocation();

  const [quantities, setQuantities] = useState(() => {
    const selected = location.state?.selectedService;

    if (!selected) return {};

    const service = services.find(item => item.id === selected);

    return service ? { [service.id]: 1 } : {};
  });

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const total = services.reduce(
    (sum, service) =>
      sum + service.price * (Number(quantities[service.id]) || 0),
    0
  );

  const selectedCount = Object.values(quantities).reduce(
    (sum, quantity) => sum + (Number(quantity) || 0),
    0
  );

  const updateQuantity = (id, value) => {
    setQuantities(previous => ({
      ...previous,
      [id]: Math.min(100, Math.max(0, Number(value) || 0))
    }));
  };

  const handleSubmit = event => {
    event.preventDefault();

    if (total === 0) {
      alert('Please select at least one laundry service.');
      return;
    }

    const reference = `SNW-${Date.now().toString().slice(-6)}`;

    setBookingId(reference);
    setSubmitted(true);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (submitted) {
    return (
      <section className="booking-success">
        <motion.div
          className="success-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="success-icon">
            <CheckCircle2 size={48} />
          </div>

          <p className="booking-eyebrow">SNOW LAUNDRY</p>

          <h1>Your booking is ready!</h1>

          <p className="success-description">
            Your booking details have been captured in this demo.
            Backend connection is required to save your order.
          </p>

          <div className="booking-reference">
            <span>Booking reference</span>
            <strong>{bookingId}</strong>
          </div>

          <div className="success-total">
            <span>Estimated total</span>
            <strong>₹{total.toLocaleString('en-IN')}</strong>
          </div>

          <button
            className="booking-submit"
            onClick={() => {
              setSubmitted(false);
              setQuantities({});
              setAddress('');
              setPhone('');
              setDate('');
              setTime('');
            }}
          >
            Create another booking
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <main className="booking-page">

      <section className="booking-heading">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="booking-eyebrow">
            LET'S GET IT FRESH
          </span>

          <h1>
            Book your <span>laundry.</span>
          </h1>

          <p>
            Choose your services and schedule a convenient doorstep pickup.
          </p>
        </motion.div>
      </section>

      <form className="booking-layout" onSubmit={handleSubmit}>

        <div className="booking-main">

          <section className="booking-section">

            <div className="booking-section-title">
              <span className="section-number">01</span>

              <div>
                <h2>Choose your services</h2>
                <p>Select services and enter the quantity.</p>
              </div>
            </div>

            <div className="booking-service-list">

              {services.map(service => (
                <div
                  className={`booking-service ${
                    quantities[service.id] > 0 ? 'selected-service' : ''
                  }`}
                  key={service.id}
                >

                  <div className="service-symbol">
                    <ShoppingBag size={21} />
                  </div>

                  <div className="service-info">
                    <h3>{service.name}</h3>
                    <p>{service.detail}</p>

                    <strong>
                      ₹{service.price} / {service.unit}
                    </strong>
                  </div>

                  <div className="quantity-control">
                    <label htmlFor={service.id}>Qty</label>

                    <input
                      id={service.id}
                      type="number"
                      min="0"
                      max="100"
                      value={quantities[service.id] || ''}
                      placeholder="0"
                      onChange={event =>
                        updateQuantity(service.id, event.target.value)
                      }
                    />
                  </div>

                </div>
              ))}

            </div>
          </section>

          <section className="booking-section">

            <div className="booking-section-title">
              <span className="section-number">02</span>

              <div>
                <h2>Pickup details</h2>
                <p>Where and when should we collect your laundry?</p>
              </div>
            </div>

            <div className="booking-fields">

              <label className="booking-field full-field">
                <span>
                  <MapPin size={16} /> Pickup address
                </span>

                <textarea
                  required
                  rows="3"
                  placeholder="Enter your house number, street, area and pincode"
                  value={address}
                  onChange={event => setAddress(event.target.value)}
                />
              </label>

              <label className="booking-field">
                <span>Contact phone number</span>

                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  maxLength="10"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={event => setPhone(event.target.value)}
                />
              </label>

              <label className="booking-field">
                <span>
                  <CalendarDays size={16} /> Pickup date
                </span>

                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={event => setDate(event.target.value)}
                />
              </label>

              <label className="booking-field full-field">
                <span>
                  <Clock size={16} /> Preferred pickup time
                </span>

                <select
                  required
                  value={time}
                  onChange={event => setTime(event.target.value)}
                >
                  <option value="">Choose a time slot</option>
                  <option value="9 AM - 12 PM">9 AM – 12 PM</option>
                  <option value="12 PM - 3 PM">12 PM – 3 PM</option>
                  <option value="3 PM - 6 PM">3 PM – 6 PM</option>
                  <option value="6 PM - 8 PM">6 PM – 8 PM</option>
                </select>
              </label>

            </div>
          </section>

        </div>

        <aside className="booking-summary">

          <span className="booking-eyebrow">YOUR ORDER</span>

          <h2>Booking summary</h2>

          <div className="summary-count">
            {selectedCount} item(s) selected
          </div>

          <div className="summary-items">

            {services
              .filter(service => Number(quantities[service.id]) > 0)
              .map(service => (
                <div className="summary-line" key={service.id}>
                  <span>
                    {service.name} × {quantities[service.id]}
                  </span>

                  <strong>
                    ₹{(
                      service.price * quantities[service.id]
                    ).toLocaleString('en-IN')}
                  </strong>
                </div>
              ))}

            {selectedCount === 0 && (
              <p className="summary-empty">
                Your selected services will appear here.
              </p>
            )}

          </div>

          <div className="summary-total">
            <span>Estimated total</span>

            <strong>
              ₹{total.toLocaleString('en-IN')}
            </strong>
          </div>

          <p className="summary-note">
            Final charges may be confirmed after the laundry team
            checks your items.
          </p>

          <button type="submit" className="booking-submit">
            Confirm booking
            <ArrowRight size={18} />
          </button>

          <p className="booking-secure">
            Your details are used for this booking demo.
          </p>

        </aside>

      </form>
    </main>
  );
}

export default Booking;
