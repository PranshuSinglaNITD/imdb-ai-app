"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    <main className="relative min-h-screen overflow-hidden bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      {/* Subtle Animated Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-4xl w-full mx-auto space-y-10"
      >
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600 tracking-tight pb-2">
            IMDb Review Summarizer
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Discover what audiences are really saying. Enter an IMDb ID and let
            our AI summarize thousands of reviews instantly.
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
        >
          <input
            type="text"
            value={imdbId}
            onChange={(e) => setImdbId(e.target.value.trim())}
            placeholder="e.g., tt0133093 (The Matrix)"
            className="text-black flex-1 rounded-xl shadow-sm px-5 py-3 border border-gray-200 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            required
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="cursor-pointer bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-70 font-semibold flex justify-center items-center min-w-[140px]"
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              "Analyze"
            )}
          </motion.button>
        </form>

        {/* Error and Result Section with AnimatePresence */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="bg-red-50 text-red-700 p-4 rounded-xl text-center font-medium max-w-lg mx-auto border border-red-100 shadow-sm"
            >
              {error}
            </motion.div>
          )}

          {movieData && !loading && !error && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            >
              <MovieCard movie={movieData} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}