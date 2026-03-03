import { NextResponse } from "next/server";
import { fetchMovie }   from "@/lib/fetchMovie";
import { getAiSummary } from "@/lib/aiSummary";

export async function POST(request) {
  try {
    const body = await request.json();
    const { imdbId } = body;

    if (!imdbId || typeof imdbId !== "string" || !imdbId.trim()) {
      return NextResponse.json(
        { error: "A valid IMDb ID is required (e.g. tt0133093)" },
        { status: 400 }
      );
    }

    const movie     = await fetchMovie(imdbId.trim());
    const aiSummary = await getAiSummary(movie);

    return NextResponse.json({ movie, aiSummary }, { status: 200 });
  } catch (err) {
    console.error("[API /movie]", err.message);
    return NextResponse.json(
      { error: err.message || "Internal server error" },
      { status: 500 }
    );
  }
}