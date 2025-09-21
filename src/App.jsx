import React, { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [jokesetup, setJokesetup] = useState("");
  const [jokepunchline, setJokepunchline] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNewJoke = async () => {
    setLoading(true);
    setError(null);
    setJokesetup("");
    setJokepunchline("");

    try {
      const response = await axios.get(
        "https://official-joke-api.appspot.com/random_joke"
      );
      const joke = response.data;
      setJokesetup(joke.setup);
      setJokepunchline(joke.punchline);
    } catch (err) {
      setError("Failed to fetch a joke. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewJoke();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 bg-slate-950">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-2xl shadow-2xl max-w-xl w-full flex flex-col items-center text-center transition-all duration-500 hover:shadow-cyan-500/50">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 animate-fade-in">
          Random Joke Generator
        </h1>

        <div className="min-h-[100px] sm:min-h-[120px] flex flex-col justify-center items-center">
          {loading ? (
            <p className="text-xl text-gray-400 animate-pulse">Loading...</p>
          ) : error ? (
            <p className="text-red-400 text-lg animate-fade-in">{error}</p>
          ) : (
            <>
              <p className="text-base sm:text-lg md:text-xl mb-4 font-semibold text-violet-300 animate-slide-in-up">
                {jokesetup}
              </p>
              <p className="text-sm sm:text-base md:text-lg font-medium text-violet-400 animate-slide-in-up delay-200">
                {jokepunchline}
              </p>
            </>
          )}
        </div>

        <button
          onClick={fetchNewJoke}
          disabled={loading}
          className="mt-6 px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-fuchsia-500/50"
        >
          {loading ? "Getting Joke..." : "Tell Me Another!"}
        </button>
      </div>
    </div>
  );
};

export default App;
