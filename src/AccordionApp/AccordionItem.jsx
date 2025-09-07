// import { useState } from "react";

/* eslint-disable react/prop-types */
export default function AccordionItem({ num, title, curOpen, onOpen,children }) {
  //   const [isOpen, setIsOpen] = useState(false);
  const isOpen = num === curOpen;

  function handleToggle() {
    onOpen(isOpen ? null : num)
  }

  return (
    <div className="w-full flex justify-center mt-10">
      <div
        className={`bg-green-100 p-6 w-1/2  transition-all ${
          isOpen ? "border-t-4 border-green-700" : ""
        }`}
      >
        <div className="flex justify-between items-center">
          {isOpen ? (
            <div className="flex items-center gap-x-8">
              <p className="text-xl font-semibold text-green-700">{num}</p>
              <p className="text-xl font-semibold text-green-700">{title}</p>
            </div>
          ) : (
            <div className="flex items-center gap-x-8">
              <p className="text-xl font-semibold text-gray-500">{num}</p>
              <p className="text-xl font-semibold">{title}</p>
            </div>
          )}

          <span
            className="text-2xl font-bold  cursor-pointer"
            onClick={handleToggle}
          >
            {isOpen ? (
              <div className="text-green-700">–</div>
            ) : (
              <div className="text-gray-800">+</div>
            )}
          </span>
        </div>
        {isOpen && <p className="pt-4">{children}</p>}
      </div>
    </div>
  );
}
