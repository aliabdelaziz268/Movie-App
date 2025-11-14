"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "./Footer";
import { Image } from "react-bootstrap";

export default function MoviesList({ movies, apiImage }) {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage safely
  useEffect(() => {
    if (typeof window === "undefined") return;

    const loadFavorites = () => {
      const stored = localStorage.getItem("favorites");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setFavorites(parsed);
        } catch (error) {
          console.error("Failed to parse favorites:", error);
          setFavorites([]);
        }
      }
    };

    loadFavorites();
  }, []);

  const addToFavorites = (movie) => {
    setFavorites((prev) => {
      if (prev.find((fav) => fav.id === movie.id)) {
        alert(`${movie.title} is already in favorites!`);
        return prev;
      }
      const updated = [...prev, movie];
      localStorage.setItem("favorites", JSON.stringify(updated));
      alert(` ${movie.title} added to favorites!`);
      return updated;
    });
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center text-dark fw-bold">Movies</h1>

      <div className="row">
        {movies.map((movie) => (
          <div className="col-md-3 mb-4" key={movie.id}>
            <div className="movie-card card shadow-lg border-0 h-100 rounded-4 overflow-hidden">
              {/* Image wrapper */}
              <div className="position-relative movie-image-wrapper">
                <Image
                  src={`${apiImage}${movie.poster_path}`}
                  alt={movie.title}
                  className="movie-img"
                />
                {/* Overlay + Heart button */}
                <div className="movie-overlay d-flex justify-content-center align-items-center">
                  <button
                    className="btn btn-light heart-btn"
                    onClick={() => addToFavorites(movie)}
                  >
                    <i className="bi bi-heart-fill"></i>
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="card-body text-center">
                <h5 className="card-title movie-title">{movie.title}</h5>
                <Link
                  href={`/details/${movie.id}`}
                  className="btn btn-dark w-100 mt-2 rounded-3"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
      <style jsx>{`
        .movie-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .movie-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.35);
        }

        .movie-image-wrapper {
          height: 350px;
          overflow: hidden;
          position: relative;
          border-radius: 0.5rem;
        }

        .movie-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .movie-card:hover .movie-img {
          transform: scale(1.08);
        }

        .movie-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .movie-card:hover .movie-overlay {
          opacity: 1;
        }

        .heart-btn {
          font-size: 22px;
          width: 55px;
          height: 55px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: transform 0.2s ease;
        }
        .heart-btn:hover {
          transform: scale(1.15);
        }

        .movie-title {
          font-size: 1rem;
          font-weight: 600;
          height: 45px;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
