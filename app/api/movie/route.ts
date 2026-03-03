import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { GoogleGenerativeAI } from "@google/generative-ai";

const GET_HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.5",
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id || !/^tt\d+$/.test(id)) {
      return NextResponse.json({ error: "Invalid IMDb movie ID" }, { status: 400 });
    }

    const movieUrl = `https://www.imdb.com/title/${id}/`;
    const reviewsUrl = `https://www.imdb.com/title/${id}/reviews`;

    const [movieRes, reviewsRes] = await Promise.all([
      fetch(movieUrl, { headers: GET_HEADERS }),
      fetch(reviewsUrl, { headers: GET_HEADERS })
    ]);

    if (!movieRes.ok) {
      if (movieRes.status === 404) return NextResponse.json({ error: "Movie not found" }, { status: 404 });
      throw new Error("Failed to fetch movie details");
    }

    const movieHtml = await movieRes.text();
    const $ = cheerio.load(movieHtml);
    const ldJsonScript = $('script[type="application/ld+json"]').html();

    if (!ldJsonScript) {
      return NextResponse.json({ error: "Could not find movie data" }, { status: 500 });
    }

    const movieData = JSON.parse(ldJsonScript);
    const title = movieData.name;
    const poster = movieData.image;
    const year = movieData.datePublished ? new Date(movieData.datePublished).getFullYear().toString() : "Unknown";
    const rating = movieData.aggregateRating?.ratingValue || "N/A";
    const plot = movieData.description || "No plot summary available.";

    const cast = (movieData.actor || [])
      .filter((c: any) => c["@type"] === "Person")
      .map((c: any) => c.name)
      .slice(0, 10);

    let reviewsText: string[] = [];
    if (reviewsRes.ok) {
      const reviewsHtml = await reviewsRes.text();
      const $rev = cheerio.load(reviewsHtml);

      $rev(".ipc-html-content-inner-div").each((_, el) => {
        const text = $rev(el).text().trim();
        if (text) reviewsText.push(text);
      });
    }

    const reviewsToAnalyze = reviewsText.slice(0, 25).join("\n\n---\n\n");

    let aiSummary = "Not enough reviews to analyze.";
    let sentimentClassification = "mixed";

    if (process.env.GEMINI_API_KEY && reviewsToAnalyze.length > 0) {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        generationConfig: { responseMimeType: "application/json" }
      });

      const prompt = `
        You are an expert movie reviewer. Read these audience reviews for "${title}".
        Provide a JSON response with two keys:
        1. "summary": A short, engaging 2-sentence summary of the overall audience sentiment.
        2. "classification": A single string that must be exactly: "positive", "mixed", or "negative".
        
        Reviews:
        ${reviewsToAnalyze}
      `;

      try {
        const result = await model.generateContent(prompt);
        const parsedResponse = JSON.parse(result.response.text());

        if (parsedResponse.summary && parsedResponse.classification) {
          aiSummary = parsedResponse.summary;
          sentimentClassification = parsedResponse.classification.toLowerCase();
        }
      } catch (error) {
        console.error("Gemini AI error:", error);
        aiSummary = "Failed to analyze reviews with AI.";
      }
    }

    return NextResponse.json({
      title, poster, year, rating, plot, cast, aiSummary, sentimentClassification
    });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }
}