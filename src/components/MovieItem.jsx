import { useCallback } from "react";

export default function MovieItem({ movie, dispatch }) {
  const toggle = useCallback(() => {
    dispatch({ type: "TOGGLE", payload: movie.id });
  }, [dispatch, movie.id]);

  const remove = useCallback(() => {
    dispatch({ type: "REMOVE", payload: movie.id });
  }, [dispatch, movie.id]);

  return (
    <div className="flex justify-between items-center
      bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-md">

      <span className={movie.watched ? "line-through opacity-70" : ""}>
        {movie.title}
      </span>

      <div className="flex gap-2">
        <button
          onClick={toggle}
          className={`px-2 py-1 text-xs rounded text-white
          bg-gradient-to-r ${
            movie.watched
              ? "from-yellow-400 to-orange-500"
              : "from-blue-400 to-cyan-500"
          }`}
        >
          {movie.watched ? "Unwatch" : "Watched"}
        </button>

        <button
          onClick={remove}
          className="px-2 py-1 text-xs rounded text-white
          bg-gradient-to-r from-pink-500 to-red-600"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
