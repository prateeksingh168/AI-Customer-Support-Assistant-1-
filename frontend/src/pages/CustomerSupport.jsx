import { Link } from "react-router-dom";
import {
  Bot,
  ArrowLeft,
  Headphones,
  MessageCircle,
  Clock3,
  CheckCircle2,
  UserRound,
  Send,
  ShieldCheck,
  Ticket,
} from "lucide-react";

import "../styles/CustomerSupport.css";

function CustomerSupport() {
  return (
    <div className="customer-support-page">

      {/* NAVBAR */}
      <header className="customer-support-navbar">

        <Link to="/dashboard" className="customer-support-brand">
          <div className="customer-support-brand-icon">
            <Bot size={20} />
          </div>

          <span>CustoAI</span>
        </Link>

        <nav className="customer-support-nav">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/chat">
            AI Assistant
          </Link>

          <Link to="/orders">
            Orders
          </Link>

          <Link
            to="/customer-support"
            className="support-active"
          >
            <Headphones size={16} />
            Human Support
          </Link>

          <div className="customer-support-avatar">
            S
          </div>

        </nav>

      </header>

      {/* MAIN */}
      <main className="customer-support-container">

        <Link
          to="/dashboard"
          className="customer-support-back"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* HEADER */}
        <section className="customer-support-heading">

          <div>

            <span>HUMAN SUPPORT</span>

            <h1>
              Talk to a Support Agent
            </h1>

            <p>
              Our support team is here to help you
              with complex issues.
            </p>

          </div>

          <div className="agent-online">

            <span className="online-dot"></span>

            <div>
              <strong>
                Support team online
              </strong>

              <small>
                Usually replies in 2–5 minutes
              </small>
            </div>

          </div>

        </section>

        {/* GRID */}
        <section className="customer-support-grid">

          {/* LEFT */}
          <div className="support-main-card">

            {/* AGENT */}
            <div className="agent-card">

              <div className="agent-avatar">
                <UserRound size={25} />
              </div>

              <div className="agent-info">

                <h2>
                  Customer Support Team
                </h2>

                <p>
                  Order & Product Specialists
                </p>

                <div className="agent-status">
                  <span></span>
                  Available now
                </div>

              </div>

              <div className="agent-time">
                <Clock3 size={15} />
                <span>2–5 min</span>
              </div>

            </div>

            {/* ISSUE */}
            <div className="issue-section">

              <div className="support-section-title">

                <div className="support-title-icon">
                  <Ticket size={18} />
                </div>

                <div>
                  <h2>
                    What do you need help with?
                  </h2>

                  <p>
                    Give the agent a quick summary
                    of your issue.
                  </p>
                </div>

              </div>

              <label>
                Issue
              </label>

              <input
                type="text"
                placeholder="e.g. My order has not arrived"
              />

              <label>
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Explain your issue to the support agent..."
              />

              <div className="issue-options">

                <button
                  type="button"
                  className="selected-option"
                >
                  Order Issue
                </button>

                <button type="button">
                  Product Issue
                </button>

                <button type="button">
                  Payment
                </button>

                <button type="button">
                  Other
                </button>

              </div>

              <button
                type="button"
                className="connect-agent-btn"
              >
                <Headphones size={17} />

                Connect to Human Agent

                <Send size={15} />
              </button>

            </div>

          </div>

          {/* RIGHT */}
          <aside className="support-sidebar">

            {/* HOW IT WORKS */}
            <div className="support-side-card">

              <h2>
                How it works
              </h2>

              <SupportStep
                number="01"
                icon={<MessageCircle size={17} />}
                title="Send your request"
                text="Tell us what you're facing."
              />

              <SupportStep
                number="02"
                icon={<UserRound size={17} />}
                title="Agent connects"
                text="A support agent reviews your issue."
              />

              <SupportStep
                number="03"
                icon={<CheckCircle2 size={17} />}
                title="Get assistance"
                text="Work with the agent to resolve it."
              />

            </div>

            {/* AI FIRST */}
            <div className="ai-first-card">

              <div className="ai-first-icon">
                <Bot size={21} />
              </div>

              <h2>
                Try SupportAI first
              </h2>

              <p>
                Our AI assistant can instantly answer
                common questions about orders, products,
                returns and payments.
              </p>

              <Link to="/chat">
                Ask SupportAI
              </Link>

            </div>

            {/* SECURITY */}
            <div className="secure-support-card">

              <ShieldCheck size={19} />

              <div>

                <strong>
                  Secure support
                </strong>

                <p>
                  Your support conversations are protected.
                </p>

              </div>

            </div>

          </aside>

        </section>

        {/* STATUS */}
        <section className="support-status-bar">

          <div className="status-bar-icon">
            <CheckCircle2 size={19} />
          </div>

          <div>

            <strong>
              Human support is available
            </strong>

            <p>
              Average response time today: 3 minutes
            </p>

          </div>

          <span>
            Online
          </span>

        </section>

      </main>

    </div>
  );
}


/* SUPPORT STEP */

function SupportStep({
  number,
  icon,
  title,
  text,
}) {
  return (
    <div className="support-step">

      <div className="support-step-number">
        {number}
      </div>

      <div className="support-step-icon">
        {icon}
      </div>

      <div>
        <h3>
          {title}
        </h3>

        <p>
          {text}
        </p>
      </div>

    </div>
  );
}

export default CustomerSupport;