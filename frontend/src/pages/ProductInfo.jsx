import { Link } from "react-router-dom";
import {
  Bot,
  ArrowLeft,
  Star,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import "../styles/ProductInfo.css";

function ProductInfo() {
  return (
    <div className="product-info-page">

      {/* NAVBAR */}
      <header className="product-info-navbar">

        <Link to="/dashboard" className="product-info-brand">
          <div className="product-info-brand-icon">
            <Bot size={20} />
          </div>
          <span>CustoAI</span>
        </Link>

        <nav className="product-info-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/chat">AI Assistant</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/customer-support">Human Support</Link>

          <div className="product-info-avatar">
            S
          </div>
        </nav>

      </header>

      {/* MAIN */}
      <main className="product-info-container">

        <Link
          to="/products"
          className="product-info-back"
        >
          <ArrowLeft size={16} />
          Back to Products
        </Link>

        {/* PRODUCT */}
        <section className="product-info-card">

          <div className="product-info-image">
            <span>🎧</span>
          </div>

          <div className="product-info-details">

            <span className="product-info-category">
              ELECTRONICS
            </span>

            <h1>
              Wireless Headphones
            </h1>

            <div className="product-info-rating">

              <div className="stars">
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
              </div>

              <strong>4.8</strong>

              <span>
                324 reviews
              </span>

            </div>

            <p className="product-info-description">
              Premium wireless headphones with active
              noise cancellation, immersive sound and
              long-lasting battery life.
            </p>

            <div className="product-info-price">
              ₹4,999
              <span>₹6,999</span>
            </div>

            <div className="product-info-stock">
              <CheckCircle2 size={16} />
              In stock — Ready to ship
            </div>

            <div className="product-info-actions">

              <button className="buy-button">
                <ShoppingCart size={17} />
                Add to Cart
              </button>

              <Link
                to="/chat"
                className="ask-ai-button"
              >
                <Bot size={17} />
                Ask AI About Product
              </Link>

            </div>

          </div>

        </section>

        {/* BENEFITS */}
        <section className="product-info-benefits">

          <Benefit
            icon={<Truck size={20} />}
            title="Fast Delivery"
            text="Delivery within 2–4 days"
          />

          <Benefit
            icon={<ShieldCheck size={20} />}
            title="Secure Payment"
            text="100% secure checkout"
          />

          <Benefit
            icon={<RotateCcw size={20} />}
            title="Easy Returns"
            text="7-day return policy"
          />

        </section>

        {/* DESCRIPTION */}
        <section className="product-description-grid">

          <div className="product-description-card">

            <span className="section-label">
              PRODUCT DETAILS
            </span>

            <h2>
              Designed for everyday listening
            </h2>

            <p>
              Enjoy clear audio and deep bass with
              advanced noise cancellation. The lightweight
              design makes these headphones comfortable
              for work, travel and entertainment.
            </p>

            <div className="feature-list">

              <div>
                <CheckCircle2 size={16} />
                Active Noise Cancellation
              </div>

              <div>
                <CheckCircle2 size={16} />
                Up to 40 hours battery
              </div>

              <div>
                <CheckCircle2 size={16} />
                Bluetooth 5.3 connectivity
              </div>

              <div>
                <CheckCircle2 size={16} />
                Comfortable over-ear design
              </div>

            </div>

          </div>

          {/* AI CARD */}
          <aside className="product-ai-card">

            <div className="product-ai-icon">
              <Bot size={22} />
            </div>

            <h2>
              Not sure if it's right for you?
            </h2>

            <p>
              Ask SupportAI about features,
              compatibility, delivery or returns.
            </p>

            <Link to="/chat">
              Ask SupportAI
              <ArrowRight size={14} />
            </Link>

          </aside>

        </section>

      </main>

    </div>
  );
}

function Benefit({ icon, title, text }) {
  return (
    <div className="product-benefit">

      <div className="product-benefit-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

    </div>
  );
}

export default ProductInfo;