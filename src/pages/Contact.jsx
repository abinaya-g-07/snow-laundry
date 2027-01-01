
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Mail,
  Phone,
  Clock3,
  Send,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './Contact.css';

const faqs = [
  {
    question: 'How can I book a laundry pickup?',
    answer:
      'Visit our Services page and choose the laundry service you need. Our online booking feature will guide you through pickup details.'
  },
  {
    question: 'Which locations do you serve?',
    answer:
      'SNOW LAUNDRY is planned for service across Tamil Nadu. Actual pickup availability will depend on the active service areas configured by our team.'
  },
  {
    question: 'Can I track my laundry order?',
    answer:
      'Yes. Our planned customer tracking feature will let you follow your order through pickup, processing, ready and delivery stages.'
  },
  {
    question: 'How do I get help with an existing order?',
    answer:
      'Use the contact form and select Order Support. Once the support backend is connected, your enquiry can be routed to the team.'
  }
];

const contactOptions = [
  {
    icon: MapPin,
    title: 'Service coverage',
    detail: 'Tamil Nadu, India',
    note: 'Pickup availability depends on your area.',
    color: 'blue'
  },
  {
    icon: MessageCircle,
    title: 'Booking support',
    detail: 'Need help with a booking?',
    note: 'Send us your enquiry using the form.',
    color: 'purple'
  },
  {
    icon: ShieldCheck,
    title: 'Customer care',
    detail: 'We value your experience',
    note: 'Share feedback or service concerns.',
    color: 'green'
  }
];

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: 'General Enquiry',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-decoration contact-decoration-one" />
        <div className="contact-hero-decoration contact-decoration-two" />

        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-eyebrow">
            <Sparkles size={15} />
            WE ARE HERE TO HELP
          </div>

          <h1>
            Let's make your
            <br />
            laundry <span>effortless.</span>
          </h1>

          <p>
            Questions, feedback or a little help with your laundry?
            Connect with SNOW and let's make things simple.
          </p>

          <div className="contact-hero-actions">
            <a href="#contact-form" className="contact-primary-btn">
              Send an Enquiry <ArrowUpRight size={18} />
            </a>

            <a href="#contact-details" className="contact-secondary-btn">
              Explore Contact Options
            </a>
          </div>
        </motion.div>

        <motion.div
          className="contact-hero-art"
          initial={{ opacity: 0, scale: 0.88, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1000"
            alt="Fresh and neatly arranged laundry"
          />

          <div className="contact-floating-note">
            <div className="contact-floating-icon">
              <Sparkles size={20} />
            </div>
            <div>
              <strong>Fresh care, always</strong>
              <span>Every detail matters.</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CONTACT CARDS */}
      <section className="contact-details-section" id="contact-details">
        <div className="contact-section-heading">
          <span>LET'S CONNECT</span>
          <h2>We're just a message away.</h2>
          <p>Choose the kind of assistance you need.</p>
        </div>

        <div className="contact-options-grid">
          {contactOptions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="contact-option-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -7 }}
              >
                <div className={`contact-option-icon ${item.color}`}>
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>
                <strong>{item.detail}</strong>
                <p>{item.note}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-main-section" id="contact-form">
        <div className="contact-main-info">
          <span className="contact-small-label">SEND US A MESSAGE</span>

          <h2>
            Tell us what
            <br />
            <span>you need.</span>
          </h2>

          <p>
            Whether it's a service question, booking enquiry or feedback,
            share a few details and we'll help you find the right direction.
          </p>

          <div className="contact-promise-list">
            <div>
              <CheckCircle2 size={20} />
              Easy enquiry process
            </div>
            <div>
              <CheckCircle2 size={20} />
              Support for service questions
            </div>
            <div>
              <CheckCircle2 size={20} />
              Customer-focused assistance
            </div>
          </div>

          <div className="contact-side-note">
            <div className="contact-side-note-icon">
              <Clock3 size={21} />
            </div>
            <div>
              <strong>Need a laundry service?</strong>
              <p>Explore our services and available options.</p>
              <Link to="/services">
                Explore Services <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-form-heading">
            <div>
              <span>CONTACT FORM</span>
              <h3>How can we help?</h3>
            </div>

            <div className="contact-form-heading-icon">
              <Send size={21} />
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  minLength="2"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number *</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your mobile number"
                  pattern="[0-9+() -]{10,15}"
                  title="Enter a valid phone number"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Enquiry Type</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                >
                  <option>General Enquiry</option>
                  <option>Booking Support</option>
                  <option>Order Support</option>
                  <option>Service Information</option>
                  <option>Feedback</option>
                  <option>Business Enquiry</option>
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message *</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us how we can help you..."
                rows="5"
                minLength="10"
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Enquiry <ArrowUpRight size={19} />
            </button>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  className="contact-form-success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                >
                  <CheckCircle2 size={23} />
                  <div>
                    <strong>Thank you, {form.name}!</strong>
                    <p>
                      Your form has been completed successfully.
                      Live message delivery will be connected when
                      we build the backend.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="contact-form-privacy">
              Your details are used for this enquiry experience.
            </p>
          </form>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="contact-faq-section">
        <div className="contact-faq-heading">
          <span>GOT QUESTIONS?</span>
          <h2>Frequently asked questions.</h2>
          <p>Quick answers to help you get started.</p>
        </div>

        <div className="contact-faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`contact-faq-item ${openFaq === index ? 'faq-active' : ''}`}
              key={faq.question}
            >
              <button
                className="contact-faq-question"
                onClick={() =>
                  setOpenFaq(openFaq === index ? -1 : index)
                }
                aria-expanded={openFaq === index}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={openFaq === index ? 'faq-chevron-open' : ''}
                />
              </button>

              <AnimatePresence>
                {openFaq === index && (
                  <motion.div
                    className="contact-faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="contact-faq-bottom">
          <div>
            <strong>Still have a question?</strong>
            <p>Send us your enquiry and explore our services.</p>
          </div>

          <Link to="/services">
            View Services <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="contact-final-cta">
        <div>
          <span>YOUR CLOTHES DESERVE THE BEST</span>
          <h2>Ready for a fresher laundry experience?</h2>
          <p>Discover a simpler way to take care of your everyday wear.</p>
        </div>

        <Link to="/services">
          Discover Our Services <ArrowUpRight size={19} />
        </Link>
      </section>

    </main>
  );
}

export default Contact;
