/* eslint-disable react/prop-types */
export default function Box({ children, item }) {
  return (
    <div className="bg-blue-100 rounded-md w-xl mt-3 space-x-3 p-8 h-48">
      <p>{item.details}</p>
      {children}
    </div>
  );
}
