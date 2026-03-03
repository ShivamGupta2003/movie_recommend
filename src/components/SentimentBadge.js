export default function SentimentBadge({ summary }) {
  const text = summary?.toLowerCase() ?? "";

  let label    = "Mixed";
  let cls      = "badge badge-mixed";
  let dot      = "#f0a060";
  let icon     = "◈";

  if (text.includes("positive") || text.includes("acclaimed") || text.includes("masterpiece")) {
    label = "Positive";
    cls   = "badge badge-positive";
    dot   = "#5dde8e";
    icon  = "▲";
  } else if (
    text.includes("negative") ||
    text.includes("poor") ||
    text.includes("disappointing")
  ) {
    label = "Negative";
    cls   = "badge badge-negative";
    dot   = "#e88070";
    icon  = "▼";
  }

  return (
    <span className={cls}>
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: dot,
          display: "inline-block",
          boxShadow: `0 0 6px ${dot}`,
        }}
      />
      {icon} {label}
    </span>
  );
}