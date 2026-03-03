"use client";

import { useState } from "react";
import MovieCard from "./components/MovieCard";

export default function Home() {
  const [imdbId, setImdbId] = useState("");
  const [movieData, setMovieData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!/^tt\d+$/.test(imdbId)) {
      setError("Please enter a valid IMDb ID (e.g., tt0133093)");
      return;
    }

    setLoading(true);
    setError("");
    setMovieData(null);

    try {
      const res = await fetch(`/api/movie?id=${imdbId}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to fetch movie data");
      setMovieData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            IMDb Review Summarizer and Sentiment Analyzer
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Discover what audiences are really saying. Enter an IMDb ID and let our AI summarize thousands of reviews instantly.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input
            type="text"
            value={imdbId}
            onChange={(e) => setImdbId(e.target.value.trim())}
            placeholder="e.g., tt0133093 (The Matrix)"
            className="text-black flex-1 rounded-lg border-gray-300 shadow-sm px-5 py-3 border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 font-semibold shadow-sm"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </form>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg text-center font-medium max-w-lg mx-auto border border-red-100">
            {error}
          </div>
        )}

        {movieData && !loading && <MovieCard movie={movieData} />}
      </div>
    </main>
  );
}