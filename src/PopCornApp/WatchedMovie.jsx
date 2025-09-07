/* eslint-disable react/prop-types */
export default function WatchedMovie({ movie, onDeleteWatched }) {
  return (
    <li className="flex items-center gap-x-4 py-4  border-b-2 border-b-[#343a40]">
      <img
        src={movie.poster}
        alt={movie.title}
        className="h-28 w-20 object-cover"
      />
      <div className="flex flex-col flex-grow">
        <span className="text-white text-xl font-bold">{movie.title}</span>
        <div className="flex justify-between items-center pt-4">
          <span className="text-white font-medium  gap-5">
            ⭐ {movie.imdbRating}
            <span className="px-8"> 🌟 {movie.userRating}</span>
            <span className="px-8">⏳ {movie.runtime} min</span>
          </span>
          <button
            className="text-[#343a40] rounded-full w-6 h-6 font-bold text-lg items-center flex justify-center text-center bg-red-500 cursor-pointer"
            onClick={() => onDeleteWatched(movie.imdbID)}
          >
            &times;
          </button>
        </div>
      </div>
    </li>
  );
}
