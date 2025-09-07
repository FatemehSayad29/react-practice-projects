/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import Loader from "./Loader";
import StarRating from "./StarRating";

const KEY = "f84fc31d";

export default function MovieDetailes({
  selectedId,
  onCloseMovie,
  onAddWatch,
  watched,
}) {
  const [movies, setMovies] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const [userRating, setUserRating] = useState("");
  const isWatched = watched.map((movie) => movie.imdbID).includes(selectedId);
  const watchedUserRating = watched.find(
    (movie) => movie.imdbID === selectedId
  )?.userRating;

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movies;

  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      year,
      poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
      userRating,
    };

    onAddWatch(newWatchedMovie);
    onCloseMovie();
  }

  useEffect(
    function () {
      async function getMovieDetailes() {
        setIsLoading(true);
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
        );
        const data = await res.json();
        setMovies(data);
        setIsLoading(false);
      }
      getMovieDetailes();
    },
    [selectedId]
  );

  useEffect(
    function () {
      if (!title) return;
      document.title = `movie | ${title}`;
      return function(){
        document.title="usePopCorn"
      }
    },
    [title]
  );

  return (
    <>
      <div className="bg-[#343a40] rounded-md absolute w-full p-3">
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <span
              className="bg-white w-6 h-6 rounded-full flex items-center justify-center text-sm cursor-pointer leading-[0]"
              onClick={onCloseMovie}
            >
              ←
            </span>
            <div className="flex gap-x-3">
              <img
                src={poster}
                alt={`poster of ${movies} movie`}
                className="h-full w-28 object-cover pt-2"
              />
              <div className="flex flex-col p-6 leading-8">
                <h3 className="text-white  font-bold pb-4 text-xl">{title}</h3>
                <div>
                  <span className="text-white font-medium">{released} - </span>
                  <span className="text-white font-medium">{runtime}</span>
                </div>
                <span className="text-white font-medium">{genre}</span>
                <span className="text-white font-medium">
                  ⭐ {imdbRating} IMDB rating
                </span>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="flex mt-48 flex-col px-10 pt-18">
        <div className="bg-[#343a40] py-5 rounded-lg px-2">
          {!isWatched ? (
            <>
              <StarRating
                maxRating={10}
                size={28}
                onSetRating={setUserRating}
              />
              {userRating && (
                <button
                  className="bg-[#6741d9] rounded-xl text-white text-center w-md py-1.5 mt-4 cursor-pointer"
                  onClick={handleAdd}
                >
                  + Add to list
                </button>
              )}
            </>
          ) : (
            <p className="text-white flex justify-center text-xl">
              {" "}
              You rated with movie {watchedUserRating} <span>⭐️</span>
            </p>
          )}
        </div>
        <div className="justify-center flex text-white items-center pt-8">
          <p>
            <em>{plot}</em>
          </p>
        </div>

        <p className="py-5 text-white">Starring : {actors}</p>
        <p className=" text-white">Directed by : {director}</p>
      </div>
    </>
  );
}
