import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Ticket,
  Package,
  TrendingUp,
  CheckCircle2,
  Clock3,
  AlertCircle,
  ArrowRight,
  Activity,
  Bot,
  Headphones,
  LogOut,
} from "lucide-react";

import "../styles/AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-dashboard-page">

      {/* NAVBAR */}
      <header className="admin-navbar">

        <Link to="/dashboard" className="admin-brand">
          <div className="admin-brand-icon">
            <Bot size={21} />
          </div>

          <span>CustoAI</span>
        </Link>

        <div className="admin-nav-center">
          <span>Admin Dashboard</span>
        </div>

        <div className="admin-nav-right">

          <Link to="/customer-support" className="admin-support-link">
            <Headphones size={16} />
            Support
          </Link>

          <div className="admin-avatar">
            A
          </div>

        </div>

      </header>

      {/* CONTENT */}
      <main className="admin-container">

        {/* HEADER */}
        <section className="admin-heading">

          <div>
            <span className="admin-label">
              ADMIN PANEL
            </span>

            <h1>
              Support Overview
            </h1>

            <p>
              Monitor customers, orders, complaints and support activity.
            </p>
          </div>

          <div className="admin-live">

            <span></span>

            System Live

          </div>

        </section>

        {/* STATS */}
        <section className="admin-stats-grid">

          <AdminStat
            icon={<Users size={21} />}
            value="2,847"
            label="Total Customers"
            change="+12.5%"
          />

          <AdminStat
            icon={<Ticket size={21} />}
            value="186"
            label="Open Complaints"
            change="+8.2%"
          />

          <AdminStat
            icon={<Package size={21} />}
            value="1,429"
            label="Orders Today"
            change="+15.4%"
          />

          <AdminStat
            icon={<CheckCircle2 size={21} />}
            value="94.8%"
            label="Resolution Rate"
            change="+4.6%"
          />

        </section>

        {/* MAIN GRID */}
        <section className="admin-main-grid">

          {/* COMPLAINTS */}
          <div className="admin-panel">

            <div className="admin-panel-header">

              <div>
                <h2>
                  Recent Complaints
                </h2>

                <p>
                  Latest customer support requests
                </p>
              </div>

              <Link to="/complaints">
                View All
                <ArrowRight size={14} />
              </Link>

            </div>

            <div className="complaint-list">

              <ComplaintRow
                id="#CMP-1042"
                customer="Rahul Sharma"
                issue="Order has not arrived"
                status="Open"
                type="Order"
              />

              <ComplaintRow
                id="#CMP-1041"
                customer="Priya Singh"
                issue="Received damaged product"
                status="Pending"
                type="Product"
              />

              <ComplaintRow
                id="#CMP-1040"
                customer="Aman Verma"
                issue="Payment deducted twice"
                status="Resolved"
                type="Payment"
              />

              <ComplaintRow
                id="#CMP-1039"
                customer="Neha Gupta"
                issue="Wrong product delivered"
                status="Open"
                type="Order"
              />

            </div>

          </div>

          {/* ACTIVITY */}
          <div className="admin-panel">

            <div className="admin-panel-header">

              <div>
                <h2>
                  Live Activity
                </h2>

                <p>
                  Recent system activity
                </p>
              </div>

              <Activity size={19} className="activity-icon" />

            </div>

            <div className="activity-list">

              <ActivityRow
                icon={<CheckCircle2 size={16} />}
                title="Complaint resolved"
                text="#CMP-1040 was resolved"
                time="2 min ago"
              />

              <ActivityRow
                icon={<Ticket size={16} />}
                title="New complaint"
                text="#CMP-1042 created"
                time="7 min ago"
              />

              <ActivityRow
                icon={<Users size={16} />}
                title="New customer"
                text="Rahul Sharma registered"
                time="14 min ago"
              />

              <ActivityRow
                icon={<Package size={16} />}
                title="Order completed"
                text="Order #ORD-8821 delivered"
                time="21 min ago"
              />

            </div>

          </div>

        </section>

        {/* LOWER GRID */}
        <section className="admin-lower-grid">

          {/* SUPPORT STATUS */}
          <div className="admin-panel">

            <div className="admin-panel-header">

              <div>
                <h2>
                  Support Performance
                </h2>

                <p>
                  Today's support metrics
                </p>
              </div>

              <TrendingUp
                size={19}
                className="performance-icon"
              />

            </div>

            <div className="performance-grid">

              <Performance
                value="326"
                label="Requests handled"
              />

              <Performance
                value="3m"
                label="Avg. response time"
              />

              <Performance
                value="91%"
                label="AI resolution"
              />

            </div>

          </div>

          {/* SYSTEM STATUS */}
          <div className="admin-panel">

            <div className="admin-panel-header">

              <div>
                <h2>
                  System Status
                </h2>

                <p>
                  Platform health
                </p>
              </div>

              <CheckCircle2
                size={19}
                className="system-ok"
              />

            </div>

            <div className="system-status-list">

              <SystemStatus
                name="AI Assistant"
                status="Operational"
              />

              <SystemStatus
                name="Order Service"
                status="Operational"
              />

              <SystemStatus
                name="Complaint System"
                status="Operational"
              />

              <SystemStatus
                name="Human Support"
                status="Operational"
              />

            </div>

          </div>

        </section>

        {/* QUICK ACTIONS */}
        <section className="admin-quick-actions">

          <Link to="/complaints" className="admin-action-card">

            <div className="admin-action-icon">
              <Ticket size={20} />
            </div>

            <div>
              <h3>
                Manage Complaints
              </h3>

              <p>
                Review and resolve customer complaints
              </p>
            </div>

            <ArrowRight size={17} />

          </Link>

          <Link to="/orders" className="admin-action-card">

            <div className="admin-action-icon">
              <Package size={20} />
            </div>

            <div>
              <h3>
                Manage Orders
              </h3>

              <p>
                View customer order activity
              </p>
            </div>

            <ArrowRight size={17} />

          </Link>

          <Link to="/dashboard" className="admin-action-card">

            <div className="admin-action-icon">
              <LayoutDashboard size={20} />
            </div>

            <div>
              <h3>
                Customer Dashboard
              </h3>

              <p>
                Return to customer view
              </p>
            </div>

            <ArrowRight size={17} />

          </Link>

        </section>

      </main>

    </div>
  );
}


