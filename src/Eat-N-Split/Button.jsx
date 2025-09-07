/* eslint-disable react/prop-types */
export default function Button({ children, onClick }) {
  return (
    <button
      className="bg-amber-500 rounded-lg px-5 py-2 font-bold font-mono cursor-pointer mt-2"
      onClick={onClick}
    >
      {children}
    </button>
  );
}
