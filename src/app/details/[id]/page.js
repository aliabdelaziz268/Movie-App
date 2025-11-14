import { Image } from "react-bootstrap";

export default async function MovieDetails({ params }) {
  const { id } = await params;
  const api = process.env.NEXT_PUBLIC_MOVIE_API;
  const apiKey = process.env.MOVIE_API_KEY;

  const res = await fetch(`${api}/movie/${id}?api_key=${apiKey}`, {
    cache: "no-store",
  });

  const data = await res.json();

  // Simple error handling
  if (!data || !data.title) {
    return (
      <div className="bg-dark text-white p-4">
        <p>No movie data found.</p>
      </div>
    );
  }

  return (
    <div className="bg-dark text-white min-vh-100 p-4 d-flex align-items-start">
      <div className="container py-4">
        <div className="row g-5">
          {/* Poster */}
          <div className="col-12 col-lg-4 d-flex justify-content-center">
            {data.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                alt={data.title}
                className="img-fluid rounded shadow-lg movie-poster"
                style={{
                  maxHeight: "600px",
                  objectFit: "cover",
                  border: "2px solid rgba(255,255,255,0.1)",
                }}
              />
            ) : (
              <p className="text-secondary fst-italic">No image available</p>
            )}
          </div>

          {/* Details */}
          <div className="col-12 col-lg-8">
            <h1 className="display-4 fw-bold mb-3 text-gradient">
              {data.title}
            </h1>

            <div className="d-flex flex-wrap gap-3 mb-4 small">
              <span className="badge bg-warning text-dark px-3 py-2 fw-bold">
                ⭐ {data.vote_average}
              </span>
              <span className="badge bg-secondary bg-opacity-50 px-3 py-2">
                Votes: {data.vote_count}
              </span>
              <span className="badge bg-secondary bg-opacity-50 px-3 py-2">
                Release: {data.release_date}
              </span>
              <span className="badge bg-secondary bg-opacity-50 px-3 py-2">
                ⏱ {data.runtime} min
              </span>
            </div>

            <p className="lead opacity-75 fs-5 lh-lg">
              {data.overview || "No overview available"}
            </p>

            <div
              className="p-4 rounded my-4 shadow-sm"
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(5px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="row gy-3">
                <div className="col-6">
                  <strong className="text-white-50">Release:</strong>{" "}
                  {data.release_date}
                </div>
                <div className="col-6">
                  <strong className="text-white-50">Rating:</strong>⭐{" "}
                  {data.vote_average}
                </div>
                <div className="col-6">
                  <strong className="text-white-50">Votes:</strong>{" "}
                  {data.vote_count}
                </div>
                <div className="col-6">
                  <strong className="text-white-50">Duration:</strong>{" "}
                  {data.runtime} min
                </div>
              </div>
            </div>

            {/* Genres */}
            {data.genres && (
              <div className="mb-4">
                {data.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="badge genre-tag me-2 mb-2 px-3 py-2"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="d-flex flex-wrap gap-3 mt-3">
              <button className="btn btn-warning fw-semibold px-4 py-2 shadow-sm">
                ⭐ Rate
              </button>
              <button className="btn btn-outline-light fw-semibold px-4 py-2">
                + Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .movie-poster {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .movie-poster:hover {
          transform: scale(1.02);
          box-shadow: 0 10px 30px rgba(255, 255, 255, 0.2);
        }

        .text-gradient {
          background: linear-gradient(90deg, #ffffff, #fbc531);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .genre-tag {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(4px);
        }
        .genre-tag:hover {
          background: rgba(255, 255, 255, 0.2);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
