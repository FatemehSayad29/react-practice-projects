/* eslint-disable react/prop-types */
export default function Main({children}) {
  return (
    <div className="grid grid-cols-2 mt-5 place-items-center gap-5  w-[75%] rounded-md mx-auto">
      {children}
    </div>
  );
}
