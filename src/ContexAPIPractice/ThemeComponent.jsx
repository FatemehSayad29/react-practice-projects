import { useContext } from "react";
import ThemeContext from "./ThemeContext";

export default function ThemeComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      className={`p-5 flex flex-col items-center justify-center ${
        theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"
      }`}
    >
      <h1>Current Theme: {theme}</h1>
      <button
        onClick={toggleTheme}
        className="bg-green-400 text-white py-1 px-3 rounded-lg mt-2 cursor-pointer"
      >
        Toggle Theme
      </button>
    </div>
  );
}
