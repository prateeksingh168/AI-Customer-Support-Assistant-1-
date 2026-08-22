import { Link } from "react-router-dom";
import {
  Bot,
  ArrowLeft,
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock3,
  ArrowRight,
} from "lucide-react";

import "../styles/Orders.css";

function Orders() {
  return (
    <div className="orders-page">

      {/* NAVBAR */}
      <header className="orders-navbar">

        <Link to="/dashboard" className="orders-brand">
          <div className="orders-brand-icon">
            <Bot size={19} />
          </div>
          <span>CustoAI</span>
        </Link>

        <nav className="orders-nav">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/chat">
            AI Assistant
          </Link>

          <Link
            to="/orders"
            className="orders-active"
          >
            Orders
          </Link>

          <Link to="/customer-support">
            Human Support
          </Link>

          <div className="orders-avatar">
            S
          </div>

        </nav>

      </header>

      {/* MAIN */}
      <main className="orders-container">

        <Link
          to="/dashboard"
          className="orders-back"
        >
          <ArrowLeft size={15} />
          Back to Dashboard
        </Link>

        {/* HEADER */}
        <section className="orders-heading">

          <div>
            <span>ORDER MANAGEMENT</span>

            <h1>
              Your Orders
            </h1>

            <p>
              Track your purchases and view your
              complete order history.
            </p>
          </div>

          <div className="orders-search">
            <Search size={15} />

            <input
              type="text"
              placeholder="Search orders..."
            />
          </div>

        </section>

        {/* FILTERS */}
        <div className="orders-filters">

          <button className="filter-active">
            All Orders
          </button>

          <button>
            In Transit
          </button>

          <button>
            Delivered
          </button>

          <button>
            Processing
          </button>

        </div>

        {/* ORDER LIST */}
        <section className="orders-list">

          <OrderCard
            orderId="#ORD-92841"
            date="Aug 22, 2026"
            product="Wireless Headphones"
            description="Premium wireless noise-cancelling headphones"
            price="₹4,999"
            status="In Transit"
            statusClass="transit"
            icon={<Truck size={20} />}
            progress="65%"
            delivery="Expected Aug 24, 2026"
          />

          <OrderCard
            orderId="#ORD-92812"
            date="Aug 18, 2026"
            product="Smart Watch Series 5"
            description="Fitness and health tracking smartwatch"
            price="₹6,499"
            status="Delivered"
            statusClass="delivered"
            icon={<CheckCircle2 size={20} />}
            progress="100%"
            delivery="Delivered Aug 21, 2026"
          />

          <OrderCard
            orderId="#ORD-92788"
            date="Aug 14, 2026"
            product="Laptop Backpack"
            description="Water-resistant laptop backpack"
            price="₹1,899"
            status="Delivered"
            statusClass="delivered"
            icon={<CheckCircle2 size={20} />}
            progress="100%"
            delivery="Delivered Aug 18, 2026"
          />

          <OrderCard
            orderId="#ORD-92745"
            date="Aug 10, 2026"
            product="Mechanical Keyboard"
            description="Compact RGB mechanical keyboard"
            price="₹3,299"
            status="Processing"
            statusClass="processing"
            icon={<Clock3 size={20} />}
            progress="30%"
            delivery="Expected Aug 25, 2026"
          />

        </section>

        {/* HELP BANNER */}
        <section className="orders-help-banner">

          <div className="orders-help-icon">
            <Bot size={20} />
          </div>

          <div>
            <h2>
              Need help with an order?
            </h2>

            <p>
              Ask SupportAI about delivery,
              returns, payments or order status.
            </p>
          </div>

          <Link to="/chat">
            Ask SupportAI
            <ArrowRight size={13} />
          </Link>

        </section>

      </main>

    </div>
  );
}


/* ORDER CARD */

function OrderCard({
  orderId,
  date,
  product,
  description,
  price,
  status,
  statusClass,
  icon,
  progress,
  delivery,
}) {
  return (
    <article className="order-card">

      <div className="order-card-header">

        <div>
          <strong>{orderId}</strong>

          <span>
            <Clock3 size={11} />
            {date}
          </span>
        </div>

        <span className={`order-card-status ${statusClass}`}>
          {icon}
          {status}
        </span>

      </div>

      <div className="order-card-body">

        <div className="order-main-icon">
          <Package size={27} />
        </div>

        <div className="order-main-info">

          <h2>{product}</h2>

          <p>{description}</p>

          <strong className="order-price">
            {price}
          </strong>

        </div>

      </div>

      <div className="order-progress">

        <div className="progress-label">
          <span>Order Progress</span>
          <span>{progress}</span>
        </div>

        <div className="progress-track">
          <div
            className={`progress-fill ${statusClass}`}
            style={{ width: progress }}
          ></div>
        </div>

        <div className="delivery-info">
          {delivery}
        </div>

      </div>

      <div className="order-card-footer">

        <span>
          Order successfully placed
        </span>

        <button type="button">
          View Details
          <ArrowRight size={12} />
        </button>

      </div>

    </article>
  );
}

export default Orders;