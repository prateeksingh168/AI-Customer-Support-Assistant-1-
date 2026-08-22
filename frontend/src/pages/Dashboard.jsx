import { Link } from "react-router-dom";
import {
  Bot,
  Headphones,
  MessageCircle,
  Package,
  Ticket,
  ArrowRight,
  Clock3,
  CheckCircle2,
  Truck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import "../styles/Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-page">

      {/* NAVBAR */}
      <header className="dashboard-navbar">

        <Link to="/dashboard" className="dashboard-brand">
          <div className="dashboard-brand-icon">
            <Bot size={19} />
          </div>
          <span>CustoAI</span>
        </Link>

        <div className="dashboard-nav-right">

          <span className="dashboard-help">
            Need help?
          </span>

          <Link
            to="/customer-support"
            className="support-nav-btn"
          >
            <Headphones size={14} />
            Human Support
          </Link>

          <div className="dashboard-avatar">
            S
          </div>

        </div>

      </header>

      {/* CONTENT */}
      <main className="dashboard-content">

        {/* WELCOME */}
        <section className="welcome-section">

          <div>
            <p className="welcome-label">
              CUSTOMER DASHBOARD
            </p>

            <h1>
              Welcome back, Sakshi
            </h1>

            <p>
              Manage your orders, get instant help and track your support requests.
            </p>
          </div>

          <Link
            to="/chat"
            className="dashboard-ai-btn"
          >
            <Bot size={17} />
            Ask SupportAI
            <ArrowRight size={14} />
          </Link>

        </section>

        {/* QUICK ACTIONS */}
        <section className="quick-actions-section">

          <h2>Quick Actions</h2>

          <div className="dashboard-action-grid">

            <ActionCard
              to="/chat"
              icon={<MessageCircle size={18} />}
              title="Ask AI Assistant"
              text="Get instant answers"
              ai
            />

            <ActionCard
              to="/orders"
              icon={<Package size={18} />}
              title="Track Orders"
              text="View your orders"
            />

            <ActionCard
              to="/complaints"
              icon={<Ticket size={18} />}
              title="My Complaints"
              text="Track support tickets"
            />

            <ActionCard
              to="/customer-support"
              icon={<Headphones size={18} />}
              title="Human Support"
              text="Talk to an agent"
            />

          </div>

        </section>

        {/* STATS */}
        <section className="dashboard-stats">

          <StatCard
            icon={<Package size={18} />}
            value="12"
            label="Total Orders"
          />

          <StatCard
            icon={<Truck size={18} />}
            value="01"
            label="In Transit"
          />

          <StatCard
            icon={<Ticket size={18} />}
            value="01"
            label="Open Ticket"
          />

          <StatCard
            icon={<CheckCircle2 size={18} />}
            value="11"
            label="Delivered"
          />

        </section>

        {/* LOWER GRID */}
        <section className="dashboard-lower-grid">

          {/* ORDERS */}
          <div className="dashboard-panel">

            <div className="panel-header">

              <div>
                <h2>Recent Orders</h2>
                <p>Your latest order activity</p>
              </div>

              <Link to="/orders">
                View All
                <ArrowRight size={12} />
              </Link>

            </div>

            <OrderRow
              icon={<ShoppingBag size={17} />}
              name="Wireless Headphones"
              id="#ORD-92841"
              status="In Transit"
              statusClass="transit"
            />

            <OrderRow
              icon={<Package size={17} />}
              name="Smart Watch Series 5"
              id="#ORD-92812"
              status="Delivered"
              statusClass="delivered"
            />

            <OrderRow
              icon={<ShoppingBag size={17} />}
              name="Laptop Backpack"
              id="#ORD-92788"
              status="Delivered"
              statusClass="delivered"
            />

          </div>

          {/* TICKET */}
          <div className="dashboard-panel">

            <div className="panel-header">

              <div>
                <h2>Support Ticket</h2>
                <p>Your latest request</p>
              </div>

              <Link to="/complaints">
                View
                <ArrowRight size={12} />
              </Link>

            </div>

            <div className="ticket-preview">

              <div className="ticket-top">

                <div className="ticket-icon">
                  <Ticket size={17} />
                </div>

                <span className="ticket-status">
                  Open
                </span>

              </div>

              <h3>
                Order delivery issue
              </h3>

              <p>
                My order has not arrived within the
                expected delivery time.
              </p>

              <div className="ticket-meta">

                <span>
                  #SUP-10482
                </span>

                <span>
                  <Clock3 size={11} />
                  Aug 22, 2026
                </span>

              </div>

              <Link
                to="/complaints"
                className="ticket-btn"
              >
                View Ticket
                <ArrowRight size={12} />
              </Link>

            </div>

          </div>

        </section>

        {/* AI BANNER */}
        <section className="ai-banner">

          <div className="ai-banner-icon">
            <Sparkles size={21} />
          </div>

          <div className="ai-banner-text">

            <h2>
              Need help with something?
            </h2>

            <p>
              SupportAI can help with orders, products,
              returns, payments and common questions.
            </p>

          </div>

          <Link
            to="/chat"
            className="ai-banner-btn"
          >
            <Bot size={14} />
            Chat with AI
            <ArrowRight size={12} />
          </Link>

        </section>

      </main>

    </div>
  );
}


/* ACTION CARD */

function ActionCard({
  to,
  icon,
  title,
  text,
  ai = false,
}) {
  return (
    <Link
      to={to}
      className={`dashboard-action-card ${
        ai ? "ai-action" : ""
      }`}
    >

      <div className="action-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

      <ArrowRight size={14} />

    </Link>
  );
}


/* STAT CARD */

function StatCard({
  icon,
  value,
  label,
}) {
  return (
    <div className="stat-card">

      <div className="stat-icon">
        {icon}
      </div>

      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>

    </div>
  );
}


/* ORDER ROW */

function OrderRow({
  icon,
  name,
  id,
  status,
  statusClass,
}) {
  return (
    <div className="order-row">

      <div className="order-product-icon">
        {icon}
      </div>

      <div className="order-info">

        <strong>{name}</strong>

        <span>{id}</span>

      </div>

      <span className={`order-status ${statusClass}`}>
        {status}
      </span>

    </div>
  );
}


export default Dashboard;