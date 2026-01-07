import {
  useReducer,
  useRef,
  useMemo,
  useCallback,
  useState,
  createContext,
  useContext,
} from "react";

/* ---------------- THEME CONTEXT ---------------- */
const ThemeContext = createContext();

/* ---------------- MOVIE REDUCER ---------------- */
const movieReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), title: action.payload, watched: false },
      ];
    case "TOGGLE":
      return state.map((m) =>
        m.id === action.payload ? { ...m, watched: !m.watched } : m
      );
    case "REMOVE":
      return state.filter((m) => m.id !== action.payload);
    default:
      return state;
  }
};

/* ---------------- APP ROOT ---------------- */
export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      {/* 🔑 THIS is the fix */}
      <div className={dark ? "dark" : ""}>
        <Main />
      </div>
    </ThemeContext.Provider>
  );
}

/* ---------------- MAIN UI ---------------- */
function Main() {
  const [movies, dispatch] = useReducer(movieReducer, []);
  const inputRef = useRef();
  const { dark, setDark } = useContext(ThemeContext);

  const addMovie = useCallback(() => {
    if (!inputRef.current.value.trim()) return;
    dispatch({ type: "ADD", payload: inputRef.current.value });
    inputRef.current.value = "";
    inputRef.current.focus();
  }, []);

  const stats = useMemo(() => {
    const watched = movies.filter((m) => m.watched).length;
    return { total: movies.length, watched };
  }, [movies]);

  return (
    <div
      className="
        min-h-screen flex items-center justify-center
        bg-gradient-to-br
        from-indigo-100 via-purple-100 to-pink-100
        dark:from-gray-900 dark:via-gray-800 dark:to-black
        transition-colors duration-500
      "
    >
      <div
        className="
          w-[380px] p-6 rounded-2xl
          bg-white/90 dark:bg-gray-900/90
          backdrop-blur-xl
          border border-gray-200 dark:border-white/10
          shadow-[0_20px_60px_rgba(0,0,0,0.25)]
          transition-colors duration-500
        "
      >
        {/* Title */}
        <h1
          className="
            text-3xl font-extrabold text-center mb-6
            bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
            bg-clip-text text-transparent
          "
        >
          Favorite Movies
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            ref={inputRef}
            placeholder="Add a movie..."
            className="
              flex-1 px-4 py-2 rounded-xl
              bg-gray-100 text-gray-900
              dark:bg-gray-800 dark:text-white
              border border-gray-300 dark:border-gray-700
              focus:outline-none
              focus:ring-2 focus:ring-purple-500
              transition
            "
          />

          <button
            onClick={addMovie}
            className="
              px-4 py-2 rounded-xl font-semibold text-white
              bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
              hover:scale-105 hover:shadow-lg
              active:scale-95
              transition-all
            "
          >
            Add
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="
            w-full mb-6 py-2 rounded-xl font-semibold text-white
            bg-gradient-to-r from-emerald-400 to-green-600
            hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]
            transition
          "
        >
          Switch to {dark ? "Light" : "Dark"} Mode
        </button>

        {/* Movie List */}
        <div className="space-y-3">
          {movies.map((movie) => (
            <MovieItem
              key={movie.id}
              movie={movie}
              dispatch={dispatch}
            />
          ))}
        </div>

        {/* Stats */}
        <div
          className="
            mt-6 p-4 rounded-xl text-center text-sm
            bg-gray-100 dark:bg-gray-800
            text-gray-900 dark:text-gray-200
            shadow-inner
            transition
          "
        >
          <p className="font-semibold">
            🎬 Total Movies:
            <span className="text-indigo-500 ml-1">{stats.total}</span>
          </p>
          <p className="font-semibold">
            ✅ Watched:
            <span className="text-green-500 ml-1">{stats.watched}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- MOVIE ITEM ---------------- */
function MovieItem({ movie, dispatch }) {
  const toggle = useCallback(() => {
    dispatch({ type: "TOGGLE", payload: movie.id });
  }, [dispatch, movie.id]);

  const remove = useCallback(() => {
    dispatch({ type: "REMOVE", payload: movie.id });
  }, [dispatch, movie.id]);

  return (
    <div
      className="
        flex justify-between items-center
        px-4 py-3 rounded-xl
        bg-gray-100 dark:bg-gray-800
        text-gray-900 dark:text-white
        hover:shadow-md transition
      "
    >
      <span
        className={`font-medium ${
          movie.watched ? "line-through opacity-60" : ""
        }`}
      >
        {movie.title}
      </span>

      <div className="flex gap-2">
        <button
          onClick={toggle}
          className="
            px-3 py-1 text-xs font-semibold rounded-full text-white
            bg-gradient-to-r from-blue-400 to-cyan-500
            hover:scale-110 transition
          "
        >
          {movie.watched ? "Unwatch" : "Watched"}
        </button>

        <button
          onClick={remove}
          className="
            px-3 py-1 text-xs font-semibold rounded-full text-white
            bg-gradient-to-r from-pink-500 to-red-600
            hover:scale-110 transition
          "
        >
          Remove
        </button>
      </div>
    </div>
  );
}
