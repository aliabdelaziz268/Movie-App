"use client";

import Link from "next/link";
import React from "react";
import AuthButtons from "./AuthButtons";
import "bootstrap-icons/font/bootstrap-icons.css";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top px-4 py-2 custom-navbar">
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-3 text-danger" href="/">
          Movie App
        </Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-3">
            <li className="nav-item">
              <Link className="nav-link text-light nav-link-custom" href="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link text-light nav-link-custom"
                href="/favourite"
              >
                Favourite
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-light nav-link-custom"
                href="/about"
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link text-light nav-link-custom"
                href="/support"
              >
                Support
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link text-light nav-link-custom"
                href="/subscriptions"
              >
                Subscriptions
              </Link>
            </li>
          </ul>

          {/* Icons + Auth */}
          <div className="d-flex align-items-center gap-3">
            {/* Search Icon */}
            <button className="icon-btn">
              <i className="bi bi-search"></i>
            </button>

            {/* Notifications Icon */}
            <button className="icon-btn position-relative">
              <i className="bi bi-bell"></i>
              <span className="notification-badge"></span>
            </button>

            {/* Auth Buttons */}
            <AuthButtons />
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-navbar {
          backdrop-filter: blur(8px);
          background: rgba(18, 18, 18, 0.9) !important;
        }

        .nav-link-custom {
          position: relative;
          font-weight: 500;
          padding: 8px 14px;
          transition: 0.3s ease;
        }

        .nav-link-custom:hover {
          color: #ff4c4c !important;
        }

        /* Underline hover effect */
        .nav-link-custom::after {
          content: "";
          position: absolute;
          width: 0%;
          height: 2px;
          background: #ff4c4c;
          left: 0;
          bottom: 0;
          transition: width 0.3s ease;
        }
        .nav-link-custom:hover::after {
          width: 100%;
        }

        /* Icon Buttons */
        .icon-btn {
          background: transparent;
          border: none;
          color: #fff;
          font-size: 1.3rem;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .icon-btn:hover {
          color: #ff4c4c;
          transform: scale(1.15);
        }

        /* Notification dot */
        .notification-badge {
          position: absolute;
          top: -3px;
          right: -3px;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: white;
        }
      `}</style>
    </nav>
  );
};

export default NavBar;
