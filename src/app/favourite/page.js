"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Image } from "react-bootstrap";

export default function FavouritePage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = () => {
      if (typeof window !== "undefined") {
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
      }
    };

    loadFavorites();
  }, []);

  const removeFavorite = (id) => {
    setFavorites((prev) => {
      const updated = prev.filter((movie) => movie.id !== id);
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <div className="container py-5">
      <h1 className="mb-5 text-center text-danger fw-bold">My Favorites</h1>

      {favorites.length === 0 ? (
        <div className="text-center">
          <p className="text-dark mb-3">No favorite movies yet.</p>
          <Link href="/" className="btn btn-dark btn-lg">
            Back to Home
          </Link>
        </div>
      ) : (
        <div className="row">
          {favorites.map((movie) => (
            <div className="col-md-3 mb-4" key={movie.id}>
              <div className="card shadow-lg h-100 rounded-4 overflow-hidden favorite-card">
                <Link href={`/details/${movie.id}`}>
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="card-img-top movie-img"
                  />
                </Link>

                <div className="card-body text-center d-flex flex-column justify-content-between">
                  <h5 className="card-title mb-3">{movie.title}</h5>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-danger flex-fill"
                      onClick={() => removeFavorite(movie.id)}
                    >
                      Remove
                    </button>
                    <Link href={`/details/${movie.id}`} className="flex-fill">
                      <button className="btn btn-dark w-100">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <style jsx>{`
            .favorite-card {
              transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .favorite-card:hover {
              transform: translateY(-5px);
              box-shadow: 0 10px 20px rgba(0, 0, 0, 0.35);
            }

            .movie-img {
              height: 350px;
              object-fit: cover;
              transition: transform 0.4s ease;
            }

            .favorite-card:hover .movie-img {
              transform: scale(1.05);
            }

            .card-title {
              font-size: 1rem;
              font-weight: 600;
              height: 45px;
              overflow: hidden;
            }

            .btn {
              transition: transform 0.2s ease;
            }
            .btn:hover {
              transform: scale(1.05);
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
