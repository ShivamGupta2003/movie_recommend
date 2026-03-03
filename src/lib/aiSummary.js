import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generate an AI sentiment summary for a movie using Gemini.
 * @param {object} movie - Movie object from OMDb
 * @returns {Promise<string>} - AI-generated summary text
 */
export async function getAiSummary(movie) {
  const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

  const prompt = `You are a professional film critic with deep knowledge of cinema history.

Analyze the following movie and provide a concise sentiment analysis (3–4 sentences) of its critical and audience reception based on the data provided. Mention whether the film is generally Positive, Negative, or Mixed in terms of critical reception. Use vivid, cinematic language.

Movie Data:
- Title: ${movie.Title}
- Year: ${movie.Year}
- IMDb Rating: ${movie.imdbRating}/10
- Genre: ${movie.Genre}
- Director: ${movie.Director}
- Actors: ${movie.Actors}
- Plot: ${movie.Plot}
- Awards: ${movie.Awards ?? "N/A"}

Respond with only the analysis paragraph. Do not add headings or bullet points.`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text()?.trim() ?? "No analysis available.";
}