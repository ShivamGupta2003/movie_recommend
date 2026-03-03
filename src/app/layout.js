import "./globals.css";

export const metadata = {
  title: "AI Movie Insight Builder",
  description: "Cinematic AI-powered movie insights and sentiment analysis",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ position: "relative", zIndex: 1 }}>{children}</body>
    </html>
  );
}