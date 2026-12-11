import MovieCredit from "./MovieCredit";
import RadioGroup from "./RadioGroup";

export default function MovieList({
  movies,
  selectedMovie,
  onMovieChange,
  error,
}) {
  return (
    <RadioGroup
      legend="ภาพยนตร์ที่ชอบ"
      required
      error={error}
      errorId="selected-movie-error"
    >
      {movies.map((movie) => {
        const isSelected = selectedMovie === movie.title;

        return (
          <label
            key={movie.title}
            className={`flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 ${
              isSelected ? "bg-white/70" : "hover:bg-white/40"
            }`}
          >
            <input
              type="radio"
              name="option"
              value={movie.title}
              checked={isSelected}
              onChange={onMovieChange}
              className="mt-1 h-4 w-4 accent-rose-700"
            />
            <span className="min-w-0">
              <span className="block font-medium leading-snug">{movie.title}</span>
              <span className="mt-0.5 block text-sm text-stone-600">
                <MovieCredit movie={movie} />
              </span>
            </span>
          </label>
        );
      })}
    </RadioGroup>
  );
}
