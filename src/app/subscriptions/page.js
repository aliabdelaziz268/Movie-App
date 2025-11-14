"use client";

import Link from "next/link";

export default function Subscriptions() {
  return (
    <div
      className="container py-5 text-dark"
      style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
    >
      {/* Hero Section */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <h1 className="display-4 fw-bold text-danger">Subscriptions</h1>
          <p className="lead">
            Unlock premium features with Movie App subscriptions. Enjoy ad-free
            browsing, exclusive trending movies, and unlimited downloads.
          </p>
          <Link href="/" className="btn btn-danger btn-lg mt-3 rounded-3 px-4">
            Back to Home
          </Link>
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-danger">Basic</h5>
              <p className="card-text">
                Free access to popular movies with ads.
              </p>
              <span className="fs-4 fw-bold">$0</span>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-danger">Premium</h5>
              <p className="card-text">
                Ad-free browsing and trending movies access.
              </p>
              <span className="fs-4 fw-bold">$9.99 / month</span>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-danger">Ultimate</h5>
              <p className="card-text">
                All features + unlimited downloads & priority support.
              </p>
              <span className="fs-4 fw-bold">$19.99 / month</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
