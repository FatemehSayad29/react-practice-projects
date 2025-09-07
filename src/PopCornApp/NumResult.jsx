/* eslint-disable react/prop-types */
export default function NumResults({movies}) {
  return (
    <h3 className="justify-self-end flex items-center text-lg text-white gap-2">
      Found <strong> {movies.length} </strong> results
    </h3>
  );
}
