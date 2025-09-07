/* eslint-disable react/prop-types */
export default function Button({ title, children }) {
  return (
    <button className="bg-blue-600 rounded-md text-white font-medium w-auto px-3 py-1 my-2">
      {title}
      {children}
    </button>
  );
}
