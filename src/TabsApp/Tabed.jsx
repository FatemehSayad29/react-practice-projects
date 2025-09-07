/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
export default function Tab({ num, onClick, activeTab }) {
  return (
    <div className="flex gap-4">
      <div
        className={` rounded-md px-5 py-1.5 font-medium cursor-pointer ${
          activeTab === num
            ? "bg-blue-700 text-white"
            : "bg-blue-100 text-blue-700"
        } `}
        onClick={() => onClick(num)}
        key={num}
      >
        Tab {num}
      </div>
    </div>
  );
}
