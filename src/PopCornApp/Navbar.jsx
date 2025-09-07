/* eslint-disable react/prop-types */
export default function Navbar({ children }) {
  return (
    <header className="bg-[#6741d9] rounded-lg grid grid-cols-3 px-5 justify-center items-center py-3">
      {children}
    </header>
  );
}
