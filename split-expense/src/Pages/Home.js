import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-landing">
      <section className="hero">
        <div className="hero-text">
          <h1>SplitExpense</h1>
          <p>Share costs, settle easily, enjoy peace of mind.</p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn primary">Get Started</Link>
            <Link to="/login" className="btn secondary">Login</Link>
          </div>
        </div>
        <div className="hero-image">
          {/* You can put an illustrative image or illustration here */}
          <img src="/images/expense-illustration.png" alt="Expense Illustration" />
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <h3>Easy Splits</h3>
          <p>Automatically divide expenses between friends or family.</p>
        </div>
        <div className="feature">
          <h3>Balance Tracker</h3>
          <p>See who owes what — in a friendly, human way.</p>
        </div>
        <div className="feature">
          <h3>Group Management</h3>
          <p>Create groups, add members, and track shared expenses.</p>
        </div>
        <div className="feature">
          <h3>Secure & Private</h3>
          <p>Your data stays yours — safe and encrypted.</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to start splitting smarter?</h2>
        <Link to="/signup" className="btn primary large">Create Your First Expense</Link>
      </section>
    </div>
  );
}

export default Home;
