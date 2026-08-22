import { Link } from "react-router-dom";
import {
  Bot,
  ArrowLeft,
  Ticket,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Send,
  ShieldCheck,
} from "lucide-react";

import "../styles/Complaints.css";

function Complaints() {
  return (
    <div className="complaints-page">

      {/* NAVBAR */}
      <header className="complaints-navbar">

        <Link to="/dashboard" className="complaints-brand">
          <div className="complaints-brand-icon">
            <Bot size={20} />
          </div>

          <span>CustoAI</span>
        </Link>

        <nav className="complaints-nav">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/chat">
            AI Assistant
          </Link>

          <Link to="/orders">
            Orders
          </Link>

          <Link to="/products">
            Products
          </Link>

          <div className="complaints-avatar">
            S
          </div>

        </nav>

      </header>

      {/* MAIN */}
      <main className="complaints-container">

        <Link
          to="/dashboard"
          className="complaints-back"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* HEADER */}
        <section className="complaints-heading">

          <div>
            <span>COMPLAINT CENTER</span>

            <h1>
              Raise a Complaint
            </h1>

            <p>
              Tell us about your issue and our team
              will work to resolve it.
            </p>
          </div>

          <div className="complaint-status">

            <CheckCircle2 size={18} />

            <div>
              <strong>
                Support is available
              </strong>

              <small>
                Average response time: 3 minutes
              </small>
            </div>

          </div>

        </section>

        {/* MAIN GRID */}
        <section className="complaints-grid">

          {/* FORM */}
          <div className="complaint-form-card">

            <div className="complaint-section-title">

              <div className="complaint-title-icon">
                <Ticket size={19} />
              </div>

              <div>
                <h2>
                  Complaint Details
                </h2>

                <p>
                  Provide a few details about your problem.
                </p>
              </div>

            </div>

            <label>
              Complaint Subject
            </label>

            <input
              type="text"
              placeholder="e.g. My order arrived damaged"
            />

            <label>
              Complaint Type
            </label>

            <select defaultValue="">
              <option value="" disabled>
                Select complaint type
              </option>

              <option>
                Order Issue
              </option>

              <option>
                Product Issue
              </option>

              <option>
                Payment Issue
              </option>

              <option>
                Delivery Issue
              </option>

              <option>
                Other
              </option>
            </select>

            <label>
              Order ID
            </label>

            <input
              type="text"
              placeholder="e.g. ORD-10245"
            />

            <label>
              Describe Your Complaint
            </label>

            <textarea
              rows="6"
              placeholder="Please explain your issue in detail..."
            />

            <button
              type="button"
              className="submit-complaint-btn"
            >
              <Send size={17} />
              Submit Complaint
            </button>

          </div>

          {/* SIDEBAR */}
          <aside className="complaints-sidebar">

            {/* TRACK CARD */}
            <div className="complaint-side-card">

              <h2>
                Complaint Process
              </h2>

              <ComplaintStep
                number="01"
                icon={<Send size={16} />}
                title="Submit complaint"
                text="Tell us what went wrong."
              />

              <ComplaintStep
                number="02"
                icon={<Clock3 size={16} />}
                title="Under review"
                text="Our support team checks your issue."
              />

              <ComplaintStep
                number="03"
                icon={<CheckCircle2 size={16} />}
                title="Issue resolved"
                text="We work with you until it is solved."
              />

            </div>

            {/* IMPORTANT */}
            <div className="complaint-info-card">

              <div className="complaint-info-icon">
                <AlertCircle size={20} />
              </div>

              <h2>
                Before submitting
              </h2>

              <p>
                Make sure your order ID and complaint
                details are correct. This helps our team
                resolve your issue faster.
              </p>

            </div>

            {/* SECURITY */}
            <div className="complaint-security-card">

              <ShieldCheck size={20} />

              <div>
                <strong>
                  Your information is secure
                </strong>

                <p>
                  Complaint details are only used
                  to provide customer support.
                </p>
              </div>

            </div>

          </aside>

        </section>

        {/* BOTTOM */}
        <section className="complaints-help-banner">

          <div className="complaints-help-icon">
            <Bot size={22} />
          </div>

          <div>
            <h2>
              Need quick help?
            </h2>

            <p>
              SupportAI can help answer common questions
              before you submit a complaint.
            </p>
          </div>

          <Link to="/chat">
            Ask SupportAI
          </Link>

        </section>

      </main>

    </div>
  );
}


/* COMPLAINT STEP */

function ComplaintStep({
  number,
  icon,
  title,
  text,
}) {
  return (
    <div className="complaint-step">

      <div className="complaint-step-number">
        {number}
      </div>

      <div className="complaint-step-icon">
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

export default Complaints;