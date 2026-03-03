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
  const sentimentColors: Record<string, string> = {
    positive: "bg-green-100 text-green-800 border-green-200",
    mixed: "bg-yellow-100 text-yellow-800 border-yellow-200",
    negative: "bg-red-100 text-red-800 border-red-200",
  };

  const badgeStyle = sentimentColors[movie.sentimentClassification] || "bg-gray-100 text-gray-800 border-gray-200";

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="md:flex">
        <div className="md:w-1/3 bg-gray-100 shrink-0">
          {movie.poster ? (
            <img 
              src={movie.poster} 
              alt={`${movie.title} poster`} 
              className="w-full h-full object-cover max-h-100 md:max-h-full"
            />
          ) : (
            <div className="w-full h-full min-h-75 flex items-center justify-center text-gray-400">
              No Poster
            </div>
          )}
        </div>

        <div className="p-8 md:w-2/3 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {movie.title} <span className="text-gray-500 text-lg font-normal">({movie.year})</span>
                </h2>
                <div className="flex items-center mt-2 space-x-3">
                  <span className="text-yellow-500 font-bold flex items-center gap-1">
                    ★ {movie.rating}
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border uppercase tracking-wide ${badgeStyle}`}>
                    {movie.sentimentClassification}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">{movie.plot}</p>

            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Top Cast</h3>
              <p className="text-gray-700 text-sm">
                {movie.cast.length > 0 ? movie.cast.join(", ") : "N/A"}
              </p>
            </div>
          </div>

          <div className="bg-blue-50/50 rounded-lg p-5 border border-blue-100/50">
            <h3 className="text-sm font-semibold text-blue-900 uppercase tracking-wider mb-2 flex items-center gap-2">
              ✨ AI Sentiment Analysis
            </h3>
            <p className="text-blue-800/80 italic text-sm leading-relaxed">
              "{movie.aiSummary}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}