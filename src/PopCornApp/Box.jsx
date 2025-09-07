/* eslint-disable no-global-assign */
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */

import { useState } from "react";

export default function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-[#2b3035] rounded-md flex flex-col w-full h-screen relative">
      <div className="justify-end flex p-1.5">
        <span
          className="w-6 h-6 z-10 text-sm cursor-pointer leading-[0] bg-[#212529] rounded-full flex items-center justify-center text-white"
          onClick={()=>setIsOpen((open)=!open)}
        >
          {isOpen ? "–" :"+"}
        </span>
      </div>
      {isOpen && children}
    </div>
  );
}
