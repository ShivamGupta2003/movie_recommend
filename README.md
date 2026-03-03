# 🎬 AI Movie Insight Builder

> A cinematic Next.js web app that fetches real movie data from IMDb via OMDb API and generates AI-powered sentiment analysis using Google Gemini.

![Next.js](https://img.shields.io/badge/Next.js-16.x-black?style=flat-square&logo=next.js)
![Gemini](https://img.shields.io/badge/Google_Gemini-1.5_Flash-blue?style=flat-square&logo=google)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-38bdf8?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-gold?style=flat-square)

---

## ✨ Features

- 🔍 **Search by IMDb ID** — Instantly fetch full movie details (title, poster, cast, plot, ratings)
- 🤖 **AI Sentiment Analysis** — Google Gemini generates a professional film-critic-style review
- 🎨 **Cinematic UI** — Luxury dark theme with gold accents, film grain, and smooth animations
- ⚡ **Built on Next.js App Router** — Server-side API routes, fast Turbopack dev builds
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop

---

## 🖥️ Preview

```
Enter any IMDb ID  →  tt0111161 (The Shawshank Redemption)
                   →  tt0068646 (The Godfather)
                   →  tt0468569 (The Dark Knight)
                   →  tt0133093 (The Matrix)
```

---

## 🗂️ Project Structure

```
ai-movie-insight-builder/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── movie/
│   │   │       └── route.js          # POST /api/movie — combines OMDb + Gemini
│   │   ├── globals.css               # Cinematic dark theme, animations, design tokens
│   │   ├── layout.js                 # Root layout with metadata
│   │   └── page.js                   # Home page — search bar + results
│   ├── components/
│   │   ├── Loader.js                 # Animated reel spinner
│   │   ├── MovieCard.js              # Full movie detail card
│   │   └── SentimentBadge.js        # Positive / Negative / Mixed badge
│   └── lib/
│       ├── aiSummary.js              # Gemini API integration
│       └── fetchMovie.js             # OMDb API integration
├── .env.local                        # 🔐 API keys (not committed)
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | [nodejs.org](https://nodejs.org) |
| npm | v9+ | Included with Node.js |

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-movie-insight-builder.git
cd ai-movie-insight-builder
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Get Your API Keys

You need **two free API keys**:

#### 🎬 OMDb API Key (Movie Data)
1. Go to [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
2. Choose the **Free** plan (1,000 requests/day)
3. Check your email and **activate** the key
4. Copy the API key

#### 🤖 Google Gemini API Key (AI Analysis)
1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Click **Create API Key**
3. Select or create a Google Cloud project
4. Copy the API key

---

### 4. Configure Environment Variables

Create a `.env.local` file in the **root** of the project:

```bash
# Windows
echo. > .env.local

# macOS / Linux
touch .env.local
```

Add your keys to `.env.local`:

```env
OMDB_API_KEY=your_omdb_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

> ⚠️ **Never commit `.env.local` to GitHub.** It is already listed in `.gitignore`.

---

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🔌 API Reference

### `POST /api/movie`

Fetches movie data from OMDb and generates an AI summary using Gemini.

**Request Body:**
```json
{
  "imdbId": "tt0133093"
}
```

**Success Response `200`:**
```json
{
  "movie": {
    "Title": "The Matrix",
    "Year": "1999",
    "Rated": "R",
    "Runtime": "136 min",
    "Genre": "Action, Sci-Fi",
    "Director": "Lana Wachowski, Lilly Wachowski",
    "Actors": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
    "Plot": "...",
    "Poster": "https://...",
    "imdbRating": "8.7"
  },
  "aiSummary": "The Matrix is widely regarded as a groundbreaking Positive achievement..."
}
```

**Error Response `400 / 500`:**
```json
{
  "error": "Movie not found. Please check the IMDb ID."
}
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) + Custom CSS |
| AI | [Google Gemini 1.5 Flash](https://ai.google.dev) |
| Movie Data | [OMDb API](https://www.omdbapi.com) |
| Fonts | [Playfair Display + DM Sans](https://fonts.google.com) |
| Language | JavaScript (ES2024) |

---

## 🎨 Design System

The UI uses a **Cinematic Luxury Dark** theme:

| Token | Value | Usage |
|-------|-------|-------|
| `--gold` | `#c9a84c` | Accents, borders, CTA buttons |
| `--bg-void` | `#080808` | Page background |
| `--bg-card` | `#161616` | Card surfaces |
| `--text-primary` | `#f0ece4` | Headings and body |
| `--font-display` | Playfair Display | Headings |
| `--font-body` | DM Sans | Body text |
| `--font-mono` | DM Mono | IMDb IDs, metadata |

---

## ⚙️ Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `OMDB_API_KEY` | ✅ Yes | OMDb API key for fetching movie data |
| `GEMINI_API_KEY` | ✅ Yes | Google Gemini key for AI analysis |

---

## 🐛 Troubleshooting

**`Module not found: Can't resolve '@google/generative-ai'`**
```bash
npm install @google/generative-ai
```

**`Movie not found` error**
- Make sure the IMDb ID format is correct: `tt` followed by 7 digits, e.g. `tt0133093`
- Check that your `OMDB_API_KEY` is activated via the email link

**`Gemini API error`**
- Verify your `GEMINI_API_KEY` is correct in `.env.local`
- Make sure you restarted the dev server after editing `.env.local`

**Styles not loading**
- Ensure `globals.css` is imported in `layout.js`
- Run `npm run dev` fresh (clear `.next` cache if needed: `rm -rf .next`)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

---

## 🙏 Acknowledgements

- [OMDb API](https://www.omdbapi.com) for movie data
- [Google AI Studio](https://aistudio.google.com) for Gemini API
- [Next.js](https://nextjs.org) by Vercel
- [Google Fonts](https://fonts.google.com) for Playfair Display & DM Sans

---

<p align="center">Made with ❤️ and ☕ · Give it a ⭐ if you liked it!</p>