import SentimentBadge from "./SentimentBadge";

const MetaItem = ({ label, value }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
    <span className="section-label" style={{ marginBottom: 0 }}>{label}</span>
    <span
      style={{
        color: "var(--text-primary)",
        fontSize: "0.9rem",
        fontWeight: 500,
      }}
    >
      {value}
    </span>
  </div>
);

export default function MovieCard({ data }) {
  const { movie, aiSummary } = data;

  const genres = movie.Genre
    ? movie.Genre.split(",").map((g) => g.trim())
    : [];

  return (
    <article
      className="glass-card"
      style={{
        borderRadius: "var(--radius-lg)",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* corner accent */}
      <span
        style={{
          position: "absolute",
          top: 0, right: 0,
          width: 120, height: 120,
          background:
            "radial-gradient(circle at top right, rgba(201,168,76,0.08), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Main content row ── */}
      <div
        style={{
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          alignItems: "flex-start",
        }}
      >
        {/* Poster */}
        <div className="poster-frame" style={{ width: 200, flexShrink: 0 }}>
          {movie.Poster && movie.Poster !== "N/A" ? (
            <img src={movie.Poster} alt={movie.Title} style={{ width: "100%" }} />
          ) : (
            <div
              style={{
                width: 200, height: 295,
                background: "var(--bg-elevated)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-muted)",
                fontSize: "2rem",
              }}
            >
              🎞
            </div>
          )}
        </div>

        {/* Details */}
        <div style={{ flex: 1, minWidth: 220 }}>
          {/* Genres */}
          {genres.length > 0 && (
            <div
              style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.85rem" }}
            >
              {genres.map((g) => (
                <span key={g} className="tag-pill">{g}</span>
              ))}
            </div>
          )}

          {/* Title */}
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
              fontWeight: 900,
              lineHeight: 1.15,
              color: "var(--text-primary)",
              marginBottom: "0.5rem",
            }}
          >
            {movie.Title}
          </h2>

          {/* Year · Runtime · Rating */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              alignItems: "center",
              marginBottom: "1.25rem",
            }}
          >
            <span
              style={{
                color: "var(--text-secondary)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
              }}
            >
              {movie.Year}
            </span>

            {movie.Runtime && movie.Runtime !== "N/A" && (
              <>
                <span style={{ color: "var(--text-muted)" }}>·</span>
                <span
                  style={{
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.85rem",
                  }}
                >
                  {movie.Runtime}
                </span>
              </>
            )}

            {movie.Rated && movie.Rated !== "N/A" && (
              <>
                <span style={{ color: "var(--text-muted)" }}>·</span>
                <span className="tag-pill">{movie.Rated}</span>
              </>
            )}

            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <span className="rating-badge">
                ★ {movie.imdbRating}
                <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>/10</span>
              </span>
            )}
          </div>

          {/* Plot */}
          {movie.Plot && movie.Plot !== "N/A" && (
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.92rem",
                lineHeight: 1.75,
                marginBottom: "1.5rem",
                borderLeft: "2px solid rgba(201,168,76,0.3)",
                paddingLeft: "0.85rem",
              }}
            >
              {movie.Plot}
            </p>
          )}

          {/* Meta grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "1rem 1.5rem",
            }}
          >
            {movie.Director && movie.Director !== "N/A" && (
              <MetaItem label="Director" value={movie.Director} />
            )}
            {movie.Actors && movie.Actors !== "N/A" && (
              <MetaItem label="Cast" value={movie.Actors} />
            )}
            {movie.Language && movie.Language !== "N/A" && (
              <MetaItem label="Language" value={movie.Language} />
            )}
            {movie.Country && movie.Country !== "N/A" && (
              <MetaItem label="Country" value={movie.Country} />
            )}
          </div>
        </div>
      </div>

      {/* ── Gold divider ── */}
      <div className="gold-divider" style={{ margin: "1.75rem 0" }} />

      {/* ── AI Analysis ── */}
      <div className="ai-box">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "1rem",
          }}
        >
          <div>
            <p className="section-label">🤖 AI Sentiment Analysis</p>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.15rem",
                color: "var(--text-primary)",
              }}
            >
              Critical Reception
            </h3>
          </div>
          <SentimentBadge summary={aiSummary} />
        </div>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.93rem",
            lineHeight: 1.8,
          }}
        >
          {aiSummary}
        </p>
      </div>
    </article>
  );
}