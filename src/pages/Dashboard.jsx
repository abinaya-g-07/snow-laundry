
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  UserRound,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  Shirt,
  Clock3,
  CheckCircle2,
  Truck,
  LogOut,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import './Dashboard.css';

const sampleOrders = [
  {
    id: 'SNW-2027-001',
    service: 'Wash & Fold',
    date: '01 Jan 2027',
    amount: '₹395',
    status: 'Processing'
  },
  {
    id: 'SNW-2026-018',
    service: 'Steam Ironing',
    date: '28 Dec 2026',
    amount: '₹160',
    status: 'Delivered'
  }
];

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    navigate('/login');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'profile', label: 'My Profile', icon: UserRound }
  ];

  return (
    <main className="customer-dashboard">
      <aside className="dashboard-sidebar">
        <Link to="/" className="dashboard-brand">
          <span><Shirt size={23} /></span>
          SNOW<span>.</span>
        </Link>

        <div className="dashboard-user">
          <div className="dashboard-avatar">G</div>
          <div>
            <strong>Welcome, Customer</strong>
            <span>Customer Account</span>
          </div>
        </div>

        <span className="dashboard-menu-title">MY ACCOUNT</span>

        <nav className="dashboard-menu">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                className={activeTab === tab.id ? 'dashboard-tab active' : 'dashboard-tab'}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={19} />
                {tab.label}
                {activeTab === tab.id && <ChevronRight size={16} />}
              </button>
            );
          })}
        </nav>

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={18} /> Sign Out
        </button>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span>SNOW CUSTOMER PORTAL</span>
            <h1>
              {activeTab === 'overview' && 'Your Dashboard'}
              {activeTab === 'orders' && 'My Orders'}
              {activeTab === 'profile' && 'My Profile'}
            </h1>
          </div>

          <Link to="/booking" className="dashboard-book-btn">
            New Booking <ArrowUpRight size={17} />
          </Link>
        </header>

        {activeTab === 'overview' && (
          <motion.div
            className="dashboard-content"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="dashboard-welcome">
              <div>
                <span>HELLO THERE <Sparkles size={15} /></span>
                <h2>Your fresh start begins here.</h2>
                <p>Manage your laundry and keep track of your orders.</p>
                <Link to="/booking">
                  Book a pickup <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="dashboard-welcome-icon">
                <Shirt size={65} />
              </div>
            </div>

            <div className="dashboard-stat-grid">
              <div className="dashboard-stat">
                <span className="dashboard-stat-icon blue"><Package /></span>
                <p>Total orders</p>
                <strong>02</strong>
              </div>

              <div className="dashboard-stat">
                <span className="dashboard-stat-icon orange"><Clock3 /></span>
                <p>In progress</p>
                <strong>01</strong>
              </div>

              <div className="dashboard-stat">
                <span className="dashboard-stat-icon green"><CheckCircle2 /></span>
                <p>Completed</p>
                <strong>01</strong>
              </div>
            </div>

            <section className="dashboard-orders-card">
              <div className="dashboard-section-title">
                <div>
                  <span>ORDER ACTIVITY</span>
                  <h3>Recent orders</h3>
                </div>
                <button onClick={() => setActiveTab('orders')}>
                  View all <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="dashboard-order-list">
                {sampleOrders.slice(0, 2).map((order) => (
                  <div className="dashboard-order-row" key={order.id}>
                    <div className="dashboard-order-icon"><Shirt size={20} /></div>
                    <div className="dashboard-order-details">
                      <strong>{order.service}</strong>
                      <span>{order.id} · {order.date}</span>
                    </div>
                    <div className="dashboard-order-end">
                      <strong>{order.amount}</strong>
                      <span className={`order-status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'orders' && (
          <motion.section
            className="dashboard-content dashboard-orders-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="dashboard-section-title">
              <div>
                <span>YOUR LAUNDRY ACTIVITY</span>
                <h3>All orders</h3>
              </div>
            </div>

            {sampleOrders.map((order) => (
              <div className="dashboard-order-row" key={order.id}>
                <div className="dashboard-order-icon"><Package size={20} /></div>
                <div className="dashboard-order-details">
                  <strong>{order.service}</strong>
                  <span>{order.id} · {order.date}</span>
                </div>
                <div className="dashboard-order-end">
                  <strong>{order.amount}</strong>
                  <span className={`order-status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
            <p className="dashboard-sample-note">
              These are demonstration orders. Your real orders will appear here after backend integration.
            </p>
          </motion.section>
        )}

        {activeTab === 'profile' && (
          <motion.section
            className="dashboard-content dashboard-profile-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="dashboard-profile-heading">
              <div className="dashboard-avatar large">G</div>
              <div>
                <h3>Customer Profile</h3>
                <p>Your account information</p>
              </div>
            </div>

            <div className="dashboard-profile-info">
              <div><UserRound /><span><small>Full name</small><strong>Customer name will appear here</strong></span></div>
              <div><Package /><span><small>Email address</small><strong>Not connected yet</strong></span></div>
              <div><MapPin /><span><small>Service region</small><strong>Tamil Nadu, India</strong></span></div>
              <div><CalendarDays /><span><small>Account status</small><strong>Backend setup pending</strong></span></div>
            </div>

            <p className="dashboard-sample-note">
              Your personal information will be loaded from your secure customer account after authentication is connected.
            </p>
          </motion.section>
        )}

        <footer className="dashboard-footer">
          <span>© 2027 SNOW LAUNDRY</span>
          <Link to="/">Back to website</Link>
        </footer>
      </section>
    </main>
  );
}

export default Dashboard;
