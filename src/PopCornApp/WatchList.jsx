import WatchedMovie from "./WatchedMovie";

/* eslint-disable react/prop-types */
export default function WatchList({ watched,onDeleteWatched }) {
  return (
      <ul className="overflow-y-auto custom-scrollbar py-16 px-9">
        {watched.map((movie) => (
          <WatchedMovie movie={movie} key={movie.imdbID} onDeleteWatched={onDeleteWatched}/>
        ))}
      </ul>
  );
}
