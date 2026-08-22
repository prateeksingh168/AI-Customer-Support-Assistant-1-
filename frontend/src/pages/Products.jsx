import { Link } from "react-router-dom";
import {
  Bot,
  ArrowLeft,
  Search,
  Star,
  ArrowRight,
  Truck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import "../styles/Products.css";

function Products() {
  const products = [
    {
      id: 1,
      emoji: "🎧",
      category: "ELECTRONICS",
      name: "Wireless Headphones",
      description: "Premium sound with active noise cancellation.",
      price: "₹4,999",
      rating: "4.8",
    },
    {
      id: 2,
      emoji: "⌚",
      category: "WEARABLES",
      name: "Smart Watch Pro",
      description: "Track fitness, calls and notifications easily.",
      price: "₹3,499",
      rating: "4.7",
    },
    {
      id: 3,
      emoji: "🖱️",
      category: "ACCESSORIES",
      name: "Wireless Mouse",
      description: "Ergonomic design with smooth wireless control.",
      price: "₹899",
      rating: "4.6",
    },
    {
      id: 4,
      emoji: "⌨️",
      category: "ACCESSORIES",
      name: "Mechanical Keyboard",
      description: "Fast responsive keys for work and gaming.",
      price: "₹2,499",
      rating: "4.8",
    },
    {
      id: 5,
      emoji: "📱",
      category: "ELECTRONICS",
      name: "Smartphone",
      description: "Powerful performance with a bright display.",
      price: "₹18,999",
      rating: "4.7",
    },
    {
      id: 6,
      emoji: "🔊",
      category: "AUDIO",
      name: "Bluetooth Speaker",
      description: "Portable speaker with rich and powerful audio.",
      price: "₹1,799",
      rating: "4.5",
    },
  ];

  return (
    <div className="products-page">

      {/* NAVBAR */}
      <header className="products-navbar">

        <Link to="/dashboard" className="products-brand">
          <div className="products-brand-icon">
            <Bot size={20} />
          </div>

          <span>CustoAI</span>
        </Link>

        <nav className="products-nav">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/chat">
            AI Assistant
          </Link>

          <Link to="/orders">
            Orders
          </Link>

          <Link to="/customer-support">
            Human Support
          </Link>

          <div className="products-avatar">
            S
          </div>

        </nav>

      </header>

      {/* MAIN */}
      <main className="products-container">

        <Link
          to="/dashboard"
          className="products-back"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* HEADER */}
        <section className="products-heading">

          <div>
            <span>PRODUCT CATALOG</span>

            <h1>
              Explore Our Products
            </h1>

            <p>
              Browse products and ask SupportAI
              for help choosing the right one.
            </p>
          </div>

          <div className="products-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search products..."
            />
          </div>

        </section>

        {/* FILTERS */}
        <div className="products-filters">

          <button className="product-filter-active">
            All Products
          </button>

          <button>
            Electronics
          </button>

          <button>
            Accessories
          </button>

          <button>
            Wearables
          </button>

          <button>
            Audio
          </button>

        </div>

        {/* PRODUCTS */}
        <section className="products-grid">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </section>

        {/* BENEFITS */}
        <section className="products-benefits">

          <Benefit
            icon={<Truck size={20} />}
            title="Fast Delivery"
            text="Quick delivery to your doorstep"
          />

          <Benefit
            icon={<ShieldCheck size={20} />}
            title="Secure Shopping"
            text="Safe and protected checkout"
          />

          <Benefit
            icon={<Sparkles size={20} />}
            title="AI Assistance"
            text="Get instant product guidance"
          />

        </section>

        {/* AI BANNER */}
        <section className="products-ai-banner">

          <div className="products-ai-icon">
            <Bot size={22} />
          </div>

          <div>
            <h2>
              Need help choosing a product?
            </h2>

            <p>
              Tell SupportAI what you're looking for
              and get personalized recommendations.
            </p>
          </div>

          <Link to="/chat">
            Ask SupportAI
            <ArrowRight size={15} />
          </Link>

        </section>

      </main>

    </div>
  );
}


/* PRODUCT CARD */

function ProductCard({ product }) {
  return (
    <article className="product-card">

      <div className="product-image">
        <span>{product.emoji}</span>
      </div>

      <div className="product-card-content">

        <div className="product-card-top">

          <span className="product-category">
            {product.category}
          </span>

          <span className="product-rating">
            <Star size={13} fill="currentColor" />
            {product.rating}
          </span>

        </div>

        <h2>
          {product.name}
        </h2>

        <p>
          {product.description}
        </p>

        <div className="product-card-bottom">

          <strong>
            {product.price}
          </strong>

          <Link to="/product-info">
            View Details
            <ArrowRight size={14} />
          </Link>

        </div>

      </div>

    </article>
  );
}


/* BENEFIT */

function Benefit({ icon, title, text }) {
  return (
    <div className="products-benefit">

      <div className="benefit-icon">
        {icon}
      </div>

      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>

    </div>
  );
}

export default Products;