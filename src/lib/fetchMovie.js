/**
 * Fetch movie details from OMDb API by IMDb ID.
 * @param {string} imdbId - e.g. "tt0133093"
 * @returns {Promise<object>} - Movie object
 */
export async function fetchMovie(imdbId) {
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    throw new Error("OMDB_API_KEY is not configured in environment variables.");
  }

  const url = `https://www.omdbapi.com/?i=${encodeURIComponent(imdbId)}&apikey=${apiKey}&plot=full`;

  const res = await fetch(url, { next: { revalidate: 86400 } }); // cache 24 h

  if (!res.ok) {
    throw new Error(`OMDb request failed with status ${res.status}`);
  }

  const data = await res.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found. Please check the IMDb ID.");
  }

  return data;
}