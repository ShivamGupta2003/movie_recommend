"use client";

import { useState } from "react";
import MovieCard from "@/components/MovieCard";
import Loader from "@/components/Loader";

export default function Home() {
  const [imdbId, setImdbId]   = useState("");
  const [data, setData]       = useState(null);
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMovie = async () => {
    if (!imdbId.trim()) {
      setError("Please enter a valid IMDb ID");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch("/api/movie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imdbId: imdbId.trim() }),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.error || "Something went wrong");
      } else {
        setData(result);
      }
    } catch {
      setError("Network error — please try again");
    }

    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") fetchMovie();
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        position: "relative",
        zIndex: 1,
        padding: "0 1.25rem",
        paddingBottom: "4rem",
      }}
    >
      {/* ── Ambient spotlight ── */}
      <div
        style={{
          position: "fixed",
          top: "-20vh",
          left: "50%",
          transform: "translateX(-50%)",
          width: "60vw",
          height: "60vh",
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Header ── */}
      <header
        style={{
          maxWidth: 760,
          margin: "0 auto",
          paddingTop: "4.5rem",
          paddingBottom: "3rem",
          textAlign: "center",
          animation: "fadeUp 0.7s ease forwards",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* film-strip top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            marginBottom: "1.75rem",
          }}
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: 18,
                height: 11,
                border: "1.5px solid rgba(201,168,76,0.35)",
                borderRadius: 2,
                background: "rgba(201,168,76,0.04)",
              }}
            />
          ))}
        </div>

        <p className="section-label">Powered by AI · IMDb Data</p>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: "0.75rem",
          }}
        >
          <span className="text-gold-shimmer">AI Movie</span>{" "}
          <span style={{ color: "var(--text-primary)" }}>Insight Builder</span>
        </h1>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.95rem",
            fontWeight: 300,
            letterSpacing: "0.02em",
            maxWidth: 420,
            margin: "0 auto",
          }}
        >
          Enter any IMDb ID to unlock AI-generated sentiment analysis and cinematic insights
        </p>

        {/* decorative divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginTop: "2rem",
          }}
        >
          <div className="gold-divider" style={{ flex: 1 }} />
          <span style={{ color: "var(--gold)", fontSize: "1.1rem" }}>✦</span>
          <div className="gold-divider" style={{ flex: 1 }} />
        </div>
      </header>

      {/* ── Search Bar ── */}
      <section
        style={{
          maxWidth: 640,
          margin: "0 auto 2.5rem",
          animation: "fadeUp 0.7s 0.15s ease both",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className="glass-card"
          style={{
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem 1.75rem",
          }}
        >
          <p className="section-label" style={{ marginBottom: "0.85rem" }}>
            🎬 Search by IMDb ID
          </p>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
            }}
          >
            <input
              className="cinema-input"
              type="text"
              placeholder="e.g.  tt0133093  ·  tt0111161  ·  tt1375666"
              value={imdbId}
              onChange={(e) => setImdbId(e.target.value)}
              onKeyDown={handleKey}
              style={{ flex: 1, minWidth: 220 }}
            />
            <button
              className="cinema-btn"
              onClick={fetchMovie}
              disabled={loading}
            >
              {loading ? "Searching…" : "Analyse →"}
            </button>
          </div>

          {/* example hints */}
          <div
            style={{
              marginTop: "0.85rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
            }}
          >
            {["tt0111161", "tt0068646", "tt0468569", "tt0133093"].map((id) => (
              <button
                key={id}
                onClick={() => setImdbId(id)}
                className="tag-pill"
                style={{ cursor: "pointer", border: "none", background: "rgba(255,255,255,0.05)" }}
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── States ── */}
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {loading && <Loader />}
        {error && (
          <div className="error-banner" style={{ maxWidth: 480, margin: "0 auto" }}>
            ⚠ {error}
          </div>
        )}
        {data && (
          <div style={{ animation: "fadeUp 0.55s ease forwards" }}>
            <MovieCard data={data} />
          </div>
        )}
      </div>
    </main>
  );
}