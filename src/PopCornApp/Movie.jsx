/* eslint-disable react/prop-types */
export default function Movie({movie,onSelectMovie}) {
  return (
    <li
      className="flex items-center gap-x-4 py-4  px-3 border-b-2 border-b-[#343a40] hover:bg-[#343a40] cursor-pointer"
      onClick={()=>onSelectMovie(movie.imdbID)}
    >
      <img
        src={movie.Poster}
        alt={`${movie.Title} poster`}
        className="h-28 w-20 object-cover"
      />
      <div className="flex flex-col">
        <span className="text-white text-xl font-bold ">{movie.Title}</span>
        <span className="text-white font-medium py-1.5">📅 {movie.Year}</span>
      </div>
    </li>
  );
}
