"use client";

import Link from "next/link";

export default function Support() {
  return (
    <div
      className="container py-5 text-dark"
      style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
    >
      {/* Hero Section */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <h1 className="display-4 fw-bold text-danger">Support</h1>
          <p className="lead">
            Need help with Movie App? Our support team is ready to assist you.
            Find FAQs, guides, and get direct help to make your experience
            smooth.
          </p>
          <Link href="/" className="btn btn-danger btn-lg mt-3 rounded-3 px-4">
            Back to Home
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <i className="bi bi-chat-dots display-4 mb-3 text-danger"></i>
              <h5 className="card-title">Live Chat</h5>
              <p className="card-text">
                Chat with our support agents in real-time for quick assistance.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <i className="bi bi-question-circle display-4 mb-3 text-danger"></i>
              <h5 className="card-title">FAQs</h5>
              <p className="card-text">
                Browse our frequently asked questions for instant answers.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <i className="bi bi-envelope display-4 mb-3 text-danger"></i>
              <h5 className="card-title">Email Support</h5>
              <p className="card-text">
                Send us an email and we’ll respond as quickly as possible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
