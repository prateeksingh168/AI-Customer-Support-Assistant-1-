import { Link } from "react-router-dom";
import {
  Bot,
  ArrowLeft,
  Send,
  UserRound,
  Sparkles,
  Package,
  RotateCcw,
  CreditCard,
  Headphones,
} from "lucide-react";

import "../styles/AIAssistant.css";

function AIAssistant() {
  return (
    <div className="ai-page">

      {/* NAVBAR */}
      <header className="ai-navbar">

        <Link to="/dashboard" className="ai-brand">
          <div className="ai-brand-icon">
            <Bot size={19} />
          </div>
          <span>CustoAI</span>
        </Link>

        <nav className="ai-nav">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link
            to="/chat"
            className="ai-active"
          >
            AI Assistant
          </Link>

          <Link to="/orders">
            Orders
          </Link>

          <Link to="/customer-support">
            Human Support
          </Link>

          <div className="ai-avatar">
            S
          </div>

        </nav>

      </header>

      {/* MAIN */}
      <main className="ai-container">

        <Link
          to="/dashboard"
          className="ai-back"
        >
          <ArrowLeft size={15} />
          Back to Dashboard
        </Link>

        {/* HEADER */}
        <section className="ai-heading">

          <div>
            <span>AI CUSTOMER SUPPORT</span>

            <h1>
              How can I help you?
            </h1>

            <p>
              Ask me anything about your orders,
              products, payments or returns.
            </p>
          </div>

          <div className="ai-online">
            <span></span>
            AI Online
          </div>

        </section>

        {/* CHAT AREA */}
        <section className="ai-chat-card">

          {/* CHAT HEADER */}
          <div className="ai-chat-header">

            <div className="ai-chat-profile">

              <div className="ai-chat-icon">
                <Bot size={20} />
              </div>

              <div>
                <strong>
                  SupportAI
                </strong>

                <span>
                  Your intelligent support assistant
                </span>
              </div>

            </div>

            <Sparkles
              size={18}
              className="ai-sparkle"
            />

          </div>

          {/* MESSAGES */}
          <div className="ai-messages">

            <div className="ai-message ai-bot-message">

              <div className="message-avatar bot">
                <Bot size={15} />
              </div>

              <div className="message-content">

                <span className="message-name">
                  SupportAI
                </span>

                <div className="message-bubble">
                  Hi Sakshi! 👋 I'm your AI support
                  assistant. How can I help you today?
                </div>

              </div>

            </div>

            <div className="ai-message ai-user-message">

              <div className="message-content">

                <span className="message-name">
                  You
                </span>

                <div className="message-bubble">
                  I want to track my latest order.
                </div>

              </div>

              <div className="message-avatar user">
                <UserRound size={15} />
              </div>

            </div>

            <div className="ai-message ai-bot-message">

              <div className="message-avatar bot">
                <Bot size={15} />
              </div>

              <div className="message-content">

                <span className="message-name">
                  SupportAI
                </span>

                <div className="message-bubble">
                  Sure! Your latest order
                  <strong> #ORD-92841 </strong>
                  is currently in transit and is
                  expected to arrive soon.
                </div>

              </div>

            </div>

          </div>

          {/* SUGGESTIONS */}
          <div className="ai-suggestions">

            <span>Try asking</span>

            <div className="suggestion-list">

              <button>
                <Package size={14} />
                Where is my order?
              </button>

              <button>
                <RotateCcw size={14} />
                How can I return an item?
              </button>

              <button>
                <CreditCard size={14} />
                Payment issue
              </button>

              <button>
                <Headphones size={14} />
                Talk to an agent
              </button>

            </div>

          </div>

          {/* INPUT */}
          <div className="ai-input-area">

            <input
              type="text"
              placeholder="Type your message..."
            />

            <button
              type="button"
              className="ai-send-btn"
            >
              <Send size={16} />
            </button>

          </div>

          <p className="ai-disclaimer">
            SupportAI may occasionally make mistakes.
            Please verify important information.
          </p>

        </section>

      </main>

    </div>
  );
}

export default AIAssistant;