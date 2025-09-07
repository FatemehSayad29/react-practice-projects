/* eslint-disable react/prop-types */

import Movie from "./Movie";

export default function MovieList({ movies,onSelectMovie }) {
  return (
    <ul className="overflow-y-auto custom-scrollbar px-9">
      {movies?.map((movie) => (
        <Movie key={movie.imdbID} movie={movie} onSelectMovie={onSelectMovie} />
      ))}
    </ul>
  );
}
