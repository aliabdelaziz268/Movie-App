// components/Footer.js
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer bg-dark text-white py-4 mt-auto">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <span>© 2025 MovieFlix. All rights reserved.</span>
        <div className="d-flex gap-3 mt-2 mt-md-0">
          <Link href="/" className="text-white text-decoration-none">
            Home
          </Link>
          <Link href="/about" className="text-white text-decoration-none">
            About
          </Link>
          <Link href="/support" className="text-white text-decoration-none">
            Support
          </Link>
          <Link
            href="/subscriptions"
            className="text-white text-decoration-none"
          >
            Subscriptions
          </Link>
        </div>
      </div>

      <style jsx>{`
        .footer {
          /* position: fixed; */
          bottom: 0;
          left: 0;
          width: 100%;
          background: rgba(18, 18, 18, 0.95);
          backdrop-filter: blur(5px);
          z-index: 50;
        }
        .footer a:hover {
          color: #ff4c4c;
        }
      `}</style>
    </footer>
  );
}
