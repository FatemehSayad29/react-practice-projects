import { useEffect, useRef } from "react";

/* eslint-disable react/prop-types */
export default function Search({ query, setQuery }) {
  const inputEL = useRef(null);

  useEffect(
    function () {
      function callback(e) {
        if (document.activeElement === inputEL.current) return;

        if (e.code === "Enter") {
          inputEL.current.focus();
          setQuery("");
        }
      }

      document.addEventListener("keydown", callback);
      return () => document.removeEventListener("keydown", callback);
    },
    [setQuery]
  );
  return (
    <input
      type="text"
      className="text-md rounded-lg  p-2 bg-[#7950f2] outline-0 text-[#dee2e6]"
      placeholder="Search movies..."
      required
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputEL}
    />
  );
}
