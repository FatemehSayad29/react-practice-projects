/* eslint-disable react/prop-types */
export default function ErrorMessage({message}) {
  return (
    <div className="flex justify-center py-10">
      <p className="text-red-500">⛔ {message}</p>
    </div>
  );
}
