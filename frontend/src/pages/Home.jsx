import { Link } from "react-router-dom";

import {
  MessageCircle,
  Package,
  Headphones,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Bot,
} from "lucide-react";

import "../styles/Home.css";

function Home() {
  return (
    <div className="home">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">

          <div className="logo-icon">
            <Bot size={21} />
          </div>

          <span>SupportAI</span>

        </div>

        <div className="nav-links">

          <a href="#features">
            Features
          </a>

          <a href="#how-it-works">
            How It Works
          </a>

          <a href="#about">
            About
          </a>

        </div>

        <Link
          to="/chat"
          className="nav-btn"
        >
          Try Assistant
          <ArrowRight size={17} />
        </Link>

      </nav>


      {/* HERO */}

      <section className="hero">

        <div className="hero-left">

          <div className="hero-badge">

            <Sparkles size={15} />

            AI-Powered Customer Support

          </div>

          <h1>
            Smarter Support.
            <br />

            <span>Happier Customers.</span>
          </h1>

          <p>
            An intelligent AI customer support assistant
            that answers questions, tracks orders,
            handles complaints and connects customers
            with human support.
          </p>


          <div className="hero-buttons">

            <Link
              to="/chat"
              className="primary-btn"
            >
              Start Chatting

              <ArrowRight size={18} />

            </Link>

            <Link
              to="/orders"
              className="secondary-btn"
            >
              Track Order
            </Link>

          </div>


          <div className="trust-row">

            <div>
              <CheckCircle2 size={16} />
              Instant Answers
            </div>

            <div>
              <CheckCircle2 size={16} />
              24/7 Support
            </div>

            <div>
              <CheckCircle2 size={16} />
              Human Escalation
            </div>

          </div>

        </div>


        {/* CHAT PREVIEW */}

        <div className="chat-preview">

          <div className="chat-header">

            <div className="ai-icon">
              <Bot size={20} />
            </div>

            <div>

              <strong>
                SupportAI
              </strong>

              <small>
                Online • Ready to help
              </small>

            </div>

            <div className="online"></div>

          </div>


          <div className="chat-body">

            <div className="ai-msg">
              Hi! 👋 I'm your AI support assistant.
              How can I help you today?
            </div>

            <div className="user-msg">
              Where is my order?
            </div>

            <div className="ai-msg">
              Sure! Please provide your order ID
              and I'll check the latest status.
            </div>

          </div>


          <div className="chat-input-preview">

            <span>
              Type your message...
            </span>

            <div className="send-btn">
              <ArrowRight size={16} />
            </div>

          </div>

        </div>

      </section>


      {/* FEATURES */}

      <section
        className="features"
        id="features"
      >

        <div className="section-title">

          <span>
            POWERFUL FEATURES
          </span>

          <h2>
            Everything your customers
            <br />
            need in one place.
          </h2>

          <p>
            From simple questions to complex
            support issues, SupportAI handles
            the complete customer journey.
          </p>

        </div>


        <div className="feature-grid">

          <Feature
            icon={<MessageCircle />}
            title="AI Customer Chat"
            text="Get instant intelligent answers to customer queries."
          />

          <Feature
            icon={<Package />}
            title="Order Tracking"
            text="Customers can quickly check their order status."
          />

          <Feature
            icon={<ShieldCheck />}
            title="Smart Complaints"
            text="Create and manage customer support tickets."
          />

          <Feature
            icon={<Headphones />}
            title="Human Support"
            text="Escalate complex problems to human agents."
          />

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section
        className="how"
        id="how-it-works"
      >

        <div className="section-title">

          <span>
            HOW IT WORKS
          </span>

          <h2>
            Simple. Fast. Intelligent.
          </h2>

        </div>


        <div className="steps">

          <Step
            number="01"
            title="Ask"
            text="Customer sends a question to the AI assistant."
          />

          <Step
            number="02"
            title="Understand"
            text="AI understands the customer query."
          />

          <Step
            number="03"
            title="Resolve"
            text="AI finds information and solves the issue."
          />

          <Step
            number="04"
            title="Escalate"
            text="Complex issues are sent to human support."
          />

        </div>

      </section>


      {/* CTA */}

      <section
        className="cta"
        id="about"
      >

        <div>

          <span>
            READY TO GET STARTED?
          </span>

          <h2>
            Let AI handle your
            <br />
            customer support.
          </h2>

          <p>
            Fast answers. Smart automation.
            Better customer experiences.
          </p>

        </div>


        <Link
          to="/chat"
          className="cta-btn"
        >
          Launch Assistant
          <ArrowRight size={18} />
        </Link>

      </section>


      {/* FOOTER */}

      <footer>

        <div className="logo">

          <div className="logo-icon">
            <Bot size={18} />
          </div>

          <span>
            SupportAI
          </span>

        </div>

        <p>
          AI-powered customer support assistant.
        </p>

        <small>
          © 2026 SupportAI
        </small>

      </footer>

    </div>
  );
}


function Feature({
  icon,
  title,
  text,
}) {

  return (

    <div className="feature-card">

      <div className="feature-icon">
        {icon}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {text}
      </p>

      <ArrowRight
        size={18}
        className="feature-arrow"
      />

    </div>

  );
}


function Step({
  number,
  title,
  text,
}) {

  return (

    <div className="step">

      <div className="step-number">
        {number}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {text}
      </p>

    </div>

  );
}


export default Home;