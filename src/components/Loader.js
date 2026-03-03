export default function Loader() {
  return (
    <div className="reel-loader">
      <div className="reel-spinner" />
      <p
        style={{
          color: "var(--text-muted)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          animation: "fadeIn 0.5s 0.2s ease both",
          opacity: 0,
        }}
      >
        Fetching reel data…
      </p>
    </div>
  );
}