/* =========================
   STAT
========================= */

function AdminStat({
  icon,
  value,
  label,
  change,
}) {
  return (
    <div className="admin-stat-card">

      <div className="admin-stat-icon">
        {icon}
      </div>

      <div className="admin-stat-content">

        <strong>
          {value}
        </strong>

        <span>
          {label}
        </span>

        <small>
          {change} this month
        </small>

      </div>

    </div>
  );
}


/* =========================
   COMPLAINT ROW
========================= */

function ComplaintRow({
  id,
  customer,
  issue,
  status,
  type,
}) {
  return (
    <div className="complaint-row">

      <div className="complaint-icon">
        <Ticket size={17} />
      </div>

      <div className="complaint-info">

        <strong>
          {issue}
        </strong>

        <span>
          {id} • {customer} • {type}
        </span>

      </div>

      <span
        className={`complaint-status ${status.toLowerCase()}`}
      >
        {status}
      </span>

    </div>
  );
}


/* =========================
   ACTIVITY ROW
========================= */

function ActivityRow({
  icon,
  title,
  text,
  time,
}) {
  return (
    <div className="activity-row">

      <div className="activity-row-icon">
        {icon}
      </div>

      <div className="activity-info">

        <strong>
          {title}
        </strong>

        <span>
          {text}
        </span>

      </div>

      <small>
        {time}
      </small>

    </div>
  );
}


/* =========================
   PERFORMANCE
========================= */

function Performance({
  value,
  label,
}) {
  return (
    <div className="performance-item">

      <strong>
        {value}
      </strong>

      <span>
        {label}
      </span>

    </div>
  );
}


/* =========================
   SYSTEM STATUS
========================= */

function SystemStatus({
  name,
  status,
}) {
  return (
    <div className="system-status-row">

      <div className="system-status-name">

        <span className="status-dot"></span>

        {name}

      </div>

      <span className="operational">
        {status}
      </span>

    </div>
  );
}

export default AdminDashboard;