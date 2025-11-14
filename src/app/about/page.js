"use client";

import Link from "next/link";
import { Image } from "react-bootstrap";

export default function About() {
  return (
    <div className="about-page text-white min-vh-100 d-flex flex-column">
      {/* Hero Section */}
      <section className="about-hero d-flex align-items-center text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">About Movie App</h1>
          <p className="lead w-75 mx-auto">
            Discover the world of movies in one place — fast, modern, and always
            up-to-date.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="container py-5 flex-grow-1">
        <div className="row align-items-center">
          {/* Left Image */}
          <div className="col-md-5 mb-4 mb-md-0 text-center">
            <Image
              src="https://image.tmdb.org/t/p/w500/wwemzKWzjKYJFfCeiB57q3r4Bcm.png"
              alt="Movies Logo"
              className="img-fluid rounded shadow-lg about-img"
            />
          </div>

          {/* Right Text */}
          <div className="col-md-7 ps-md-4">
            <h2 className="fw-bold mb-3">Welcome to Movie App</h2>
            <p className="mb-3">
              <strong>Movie App</strong> is your hub for exploring popular,
              trending, and top-rated films. Whether you’re searching for
              classics or the latest blockbusters, Movie App delivers everything
              in one place.
            </p>
            <p className="mb-3">
              Built with <strong>Next.js</strong> and{" "}
              <strong>Static Site Generation (SSG)</strong> for blazing-fast
              performance. Enjoy smooth browsing and instant page loads.
            </p>
            <p className="mb-4">
              Explore our catalog, view movie details, or download your
              favorites. All data is powered by{" "}
            </p>

            <Link
              href="/"
              className="btn btn-danger btn-lg rounded-3 px-4 shadow"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features py-5 bg-dark">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Why Choose Movie App?</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="feature-card p-4 rounded-4 shadow">
                <i className="bi bi-lightning-charge-fill feature-icon"></i>
                <h5 className="mt-3 fw-bold">Ultra Fast</h5>
                <p>Next.js SSG ensures lightning-fast performance.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="feature-card p-4 rounded-4 shadow">
                <i className="bi bi-film feature-icon"></i>
                <h5 className="mt-3 fw-bold">Real Movie Data</h5>
                <p>Powered by live TMDB API for accurate information.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="feature-card p-4 rounded-4 shadow">
                <i className="bi bi-phone-fill feature-icon"></i>
                <h5 className="mt-3 fw-bold">Responsive Design</h5>
                <p>Beautiful layout for desktop, tablet, and mobile.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        .about-page {
          background: linear-gradient(135deg, #0d0d0d, #1a1a1a);
        }
        .about-hero {
          background: url("https://wallpaperaccess.com/full/5946260.jpg")
            center/cover no-repeat;
          background-blend-mode: overlay;
          background-color: rgba(0, 0, 0, 0.6);
        }
        .about-img {
          border: 3px solid #de3545;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .about-img:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
        }
        .features {
          background: #111;
        }
        .feature-card {
          background: #1a1a1a;
          transition: transform 0.3s, background 0.3s;
        }
        .feature-card:hover {
          transform: translateY(-6px);
          background: #222;
        }
        .feature-icon {
          font-size: 2.3rem;
          color: #ff4d4d;
        }
        h1,
        h2,
        p {
          color: #f5f5f5;
        }
        @media (max-width: 768px) {
          .about-img {
            width: 80%;
            margin: 0 auto 20px;
          }
        }
      `}</style>
    </div>
  );
}
