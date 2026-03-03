import { motion } from "framer-motion";

interface MovieProps {
  movie: {
    title: string;
    poster: string;
    year: string;
    rating: string;
    plot: string;
    cast: string[];
    aiSummary: string;
    sentimentClassification: string;
  };
}

export default function MovieCard({ movie }: MovieProps) {
  // Enhanced dynamic colors with subtle gradients and border glows
  const sentimentStyles: Record<string, string> = {
    positive: "bg-green-100/80 text-green-800 border-green-300 shadow-[0_0_10px_rgba(34,197,94,0.2)]",
    mixed: "bg-yellow-100/80 text-yellow-800 border-yellow-300 shadow-[0_0_10px_rgba(234,179,8,0.2)]",
    negative: "bg-red-100/80 text-red-800 border-red-300 shadow-[0_0_10px_rgba(239,68,68,0.2)]",
  };

  const badgeStyle = sentimentStyles[movie.sentimentClassification] || "bg-gray-100 text-gray-800 border-gray-200";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all hover:shadow-2xl"
    >
      <div className="md:flex">
        {/* Poster Section */}
        <div className="md:w-1/3 bg-gray-900 shrink-0 overflow-hidden relative group">
          {movie.poster ? (
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              src={movie.poster}
              alt={`${movie.title} poster`}
              className="w-full h-full object-cover max-h-100 md:max-h-full opacity-90 group-hover:opacity-100 transition-opacity"
            />
          ) : (
            <div className="w-full h-full min-h-75 flex items-center justify-center text-gray-500 bg-gray-100">
              No Poster Available
            </div>
          )}
          {/* Subtle overlay gradient for the poster */}
          <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        {/* Content Section */}
        <div className="p-8 md:w-2/3 flex flex-col justify-between relative">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  {movie.title} <span className="text-gray-400 text-xl font-medium">({movie.year})</span>
                </h2>
                <div className="flex items-center mt-3 space-x-4">
                  <div className="flex items-center bg-gray-50 px-3 py-1 rounded-lg border border-gray-100 shadow-sm">
                    <motion.span 
                      initial={{ rotate: -180, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="text-yellow-500 font-bold mr-1 text-lg"
                    >
                      ★
                    </motion.span>
                    <span className="font-semibold text-gray-700">{movie.rating}</span>
                  </div>
                  
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border backdrop-blur-sm ${badgeStyle}`}>
                    {movie.sentimentClassification}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              {movie.plot}
            </p>

            <div className="mb-8">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Top Cast</h3>
              <p className="text-gray-800 font-medium">
                {movie.cast.length > 0 ? movie.cast.join(", ") : "N/A"}
              </p>
            </div>
          </div>

          {/* AI Summary Box */}
          <motion.div 
            whileHover={{ y: -2 }}
            className="relative bg-linear-to-br from-indigo-50/80 to-blue-50/80 rounded-xl p-6 border border-indigo-100/50 shadow-[0_4px_20px_-4px_rgba(99,102,241,0.1)] overflow-hidden"
          >
            {/* Decorative background glow inside the AI box */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-400/10 rounded-full blur-2xl pointer-events-none" />
            
            <h3 className="text-sm font-bold text-indigo-900 uppercase tracking-widest mb-3 flex items-center gap-2">
              <motion.span 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
              >
                ✨
              </motion.span>
              AI Sentiment Insight
            </h3>
            <p className="text-indigo-900/80 italic text-base leading-relaxed font-medium">
              "{movie.aiSummary}"
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}